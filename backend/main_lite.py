from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List
import os
import uuid
import time
from datetime import datetime
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="EduBridge AI Backend (Lite)",
    description="Lightweight backend API for Logic to Career application",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:8080", "http://localhost:3000", "http://localhost:5173", "http://localhost:8084", "http://localhost:8085", "http://localhost:8086", "http://localhost:8087", "http://127.0.0.1:8080", "http://127.0.0.1:5173", "http://127.0.0.1:8084", "http://127.0.0.1:8085", "http://127.0.0.1:8086", "http://127.0.0.1:8087"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models for request/response
class ChatRequest(BaseModel):
    message: str
    bot_type: str = "general"  # "mentor", "coach", "assistant"
    session_id: Optional[str] = None
    user_id: Optional[str] = None

class ChatResponse(BaseModel):
    response: str
    bot_type: str
    session_id: str
    confidence: Optional[float] = None

class ModelStatus(BaseModel):
    model_name: str
    status: str
    loaded: bool

# Store chat sessions in memory (for demo purposes)
chat_sessions = {}

@app.get("/")
async def root():
    return {"message": "EduBridge AI Backend (Lite) is running!"}

@app.get("/health")
async def health_check():
    return {
        "status": "healthy", 
        "mode": "lite",
        "models_loaded": ["fallback_responses"],
        "features": ["basic_chat", "session_management", "cors_enabled"]
    }

