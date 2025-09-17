import asyncio
import uuid
import logging
from typing import Dict, List, Optional
from datetime import datetime
from ai_models import AIModelManager

logger = logging.getLogger(__name__)

class ChatSession:
    """Represents a chat session with conversation history"""
    
    def __init__(self, session_id: str, user_id: Optional[str] = None):
        self.session_id = session_id
        self.user_id = user_id
        self.created_at = datetime.now()
        self.last_activity = datetime.now()
        self.messages = []
        self.context = ""
    
    def add_message(self, role: str, content: str, bot_type: str = "general"):
        """Add a message to the session history"""
        message = {
            "role": role,  # "user" or "assistant"
            "content": content,
            "bot_type": bot_type,
            "timestamp": datetime.now().isoformat()
        }
        self.messages.append(message)
        self.last_activity = datetime.now()
        
        # Update context for better responses
        self._update_context()
    
    def _update_context(self):
        """Update conversation context for better AI responses"""
        # Keep last 5 messages for context
        recent_messages = self.messages[-5:]
        context_parts = []
        
        for msg in recent_messages:
            context_parts.append(f"{msg['role']}: {msg['content']}")
        
        self.context = "\n".join(context_parts)
    
    def get_context(self) -> str:
        """Get conversation context"""
        return self.context

