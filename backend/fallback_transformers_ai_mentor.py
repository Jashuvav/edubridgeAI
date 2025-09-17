import os
import uuid
import time
from datetime import datetime
from typing import Optional, List, Dict, Any, Set, Union
import re
from difflib import SequenceMatcher
import json

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# Try to import transformers, but handle the case where it's not installed
try:
    from transformers import AutoModelForCausalLM, AutoTokenizer, pipeline
    import torch
    TRANSFORMERS_AVAILABLE = True
    print("✅ Transformers library is available!")
except ImportError:
    TRANSFORMERS_AVAILABLE = False
    print("⚠️ Transformers library is not available. Falling back to template responses.")
    print("   To enable AI model responses, install the required packages:")
    print("   pip install transformers torch accelerate python-dotenv")

# Try to load environment variables if dotenv is available
try:
    from dotenv import load_dotenv
    load_dotenv()
    print("✅ Environment variables loaded from .env file")
except ImportError:
    print("⚠️ python-dotenv not installed. Using default environment variables.")

# Initialize the model and tokenizer if transformers is available
model = None
tokenizer = None
generator = None
model_name = os.getenv("MODEL_NAME", "microsoft/phi-2")
device = "cpu"  # Default to CPU

if TRANSFORMERS_AVAILABLE:
    try:
        # Check for CUDA
        device = "cuda" if torch.cuda.is_available() else "cpu"
        print(f"🖥️ Using device: {device}")
        
        # Load model and tokenizer
        print(f"🔄 Loading model {model_name}...")
        tokenizer = AutoTokenizer.from_pretrained(model_name)
        model = AutoModelForCausalLM.from_pretrained(
            model_name,
            torch_dtype=torch.float16 if device == "cuda" else torch.float32,
            device_map="auto" if device == "cuda" else None,
            low_cpu_mem_usage=True
        )
        
        # Create text generation pipeline
        generator = pipeline(
            "text-generation",
            model=model,
            tokenizer=tokenizer,
            max_length=512,
            do_sample=True,
            temperature=0.7,
            top_p=0.9,
            repetition_penalty=1.2
        )
        print("✅ Model and tokenizer loaded successfully!")
    except Exception as e:
        print(f"❌ Error loading model: {str(e)}")
        print("⚠️ Using fallback response mode")
        generator = None
        model = None
        tokenizer = None
else:
    print("⚠️ AI model responses disabled. Using template-based responses.")

