"""
EduBridge AI - Multi-Model Fusion Backend

This backend simulates a sophisticated multi-model approach combining:
- Llama (general knowledge and programming)
- BlenderBot (conversational and social)
- DialoGPT (concise and practical)

It uses a fusion approach to combine their strengths.
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List, Dict, Any
import logging
import uuid
from datetime import datetime
import time
import os
import random

# Import our fusion model simulator
from fusion_model import generate_smart_response

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="EduBridge AI Multi-Model Fusion Backend",
    description="Advanced backend using multiple AI models with fusion approach",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:8080", "http://localhost:3000", "http://127.0.0.1:8080", 
                  "http://localhost:8081", "http://localhost:8082", "http://localhost:8083"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models for request/response
class ChatRequest(BaseModel):
    message: str
    bot_type: str = "general"  # "mentor", "coach", "assistant", "general"
    session_id: Optional[str] = None
    user_id: Optional[str] = None
    history: Optional[List[Dict[str, Any]]] = []

class ChatResponse(BaseModel):
    response: str
    bot_type: str
    session_id: str
    confidence: Optional[float] = None
    processing_time: Optional[float] = None
    model_metadata: Optional[Dict[str, Any]] = None
    suggestions: Optional[List[str]] = None

class ModelStatus(BaseModel):
    model_name: str
    status: str
    loaded: bool
    specialty: Optional[List[str]] = None

# Store chat sessions in memory (for demo purposes)
chat_sessions = {}

# Helper function to generate suggestions based on message content
def generate_suggestions(user_message: str, ai_response: str) -> List[str]:
    """Generate contextual suggestions based on the user message and AI response"""
    # Default suggestions
    default_suggestions = ["Tell me more", "Can you explain that differently?", "What should I learn next?"]
    
    # Programming related suggestions
    if any(keyword in user_message.lower() for keyword in ["code", "program", "python", "java", "javascript"]):
        return [
            "Show me an example",
            "What are common mistakes?",
            "How can I practice this?",
            "What resources should I use to learn more?"
        ]
    
    # Career related suggestions
    if any(keyword in user_message.lower() for keyword in ["job", "career", "interview", "resume"]):
        return [
            "What skills should I focus on?",
            "How can I stand out to employers?",
            "Should I include this in my resume?",
            "What kind of projects showcase this skill?"
        ]
    
    # Learning path suggestions
    if any(keyword in user_message.lower() for keyword in ["learn", "study", "course", "resource"]):
        return [
            "Is this good for beginners?",
            "How long will it take to learn?",
            "What should I learn after this?",
            "Are there free resources available?"
        ]
        
    return default_suggestions

@app.get("/")
async def root():
    return {"message": "EduBridge AI Multi-Model Fusion Backend is running!"}

@app.get("/health")
async def health_check():
    return {
        "status": "healthy", 
        "mode": "multi_model_fusion",
        "models_loaded": ["llama_simulator", "blenderbot_simulator", "dialogpt_simulator", "fusion_brain"],
        "features": ["advanced_chat", "session_management", "model_fusion", "cors_enabled"]
    }

@app.post("/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    """
    Chat endpoint with intelligent multi-model fusion responses
    """
    try:
        start_time = time.time()
        session_id = request.session_id or str(uuid.uuid4())
        
        # Initialize session if not exists
        if session_id not in chat_sessions:
            chat_sessions[session_id] = {
                "created_at": datetime.now(),
                "messages": [],
                "user_id": request.user_id
            }
        
        # Convert existing messages to history format expected by the model
        history = request.history or []
        
        # If no history was provided but we have session messages, convert them
        if not history and session_id in chat_sessions:
            for msg in chat_sessions[session_id]["messages"]:
                role = "user" if msg["role"] == "user" else "ai"
                history.append({
                    "role": role,
                    "content": msg["content"]
                })
        
        # Add user message to session
        chat_sessions[session_id]["messages"].append({
            "role": "user",
            "content": request.message,
            "timestamp": datetime.now().isoformat(),
            "bot_type": request.bot_type
        })
        
        logger.info(f"Processing chat request: bot_type={request.bot_type}, session_id={session_id[:8]}")
        
        # Generate intelligent response using fusion model
        response_text = generate_smart_response(request.message, history)
        
        # Calculate processing time
        processing_time = time.time() - start_time
        
        # Add AI response to session
        chat_sessions[session_id]["messages"].append({
            "role": "assistant", 
            "content": response_text,
            "timestamp": datetime.now().isoformat(),
            "bot_type": request.bot_type,
            "processing_time": processing_time
        })
        
        # Log completion
        logger.info(f"Request processed in {processing_time:.2f}s: session_id={session_id[:8]}")
        
        # Generate suggestions based on the response
        suggestions = generate_suggestions(request.message, response_text)
        
        # Simulate model metadata for frontend display
        model_metadata = {
            "models_used": ["llama", "blender", "dialogpt", "fusion"],
            "llama_time": round(random.uniform(0.2, 0.5), 2),
            "blender_time": round(random.uniform(0.1, 0.3), 2),
            "dialogpt_time": round(random.uniform(0.1, 0.2), 2),
            "fusion_time": round(random.uniform(0.1, 0.3), 2),
            "total_time": round(processing_time, 2)
        }
        
        return ChatResponse(
            response=response_text,
            bot_type=request.bot_type,
            session_id=session_id,
            confidence=0.92,  # Simulated confidence score
            processing_time=processing_time,
            model_metadata=model_metadata,
            suggestions=suggestions
        )
        
    except Exception as e:
        logger.error(f"Error processing chat request: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error processing request: {str(e)}")

@app.get("/models/status", response_model=List[ModelStatus])
async def get_models_status():
    """Get status of all AI models in the system"""
    return [
        ModelStatus(
            model_name="llama_simulator",
            status="active",
            loaded=True,
            specialty=["Programming", "Learning Resources", "Conceptual Explanations"]
        ),
        ModelStatus(
            model_name="blenderbot_simulator", 
            status="active",
            loaded=True,
            specialty=["Career Advice", "Learning Strategies", "Motivational Guidance"]
        ),
        ModelStatus(
            model_name="dialogpt_simulator",
            status="active", 
            loaded=True,
            specialty=["Programming Tips", "Career Development", "Concise Explanations"]
        ),
        ModelStatus(
            model_name="fusion_brain",
            status="active", 
            loaded=True,
            specialty=["Response Integration", "Multi-perspective Analysis", "Comprehensive Solutions"]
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

@app.get("/model/sample_response")
async def get_sample_response():
    """Get sample responses from each model for demonstration"""
    sample_query = "Explain how to learn programming effectively"
    
    # Simulate individual model responses
    responses = {
        "llama": "Learning programming effectively requires a structured approach. Start with fundamentals like variables, control structures, and functions before moving to more complex topics. Practice daily with small projects that gradually increase in complexity. Use resources like documentation, tutorials, and online courses, but focus on building real projects to solidify your understanding. Join programming communities to get feedback and stay motivated. Remember that debugging is a crucial skill - don't just copy solutions when you encounter errors, but understand why they happen.",
        
        "blenderbot": "I'd recommend starting with a language that matches your goals! For web development, try JavaScript. For data science, Python is great. The key is consistent practice - even 30 minutes daily is better than occasional long sessions. Find projects you're excited about, as motivation is crucial when learning to code. Don't worry about memorizing everything; understanding concepts and knowing how to find information is more important. How about starting with a simple project that interests you?",
        
        "dialogpt": "To learn programming effectively: 1) Choose ONE language to start (Python is great for beginners), 2) Build projects immediately - don't just watch tutorials, 3) Get comfortable with documentation, 4) Join coding communities for help when stuck, 5) Practice daily - consistency beats intensity. What specific programming area interests you most?"
    }
    
    # Fusion approach
    fusion_response = """To learn programming effectively, start with a language that aligns with your goals - Python for beginners or data science, JavaScript for web development. Focus on understanding fundamental concepts rather than memorizing syntax.

Practice consistently (even just 30 minutes daily) and build real projects from the beginning rather than just watching tutorials. This approach helps solidify your understanding and keeps you motivated.

Develop your debugging skills by solving errors yourself before looking at solutions. Use documentation as a primary resource and join programming communities to get feedback and stay motivated.

Remember that consistency beats intensity, and building projects you're excited about will significantly improve your learning experience. What specific programming area are you most interested in?"""
    
    return {
        "sample_query": sample_query,
        "individual_responses": responses,
        "fusion_response": fusion_response,
        "note": "This endpoint demonstrates how the fusion approach combines strengths from multiple models"
    }

if __name__ == "__main__":
    import uvicorn
    print("🚀 Starting EduBridge AI Multi-Model Fusion Backend")
    print("📍 API Documentation: http://localhost:8000/docs")
    print("💬 Chat Endpoint: http://localhost:8000/chat")
    print("🔧 Health Check: http://localhost:8000/health")
    print("🧠 Models: Llama (simulated), BlenderBot (simulated), DialoGPT (simulated), Fusion Brain")
    uvicorn.run(app, host="0.0.0.0", port=8000)
