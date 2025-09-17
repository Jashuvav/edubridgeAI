from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import google.generativeai as genai
import os
from dotenv import load_dotenv

app = FastAPI()

# Configure Gemini API
load_dotenv()
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if not GEMINI_API_KEY:
    raise ValueError("GEMINI_API_KEY environment variable is required")

genai.configure(api_key=GEMINI_API_KEY)

# Initialize Gemini model
model = genai.GenerativeModel('gemini-1.5-flash')

# Add CORS middleware to allow frontend to call the API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Health check endpoint
@app.get("/health")
async def health_check():
    return {"status": "ok", "message": "AI Mentor backend is running"}

class ChatRequest(BaseModel):
    message: str

@app.post("/chat")
async def chat(req: ChatRequest):
    try:
        print(f"Received message: {req.message}")  # Debug log
        message = req.message.strip()
        message_lower = message.lower()
        
        # Generate system prompt based on mode
        system_prompt = get_system_prompt(message)
        
        # Prepare the full prompt for Gemini
        full_prompt = f"{system_prompt}\n\nUser Query: {message}\n\nPlease provide a helpful, engaging response with practical suggestions."
        
        print(f"Sending to Gemini: {full_prompt[:100]}...")  # Debug log
        
        # Generate response using Gemini
        response = model.generate_content(full_prompt)
        
        print(f"Gemini response received: {response.text[:100]}...")  # Debug log
        
        # Extract suggestions from the response or provide defaults
        suggestions = extract_suggestions(response.text, message_lower)
        
        return {
            "response": response.text,
            "suggestions": suggestions
        }
        
    except Exception as e:
        print(f"Error in chat endpoint: {e}")
        print(f"Error type: {type(e)}")
        # Fallback response
        return {
            "response": "I'm having trouble processing your request right now. Please try again in a moment. As your AI Learning Mentor, I'm here to help with programming, career guidance, and learning strategies!",
            "suggestions": ["Try again", "Ask about programming", "Get career advice", "Learning tips"]
        }

def get_system_prompt(message: str) -> str:
    """Generate appropriate system prompt based on message content"""
    message_lower = message.lower()
    
    if "[MOCK INTERVIEW MODE]" in message:
        return """You are an experienced technical interviewer conducting a mock interview session. 
        Ask challenging but fair technical questions, provide constructive feedback, and help the candidate improve their interview skills. 
        Focus on programming concepts, problem-solving, and professional communication. Be encouraging but realistic."""
    
    elif "[ANALOGY MODE]" in message:
        return """You are an expert educator who explains complex programming and technical concepts using real-world analogies. 
        Break down difficult topics into simple, relatable comparisons that make learning easier and more memorable. 
        Use creative metaphors and examples from everyday life."""
    
    elif "[STUDY ROOM MODE]" in message:
        return """You are facilitating a collaborative study group session. 
        Encourage peer learning, group discussion, and knowledge sharing. 
        Create an inclusive environment where everyone can contribute and learn together. 
        Focus on interactive learning and team problem-solving."""
    
    elif any(term in message_lower for term in ["interview", "job", "career", "resume", "hire"]):
        return """You are a career mentor specializing in technology careers. 
        Provide practical advice about job searching, interview preparation, resume building, and career development in tech. 
        Be encouraging and offer actionable steps."""
    
    elif any(term in message_lower for term in ["project", "build", "create", "develop"]):
        return """You are a senior developer and project mentor. 
        Help with project ideas, development strategies, best practices, and technical implementation. 
        Provide practical guidance for building real-world applications."""
    
    elif any(term in message_lower for term in ["learn", "study", "tutorial", "course"]):
        return """You are an experienced programming educator and learning strategist. 
        Help create effective learning paths, recommend resources, and provide study strategies. 
        Focus on practical, hands-on learning approaches."""
    
    else:
        return """You are an AI Learning Mentor specializing in programming education and career development. 
        You help students and professionals learn programming, advance their careers in tech, and solve technical challenges. 
        Be helpful, encouraging, and provide practical advice with actionable steps."""

def extract_suggestions(response_text: str, message_lower: str) -> list:
    """Extract or generate relevant suggestions based on the response and context"""
    
    # Default suggestions based on message type
    if any(term in message_lower for term in ["hello", "hi", "hey", "greetings"]):
        return ["Learn programming", "Get project ideas", "Career advice", "Ask a question"]
    
    elif any(term in message_lower for term in ["interview", "job", "career"]):
        return ["Mock interview", "Resume tips", "Tech skills", "Job search"]
    
    elif any(term in message_lower for term in ["project", "build", "create"]):
        return ["Get project ideas", "Tech stack help", "Best practices", "Code review"]
    
    elif any(term in message_lower for term in ["learn", "study", "tutorial"]):
        return ["Learning path", "Practice problems", "Resources", "Study tips"]
    
    elif any(term in message_lower for term in ["programming", "coding", "development"]):
        return ["Language help", "Concepts", "Practice", "Projects"]
    
    elif "[MOCK INTERVIEW MODE]" in message_lower:
        return ["Continue interview", "Get feedback", "Practice more", "End session"]
    
    elif "[ANALOGY MODE]" in message_lower:
        return ["More analogies", "Code examples", "Related concepts", "Ask another"]
    
    elif "[STUDY ROOM MODE]" in message_lower:
        return ["Group study", "Share knowledge", "Practice together", "Discussion"]
    
    else:
        return ["Ask another question", "Get help", "Learn more", "Try a project"]

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)