# FastAPI app
app = FastAPI(title="AI Mentor API with Transformers")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for testing
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models
class Message(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    message: str
    session_id: Optional[str] = None
    history: Optional[List[Message]] = None

class ChatResponse(BaseModel):
    response: str
    session_id: str
    suggestions: Optional[List[str]] = None
    model_metadata: Optional[Dict[str, Any]] = None

# Define SessionData structure
class SessionData:
    def __init__(self):
        self.created_at: datetime = datetime.now()
        self.messages: List[Dict[str, Any]] = []
        self.previous_responses: Set[str] = set()
        self.question_count: int = 0
        self.topic_counts: Dict[str, int] = {
            "learning": 0,
            "coding": 0,
            "projects": 0,
            "general": 0
        }

# Store chat sessions
chat_sessions: Dict[str, SessionData] = {}

def clean_response(text: str) -> str:
    """Clean the generated text to return only the model's response"""
    # The model might include the full conversation in its output
    # Find where the AI's response starts
    response_parts = text.split("AI:")
    if len(response_parts) > 1:
        response = response_parts[1].strip()
    else:
        response = text.strip()

    # Clean up the response further
    # Remove any trailing text that might look like new conversation turns
    response = re.split(r'(?i)(?:User:|Human:)', response)[0].strip()
    
    return response

def similar(a: str, b: str) -> float:
    """Calculate the similarity ratio between two strings"""
    return SequenceMatcher(None, a.lower(), b.lower()).ratio()

def generate_suggestions(user_input: str, model_response: str) -> List[str]:
    """Generate contextual suggestions based on the conversation"""
    # Extract keywords from user input and model response
    user_input_lower = user_input.lower()
    
    # Default suggestions
    default_suggestions = [
        "Tell me more about this topic",
        "Can you provide examples?",
        "How can I practice this?"
    ]
    
    # Learning path related
    if any(keyword in user_input_lower for keyword in ["learn", "study", "course"]):
        return [
            "What's the best resource for this?",
            "How long will it take to learn?",
            "What should I learn after this?"
        ]
    
    # Coding help
    if any(keyword in user_input_lower for keyword in ["code", "programming", "function", "loop", "python", "javascript"]):
        return [
            "Can you explain with another example?",
            "What are common mistakes to avoid?",
            "How can I apply this in a project?"
        ]
    
    # Project ideas
    if any(keyword in user_input_lower for keyword in ["project", "portfolio", "build"]):
        return [
            "What skills will I learn from this project?",
            "How long would this project take?",
            "What's a simpler alternative project?"
        ]
    
    return default_suggestions

def get_fallback_response(message: str, topic_count: int) -> Dict[str, Any]:
    """Provide fallback responses when the model is not available"""
    message = message.lower()
    
    if "learn" in message or "study" in message:
        responses = [
            # First response
            """Based on your current progress, I recommend focusing on Functions and Data Structures! Here's a personalized learning path:

📚 **Immediate Focus:**
• JavaScript Functions (2-3 hours)
• Array methods and manipulation

🎯 **Practice Projects:**
• Build a simple calculator
• Create a todo list app

📖 **Recommended Resources:**
• freeCodeCamp JavaScript course
• MDN Web Docs for reference

This will boost your readiness score from 67% to 80%! Would you like specific links to these resources?""",
            
            # Second response - adds more depth
            """Looking more deeply at your learning path, here's a structured approach to mastering JavaScript:

🌱 **Week 1: Fundamentals Enhancement**
• Functions: Arrow functions, higher-order functions
• Data Types: Deep dive into objects and arrays
• Daily practice: 2-3 small function challenges

🌿 **Week 2: Project-Based Learning**
• Begin with a structured calculator app
• Add memory features and operation history
• Implement complex calculations

🌲 **Week 3: Advanced Concepts**
• Asynchronous JavaScript (Promises, async/await)
• DOM manipulation techniques
• Local storage for persisting data

This approach ensures both breadth and depth in your learning. Would you like me to elaborate on any particular week?""",
            
            # Third response - completely different angle
            """I've analyzed successful learning patterns, and here's a different approach you might find effective:

🧠 **Spaced Repetition Technique**
• Study functions for 25 min, take 5 min break
• Review yesterday's concepts for 10 min
• Practice with 3-5 coding challenges daily

📊 **Progress Tracking**
• Keep a "concepts learned" journal
• Rate confidence (1-5) for each concept
• Revisit low-confidence items more frequently

🤝 **Accountability System**
• Join a study group or find a coding partner
• Set weekly goals and review together
• Share your projects for feedback

This learning system has shown to improve retention by 40% compared to traditional approaches. Would you like me to help you implement this system?"""
        ]
        
        # Choose response based on question count, with modulo to cycle through
        index = min((topic_count - 1) % len(responses), len(responses) - 1)
        return {
            "response": responses[index],
            "suggestions": ["Get resource links", "More project ideas", "Explain functions basics"]
        }
    
    if "code" in message or "programming" in message or "pattern" in message:
        responses = [
            # First response
            """Great question! Coding patterns are fundamental problem-solving templates. Here are key patterns to master:

🔄 **Loop Patterns:**
• Nested loops for 2D patterns
• Single loops with conditions

🧩 **Common Patterns:**
• Star patterns (triangles, pyramids)
• Number sequences
• Character patterns

💡 **Pro Tips:**
• Start with simple patterns
• Understand the row-column relationship
• Practice drawing before coding

Want me to walk you through a specific pattern?""",

            # Second response - different perspective
            """Let's look at coding patterns from a different angle - algorithmic thinking!

🧮 **Algorithmic Patterns:**
• Divide and Conquer: Breaking problems into smaller subproblems
• Greedy Algorithms: Making locally optimal choices
• Dynamic Programming: Storing solutions to overlapping subproblems

🔧 **Implementation Patterns:**
• Pattern matching with regular expressions
• Sliding window for array/string problems
• Two-pointer technique for efficient traversal

These patterns are used heavily in technical interviews. Would you like to see some practical examples?""",

            # Third response - practical application
            """Let's get practical with coding patterns! Here's a simple star pattern implementation in JavaScript:

```javascript
function printStarTriangle(rows) {
  for (let i = 1; i <= rows; i++) {
    let stars = '';
    for (let j = 1; j <= i; j++) {
      stars += '* ';
    }
    console.log(stars);
  }
}

// Call with number of rows
printStarTriangle(5);
```

This produces:
*
* *
* * *
* * * *
* * * * *

Notice how we use nested loops - the outer loop handles rows, inner loop handles columns. Try modifying this to create different patterns!"""
        ]
        
        index = min((topic_count - 1) % len(responses), len(responses) - 1)
        return {
            "response": responses[index],
            "suggestions": ["Show me star patterns", "Explain number patterns", "Practice recommendations"]
        }
    
    if "project" in message or "portfolio" in message or "build" in message:
        responses = [
            # First response
            """Perfect! Projects are the best way to apply your learning. Based on your current level, here are some great project ideas:

🚀 **Beginner Projects:**
• Pattern Generator Tool
• Simple Calculator
• Number Guessing Game

🎯 **Intermediate Projects:**
• Todo List with local storage
• Weather App using APIs
• Quiz Application

🏆 **Advanced Projects:**
• Personal Portfolio Website
• Mini E-commerce Site
• Task Management Dashboard

Which type of project interests you most?""",

            # Second response - implementation details
            """Let's dive deeper into implementing one of these projects - a Todo List app:

📋 **Core Features:**
• Add/edit/delete tasks
• Mark tasks as complete
• Sort by priority/date
• Filter by status

🔧 **Technical Components:**
• HTML/CSS for structure and styling
• JavaScript for functionality
• localStorage for data persistence

🛠️ **Step-by-Step Approach:**
1. Create the UI with HTML/CSS
2. Add event listeners for user interactions
3. Implement CRUD functionality
4. Add localStorage for saving data

Would you like me to provide some starter code for any of these steps?""",

            # Third response - portfolio focus
            """Let's talk about building a portfolio that showcases your skills effectively:

🎨 **Portfolio Structure:**
• Clean homepage with your bio and skills
• Project showcase with thumbnails
• Detailed project pages with problem/solution descriptions
• Contact information and social links

💻 **Technical Choices:**
• Static site with HTML/CSS/JavaScript for simplicity
• OR React/Next.js for more interactive experience
• GitHub Pages or Netlify for free hosting

🌟 **Portfolio Projects Checklist:**
• Include 3-5 diverse projects
• Highlight problem-solving process
• Show code organization and clean syntax
• Demonstrate responsive design skills

Would you like me to help you plan your portfolio structure or recommend a tech stack?"""
        ]
        
        index = min((topic_count - 1) % len(responses), len(responses) - 1)
        return {
            "response": responses[index],
            "suggestions": ["Start with calculator", "Show me todo list guide", "Help with portfolio"]
        }
    
    # Default response with variations
    default_responses = [
        # First response
        """That's an interesting question! I'm here to help with:

🎯 **Learning Guidance:**
• Personalized course recommendations
• Skill assessment and improvement tips

💻 **Coding Help:**
• Concept explanations
• Pattern and algorithm guidance
• Debugging tips

🚀 **Career Advice:**
• Project ideas for your portfolio
• Industry readiness preparation

Could you be more specific about what you'd like help with?""",

        # Second response
        """I'd be happy to assist! Here are the main areas I can help you with:

📚 **Learning Resources:**
• Interactive courses and tutorials
• Video learning platforms
• Practice challenges tailored to your level

🧩 **Programming Topics:**
• JavaScript fundamentals and advanced topics
• Frontend frameworks and libraries
• Backend development and APIs

👨‍💻 **Career Development:**
• Building an impressive GitHub profile
• Preparing for technical interviews
• Creating a developer portfolio

Let me know which area interests you most right now!""",

        # Third response
        """I'm your AI mentor, ready to support your programming journey! I can help with:

🔍 **Finding Your Path:**
• Assessing your current skills
• Setting realistic learning goals
• Creating personalized roadmaps

⚡ **Skill Acceleration:**
• Daily practice recommendations
• Problem-solving techniques
• Code review and improvement tips

🌱 **Growth Strategies:**
• Learning habit formation
• Overcoming coding challenges
• Building a professional network

What specific aspect of your coding journey would you like guidance on?"""
    ]
    
    index = min((topic_count - 1) % len(default_responses), len(default_responses) - 1)
    return {
        "response": default_responses[index],
        "suggestions": ["Get learning path", "Ask coding question", "Career guidance"]
    }

@app.get("/")
async def root() -> Dict[str, str]:
    return {"message": "AI Mentor API with Transformers is running!"}

@app.get("/health")
async def health_check() -> Dict[str, Any]:
    return {
        "status": "healthy",
        "model": model_name if generator is not None else "not_loaded",
        "device": device,
        "transformers_available": TRANSFORMERS_AVAILABLE,
        "model_loaded": generator is not None
    }

@app.post("/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest) -> ChatResponse:
    """Process chat requests with Transformers model or fallback to templates"""
    try:
        # Create or retrieve session
        session_id = request.session_id or str(uuid.uuid4())
        
        if session_id not in chat_sessions:
            chat_sessions[session_id] = SessionData()
        
        # Add user message to session
        chat_sessions[session_id].messages.append({
            "role": "user",
            "content": request.message,
            "timestamp": datetime.now().isoformat()
        })
        
        # Determine the topic for topic-specific counters
        message_lower = request.message.lower()
        if "learn" in message_lower or "study" in message_lower:
            topic_key = "learning"
        elif "code" in message_lower or "programming" in message_lower or "pattern" in message_lower:
            topic_key = "coding"
        elif "project" in message_lower or "portfolio" in message_lower or "build" in message_lower:
            topic_key = "projects"
        else:
            topic_key = "general"
            
        # Increment the specific topic counter
        chat_sessions[session_id].topic_counts[topic_key] += 1
        topic_question_count = chat_sessions[session_id].topic_counts[topic_key]
        
        # Check for repeated questions
        repeated_question = False
        recent_messages = []
        
        # Get recent user messages
        for msg in chat_sessions[session_id].messages:
            if msg["role"] == "user":
                recent_messages.append(msg["content"])
        
        if len(recent_messages) > 1:
            # Check similarity with previous questions
            for i in range(len(recent_messages) - 1):  # Exclude the current message
                prev_msg = recent_messages[i]
                curr_msg = request.message
                
                # If messages are very similar (80% similarity)
                similarity = similar(prev_msg, curr_msg)
                if similarity > 0.8 or prev_msg.lower() in curr_msg.lower() or curr_msg.lower() in prev_msg.lower():
                    repeated_question = True
                    break
        
        # Start time for measuring response generation
        start_time = time.time()
        
        # Default response and suggestions
        ai_response = ""
        suggestions = []
        token_count = 0
        
        # Format the conversation history for the model
        conversation_history = ""
        if generator is not None and TRANSFORMERS_AVAILABLE and tokenizer is not None:
            # Include up to the last 5 messages for context (to avoid exceeding token limits)
            history_limit = min(5, len(chat_sessions[session_id].messages) - 1)  # -1 to exclude the current message
            
            if history_limit > 0:
                recent_history = chat_sessions[session_id].messages[-history_limit-1:-1]  # Get recent messages except current
                
                for msg in recent_history:
                    role = "User" if msg["role"] == "user" else "AI"
                    conversation_history += f"{role}: {msg['content']}\n\n"
            
            # Add the current user message
            conversation_history += f"User: {request.message}\n\nAI:"
            
            # Calculate token count for metadata
            token_count = len(tokenizer(conversation_history)["input_ids"])
        
        if repeated_question:
            # If it's a repeated question, provide a variation response
            variations = [
                "Let me approach this from a different angle.",
                "Here's a more advanced perspective on this topic.",
                "Let me add some additional context that might help.",
                "Here's a practical example that illustrates this concept.",
                "Let me break this down differently to make it clearer."
            ]
            index = (topic_question_count - 1) % len(variations)
            variation_intro = variations[index]
            
            # Use the model if available, otherwise use fallback responses
            if generator is not None and TRANSFORMERS_AVAILABLE:
                try:
                    prompt = f"""
                    The user has asked this question before: "{request.message}"
                    
                    I should provide a different perspective or additional information.
                    {variation_intro}
                    
                    My response:
                    """
                    
                    # Generate response
                    result = generator(prompt, max_length=512)
                    ai_response = clean_response(result[0]["generated_text"])
                except Exception as e:
                    print(f"Error generating response: {str(e)}")
                    # Fallback to template responses
                    fallback_data = get_fallback_response(request.message, topic_question_count)
                    ai_response = f"I notice you're asking about this again. {variation_intro}\n\n{fallback_data['response']}"
                    suggestions = fallback_data["suggestions"]
            else:
                # Get fallback response
                fallback_data = get_fallback_response(request.message, topic_question_count)
                ai_response = f"I notice you're asking about this again. {variation_intro}\n\n{fallback_data['response']}"
                suggestions = fallback_data["suggestions"]
        else:
            # For new questions
            if generator is not None and TRANSFORMERS_AVAILABLE:
                # Generate response if the model is available
                try:
                    result = generator(conversation_history, max_length=512)
                    full_output = result[0]["generated_text"]
                    ai_response = clean_response(full_output)
                except Exception as e:
                    print(f"Error generating response: {str(e)}")
                    # Fallback to template responses
                    fallback_data = get_fallback_response(request.message, topic_question_count)
                    ai_response = fallback_data["response"]
                    suggestions = fallback_data["suggestions"]
            else:
                # Get fallback response
                fallback_data = get_fallback_response(request.message, topic_question_count)
                ai_response = fallback_data["response"]
                suggestions = fallback_data["suggestions"]
        
        # Calculate processing time
        processing_time = time.time() - start_time
        
        # Generate suggestions if not already set
        if not suggestions:
            suggestions = generate_suggestions(request.message, ai_response)
        
        # Add AI response to session
        chat_sessions[session_id].messages.append({
            "role": "assistant",
            "content": ai_response,
            "timestamp": datetime.now().isoformat()
        })
        
        # Add response to set of previous responses (track first 100 chars to save memory)
        chat_sessions[session_id].previous_responses.add(ai_response[:100])
        
        return ChatResponse(
            response=ai_response,
            session_id=session_id,
            suggestions=suggestions,
            model_metadata={
                "model": model_name if generator is not None else "fallback",
                "processing_time": processing_time,
                "device": device,
                "token_count": token_count,
                "transformers_available": TRANSFORMERS_AVAILABLE,
                "model_loaded": generator is not None,
                "confidence": 0.9  # Placeholder confidence value
            }
        )
    except Exception as e:
        print(f"Error processing chat request: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error processing request: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    PORT = 8001  # Using a different port to avoid conflicts
    print(f"🚀 Starting AI Mentor API with Transformers on port {PORT}")
    print(f"📍 API Documentation: http://localhost:{PORT}/docs")
    print(f"💬 Chat Endpoint: http://localhost:{PORT}/chat")
    print(f"🔧 Health Check: http://localhost:{PORT}/health")
    uvicorn.run(app, host="0.0.0.0", port=PORT)