class ChatService:
    """Service for handling chat interactions with AI models"""
    
    def __init__(self, model_manager: AIModelManager):
        self.model_manager = model_manager
        self.sessions: Dict[str, ChatSession] = {}
        
        # Define bot personalities and prompts
        self.bot_prompts = {
            "mentor": {
                "system_prompt": "You are an AI mentor specializing in logic building and programming concepts. You provide detailed, step-by-step explanations and help users understand complex topics. Be patient, encouraging, and thorough in your explanations.",
                "greeting": "Hello! I'm your AI mentor. I'm here to help you build strong logical thinking skills and understand programming concepts step by step. What would you like to learn today?"
            },
            "coach": {
                "system_prompt": "You are an AI coaching assistant focused on personalized learning and skill development. You provide interactive guidance, ask probing questions, and help users apply what they learn. Be supportive and adaptive to different learning styles.",
                "greeting": "Hi there! I'm your AI coach. I'll help you practice your skills and guide you through personalized learning experiences. What specific area would you like to work on?"
            },
            "assistant": {
                "system_prompt": "You are a friendly AI assistant providing quick help, tips, and motivation. You give concise, helpful responses and maintain a positive, encouraging tone. Focus on being supportive and practical.",
                "greeting": "Hey! I'm your AI assistant. I'm here to provide quick tips, answer questions, and keep you motivated on your learning journey. How can I help you today?"
            },
            "general": {
                "system_prompt": "You are an AI assistant for EduBridge AI, a platform focused on logic building and career development. Be helpful, informative, and encouraging. Adapt your response style based on the user's needs.",
                "greeting": "Welcome to EduBridge AI! I'm here to help you with logic building, programming concepts, and career guidance. What can I assist you with?"
            }
        }
    
    async def process_message(self, message: str, bot_type: str = "general", 
                            session_id: Optional[str] = None, 
                            user_id: Optional[str] = None) -> Dict:
        """Process a chat message and return AI response"""
        
        # Get or create session
        if session_id is None:
            session_id = str(uuid.uuid4())
        
        if session_id not in self.sessions:
            self.sessions[session_id] = ChatSession(session_id, user_id)
        
        session = self.sessions[session_id]
        
        # Add user message to session
        session.add_message("user", message, bot_type)
        
        try:
            # Get appropriate AI model
            model_key = self.model_manager.get_best_model_for_task(bot_type)
            
            if model_key is None:
                # Fallback response if no models are available
                response_text = self._get_fallback_response(message, bot_type)
            else:
                # Generate AI response
                response_text = await self._generate_ai_response(
                    message, bot_type, session, model_key
                )
            
            # Add AI response to session
            session.add_message("assistant", response_text, bot_type)
            
            return {
                "response": response_text,
                "bot_type": bot_type,
                "session_id": session_id,
                "confidence": 0.8  # Could be calculated based on model performance
            }
            
        except Exception as e:
            logger.error(f"Error processing message: {e}")
            error_response = "I apologize, but I'm having trouble processing your request right now. Please try again."
            
            session.add_message("assistant", error_response, bot_type)
            
            return {
                "response": error_response,
                "bot_type": bot_type,
                "session_id": session_id,
                "confidence": 0.1
            }
    
    async def _generate_ai_response(self, message: str, bot_type: str, 
                                  session: ChatSession, model_key: str) -> str:
        """Generate AI response using the specified model"""
        
        # Get bot configuration
        bot_config = self.bot_prompts.get(bot_type, self.bot_prompts["general"])
        
        # Build prompt with context
        prompt_parts = [bot_config["system_prompt"]]
        
        # Add conversation context if available
        context = session.get_context()
        if context:
            prompt_parts.append("Conversation history:")
            prompt_parts.append(context)
        
        prompt_parts.append(f"User: {message}")
        prompt_parts.append("Assistant:")
        
        full_prompt = "\n".join(prompt_parts)
        
        # Generate response using AI model
        try:
            response = await self.model_manager.generate_response(
                model_key, full_prompt, max_length=512
            )
            
            # Clean up response
            response = self._clean_response(response, message)
            
            return response
            
        except Exception as e:
            logger.error(f"Error generating AI response: {e}")
            return self._get_fallback_response(message, bot_type)
    
    def _clean_response(self, response: str, original_message: str) -> str:
        """Clean and format AI response"""
        # Remove any repetition of the user's message
        if original_message in response:
            response = response.replace(original_message, "").strip()
        
        # Remove common AI artifacts
        response = response.replace("Assistant:", "").strip()
        response = response.replace("AI:", "").strip()
        
        # Ensure response isn't empty
        if not response or len(response.strip()) < 10:
            return "I understand your question, but let me think about that a bit more. Could you provide some additional context?"
        
        return response.strip()
    
    def _get_fallback_response(self, message: str, bot_type: str) -> str:
        """Generate fallback response when AI models are unavailable"""
        
        # Simple keyword-based responses
        message_lower = message.lower()
        
        if any(word in message_lower for word in ["hello", "hi", "hey", "start"]):
            return self.bot_prompts[bot_type]["greeting"]
        
        elif any(word in message_lower for word in ["logic", "algorithm", "programming"]):
            return "Logic building is fundamental to programming! Let's start with understanding how to break down problems into smaller, manageable steps. What specific concept would you like to explore?"
        
        elif any(word in message_lower for word in ["career", "job", "work"]):
            return "Career development in tech requires continuous learning and practice. Focus on building strong fundamentals in logic and problem-solving. What career path interests you most?"
        
        elif any(word in message_lower for word in ["help", "stuck", "confused"]):
            return "I'm here to help! Sometimes the best approach is to break down the problem step by step. Can you tell me more about what specific part is challenging you?"
        
        else:
            return f"That's an interesting question about {message[:50]}... Let me help you think through this systematically. Could you provide a bit more context so I can give you a more targeted response?"
    
    async def get_user_sessions(self, user_id: str) -> List[Dict]:
        """Get all sessions for a user"""
        user_sessions = []
        for session_id, session in self.sessions.items():
            if session.user_id == user_id:
                user_sessions.append({
                    "session_id": session_id,
                    "created_at": session.created_at.isoformat(),
                    "last_activity": session.last_activity.isoformat(),
                    "message_count": len(session.messages)
                })
        return user_sessions
    
    async def delete_session(self, session_id: str) -> bool:
        """Delete a chat session"""
        if session_id in self.sessions:
            del self.sessions[session_id]
            return True
        return False
    
    def get_session_history(self, session_id: str) -> Optional[List[Dict]]:
        """Get message history for a session"""
        if session_id in self.sessions:
            return self.sessions[session_id].messages
        return None