@app.post("/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    """
    Chat endpoint with intelligent fallback responses
    """
    try:
        session_id = request.session_id or str(uuid.uuid4())
        
        # Initialize session if not exists
        if session_id not in chat_sessions:
            chat_sessions[session_id] = {
                "created_at": datetime.now(),
                "messages": [],
                "user_id": request.user_id
            }
        
        # Add user message to session
        chat_sessions[session_id]["messages"].append({
            "role": "user",
            "content": request.message,
            "timestamp": datetime.now().isoformat(),
            "bot_type": request.bot_type
        })
        
        # Generate intelligent response
        response_text = generate_smart_response(request.message, request.bot_type)
        
        # Add AI response to session
        chat_sessions[session_id]["messages"].append({
            "role": "assistant", 
            "content": response_text,
            "timestamp": datetime.now().isoformat(),
            "bot_type": request.bot_type
        })
        
        return ChatResponse(
            response=response_text,
            bot_type=request.bot_type,
            session_id=session_id,
            confidence=0.8
        )
        
    except Exception as e:
        logger.error(f"Error processing chat request: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error processing request: {str(e)}")

def generate_smart_response(message: str, bot_type: str) -> str:
    """Generate intelligent responses based on message content and bot type"""
    
    message_lower = message.lower()
    
    # Greeting responses
    if any(word in message_lower for word in ["hello", "hi", "hey", "start", "begin"]):
        greetings = {
            "mentor": "Hello! I'm your AI Mentor. I specialize in deep guidance and step-by-step learning. I'll help you build strong logical thinking skills and understand complex programming concepts thoroughly.",
            "coach": "Hi there! I'm your AI Coach. I focus on interactive learning and personalized skill development. Let's work together to improve your coding abilities through practice and guidance.",
            "assistant": "Hey! I'm your friendly AI Assistant. I'm here to provide quick help, tips, and keep you motivated on your learning journey. What can I help you with today?",
            "general": "Welcome! I'm your Smart AI Assistant. I adapt my responses based on what you need - whether it's detailed explanations, quick help, or coaching guidance."
        }
        return greetings.get(bot_type, greetings["general"])
    
    # Learning and "what should I learn" questions
    if any(word in message_lower for word in ["what should i learn", "learn next", "what to learn", "learning path", "study next"]) or \
       (("learn" in message_lower) and any(word in message_lower for word in ["what", "next", "should", "recommend"])):
        
        if bot_type == "mentor":
            return """Based on your current progress, I recommend focusing on Functions and Data Structures! Here's a personalized learning path:

📚 **Immediate Focus:**
• JavaScript Functions (2-3 hours)
• Array methods and manipulation
• Object-oriented programming basics

🎯 **Practice Projects:**
• Build a simple calculator
• Create a todo list app
• Develop a quiz application

📖 **Recommended Resources:**
• freeCodeCamp JavaScript course
• MDN Web Docs for reference
• "Eloquent JavaScript" book

🚀 **Learning Strategy:**
1. **Theory first** - Understand the concepts
2. **Practice immediately** - Code examples as you learn
3. **Build projects** - Apply knowledge in real scenarios
4. **Review and refactor** - Improve your existing code

This structured approach will boost your readiness from 67% to 85%! Would you like specific links to these resources?"""
        
        elif bot_type == "coach":
            return """Let's create your personalized learning roadmap together! 

🎯 **Assessment Questions:**
• What's your current programming experience level?
• What type of applications interest you most?
• How much time can you dedicate daily?

🏃‍♂️ **Recommended Next Steps:**
1. **Week 1-2:** Master JavaScript fundamentals
2. **Week 3-4:** Learn DOM manipulation and events
3. **Week 5-6:** Build 3 interactive projects
4. **Week 7-8:** Explore a framework (React/Vue)

💪 **Daily Practice Plan:**
• Morning: 30 min theory/tutorials
• Evening: 60 min hands-on coding
• Weekend: Project building sessions

📊 **Progress Tracking:**
I'll help you track your advancement and adjust the plan based on your progress!

Ready to start? What's your current skill level: Beginner, Intermediate, or Advanced?"""
        
        else:  # assistant or general
            return """Here's a quick learning path tailored for you:

✨ **Immediate Priorities:**
• Complete JavaScript fundamentals
• Practice with array methods
• Build 2-3 small projects

🚀 **Quick Wins (This Week):**
• Functions and scope
• DOM manipulation basics
• Event handling

💡 **Pro Tips:**
• Code every day, even 15 minutes helps
• Join coding communities for motivation
• Don't skip the fundamentals!

🎯 **Goal:** Reach 80% readiness in 3-4 weeks with consistent practice!

Want specific resource recommendations or project ideas?"""
    
    # Programming and coding questions
    if any(word in message_lower for word in ["programming", "coding", "code", "algorithm", "function", "how to code", "programming help"]):
        if bot_type == "mentor":
            return """Programming is both an art and a science! Let me guide you through the fundamentals:

📚 **Learning Hierarchy:**
1. **Syntax** - The grammar of the programming language
2. **Logic** - How to structure your thinking
3. **Patterns** - Common solutions to recurring problems
4. **Architecture** - How to organize larger programs

🔧 **Essential Concepts:**
• Variables and data types
• Control structures (if/else, loops)
• Functions and modular programming
• Data structures (arrays, objects)

📖 **Study Approach:**
• Master one concept before moving to the next
• Write code examples for everything you learn
• Teach concepts to others (or even to yourself out loud)

🎯 **Practice Strategy:**
1. **Read** the documentation
2. **Write** simple examples
3. **Debug** when things go wrong
4. **Refactor** to improve your code

What specific programming concept would you like me to explain in depth?"""

        elif bot_type == "coach":
            return """Let's level up your programming skills! I'll help you practice and improve:

🎯 **Skill Assessment:**
Where are you in your programming journey?
• Complete beginner
• Know basics, want to improve
• Have experience, need specific help

💻 **Interactive Practice Plan:**
• **Week 1:** Variables, data types, basic operations
• **Week 2:** Control flow (if/else, loops)
• **Week 3:** Functions and scope
• **Week 4:** Arrays and objects

🏆 **Daily Coding Goals:**
• **15 minutes:** Read/watch tutorials
• **30 minutes:** Write code examples
• **15 minutes:** Debug and experiment

📊 **Progress Tracking:**
I'll provide weekly challenges and track your improvement!

What's your current programming experience, and what would you like to work on first?"""

        else:  # assistant or general
            return """Programming can be really fun once you get the hang of it! Here's how to get started:

🚀 **Beginner-Friendly Path:**
• Start with Python or JavaScript (easier syntax)
• Use interactive platforms like Codecademy or freeCodeCamp
• Build small projects that interest you

💡 **Pro Tips:**
• Code every day, even if it's just 15 minutes
• Don't just read code - type it out yourself
• Join coding communities for support

🛠️ **Free Resources:**
• freeCodeCamp (comprehensive and free)
• Python.org tutorial (official Python guide)
• MDN Web Docs (for web development)

✨ **Quick Start:**
1. Pick a language (Python for beginners)
2. Find a tutorial you like
3. Code along with examples
4. Build something simple (calculator, todo list)

What type of programming interests you most? Web development, mobile apps, games, or something else?"""
    
    # Help and motivation
    if any(word in message_lower for word in ["stuck", "difficult", "hard", "frustrated", "help", "motivation", "encourage"]):
        return """I understand that learning can be challenging, but you're doing great by seeking help! 

💪 **Remember Why You Started:**
Every expert was once a beginner. Programming skills open doors to:
• Creative problem-solving opportunities
• High-demand career paths
• The ability to build solutions that help others

🎯 **When You Feel Stuck:**
1. Step away for a few minutes
2. Explain the problem out loud
3. Research similar examples online
4. Ask for help (like you're doing now!)

What specific challenge are you facing right now? Let's work through it together!"""
    
    # Project questions
    if any(word in message_lower for word in ["project", "build", "create", "app", "portfolio", "ideas"]):
        return """Building projects is the best way to learn! Here are ideas:

🚀 **Beginner Projects:**
• Calculator, Todo List, Quiz App

🎯 **Intermediate Projects:** 
• Weather App, Personal Blog, Expense Tracker

🏆 **Advanced Projects:**
• Social Media Clone, E-commerce Site

What type of project interests you most?"""
    
    # Default responses based on bot type if no specific topic matches
    default_responses = {
        "mentor": """That's an interesting question! As your AI Mentor, I'm here to provide detailed guidance on programming concepts, learning paths, and skill development. Could you be more specific about what you'd like to learn?""",
        "coach": """Thanks for reaching out! As your AI Coach, I'm ready to help with interactive learning, practice sessions, and goal planning. What specific area would you like to work on?""",
        "assistant": """Hi there! I'm your friendly AI Assistant, ready to help with programming questions, tips, and resources. How can I help make your learning journey easier?""",
        "general": """Hello! I'm here to help with whatever you need - detailed explanations, interactive guidance, or quick support. What would you like to explore today?"""
    }
    
    return default_responses.get(bot_type, default_responses["general"])


@app.get("/models/status", response_model=List[ModelStatus])
async def get_models_status():
    """Get status of all AI models (fallback mode)"""
    return [
        ModelStatus(
            model_name="intelligent_responses",
            status="active",
            loaded=True
        ),
        ModelStatus(
            model_name="contextual_understanding", 
            status="active",
            loaded=True
        ),
        ModelStatus(
            model_name="educational_guidance",
            status="active", 
            loaded=True
        )
    ]

@app.get("/chat/sessions/{user_id}")
async def get_user_sessions(user_id: str):
    """Get chat sessions for a user"""
    user_sessions = []
    for session_id, session_data in chat_sessions.items():
        if session_data.get("user_id") == user_id:
            user_sessions.append({
                "session_id": session_id,
                "created_at": session_data["created_at"].isoformat(),
                "message_count": len(session_data["messages"])
            })
    return user_sessions

@app.delete("/chat/sessions/{session_id}")
async def delete_session(session_id: str):
    """Delete a chat session"""
    if session_id in chat_sessions:
        del chat_sessions[session_id]
        return {"message": "Session deleted successfully"}
    else:
        raise HTTPException(status_code=404, detail="Session not found")

if __name__ == "__main__":
    import uvicorn
    print("🚀 Starting EduBridge AI Backend (Lite Mode)")
    print("📍 API Documentation: http://localhost:8000/docs")
    print("💬 Chat Endpoint: http://localhost:8000/chat")
    print("🔧 Health Check: http://localhost:8000/health")
    uvicorn.run(app, host="0.0.0.0", port=8000)
