import os
import uuid
import time
from datetime import datetime
from typing import Optional, List, Dict, Any, Set, Union

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# FastAPI app
app = FastAPI(title="Simple AI Mentor API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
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

# Store chat sessions
chat_sessions: Dict[str, Dict[str, Any]] = {}

@app.get("/")
async def root() -> Dict[str, str]:
    return {"message": "Simple AI Mentor API is running!"}

@app.get("/health")
async def health_check() -> Dict[str, Any]:
    return {
        "status": "healthy",
        "models": ["model1", "model2", "model3"]
    }

def get_variation_response(message: str, question_count: int) -> str:
    """Generate a variation response based on repeated questions"""
    # Provide different ways to address the same topic
    variations = [
        "Let me approach this from a different angle.",
        "Here's a more advanced perspective on this topic.",
        "Let me add some additional context that might help.",
        "Here's a practical example that illustrates this concept.",
        "Let me break this down differently to make it clearer."
    ]
    
    index = (question_count - 1) % len(variations)
    return variations[index]

def get_response(message: str, session_id: Optional[str] = None, 
                previous_responses: Optional[Set[str]] = None, 
                question_count: int = 1, 
                recent_messages: Optional[List[str]] = None) -> Dict[str, Any]:
    """Generate a response based on the message and conversation history"""
    message = message.lower()
    recent_msgs: List[str] = recent_messages or []
    prev_responses: Set[str] = previous_responses or set()
    
    # Check for repeated questions
    repeated_question = False
    if len(recent_msgs) > 1:
        # Check if this message is very similar to a recent one (except for the current message)
        for past_msg in recent_msgs[:-1]:  # All except current
            if isinstance(past_msg, str) and (
                message in past_msg.lower() or 
                past_msg.lower() in message or
                # Calculate similarity based on common words
                len(set(message.split()) & set(past_msg.lower().split())) >= 3
            ):
                repeated_question = True
                break
    
    # Handle repeated questions
    if repeated_question:
        return {
            "response": f"I notice you're asking about this again. Let me try to clarify or provide more information. {get_variation_response(message, question_count)}",
            "suggestions": ["Tell me more details", "Try a different approach", "I need specific examples"]
        }
    
    # Get response variations based on question count
    # For common topics, provide different angles or more detail as conversation progresses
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
        index = min((question_count - 1) % len(responses), len(responses) - 1)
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
        
        index = min((question_count - 1) % len(responses), len(responses) - 1)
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
        
        index = min((question_count - 1) % len(responses), len(responses) - 1)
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
    
    index = min((question_count - 1) % len(default_responses), len(default_responses) - 1)
    return {
        "response": default_responses[index],
        "suggestions": ["Get learning path", "Ask coding question", "Career guidance"]
    }

def get_variation_response(message: str, question_count: int):
    """Generate a variation response based on repeated questions"""
    # Provide different ways to address the same topic
    variations = [
        "Let me approach this from a different angle.",
        "Here's a more advanced perspective on this topic.",
        "Let me add some additional context that might help.",
        "Here's a practical example that illustrates this concept.",
        "Let me break this down differently to make it clearer."
    ]
    
    index = (question_count - 1) % len(variations)
    return variations[index]

def get_response(message: str, session_id: str = None, previous_responses: set = None, question_count: int = 1, recent_messages: list = None):
    """Generate a response based on the message and conversation history"""
    message = message.lower()
    recent_messages = recent_messages or []
    previous_responses = previous_responses or set()
    
    # Check for repeated questions
    repeated_question = False
    if len(recent_messages) > 1:
        # Check if this message is very similar to a recent one
        for past_msg in recent_messages[:-1]:  # All except current
            if isinstance(past_msg, str) and (message in past_msg.lower() or past_msg.lower() in message):
                repeated_question = True
                break
    
    # Handle repeated questions
    if repeated_question:
        return {
            "response": f"I notice you're asking about this again. Let me try to clarify or provide more information. {get_variation_response(message, question_count)}",
            "suggestions": ["Tell me more details", "Try a different approach", "I need specific examples"]
        }
    
    # Get response variations based on question count
    # For common topics, provide different angles or more detail as conversation progresses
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
        index = min((question_count - 1) % len(responses), len(responses) - 1)
        return {
            "response": responses[index],
            "suggestions": ["Get resource links", "More project ideas", "Explain functions basics"]
        }
    
    if "code" in message.lower() or "programming" in message.lower():
        return {
            "response": """Great question! Coding patterns are fundamental problem-solving templates. Here are key patterns to master:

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
            "suggestions": ["Show me star patterns", "Explain number patterns", "Practice recommendations"]
        }
    
    if "project" in message.lower() or "portfolio" in message.lower():
        return {
            "response": """Perfect! Projects are the best way to apply your learning. Based on your current level, here are some great project ideas:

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
            "suggestions": ["Start with calculator", "Show me todo list guide", "Help with portfolio"]
        }
    
    return {
        "response": """That's an interesting question! I'm here to help with:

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
        "suggestions": ["Get learning path", "Ask coding question", "Career guidance"]
    }

@app.post("/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest) -> ChatResponse:
    """Process chat requests with simulated responses"""
    try:
        # Create or retrieve session
        session_id = request.session_id or str(uuid.uuid4())
        
        if session_id not in chat_sessions:
            chat_sessions[session_id] = {
                "created_at": datetime.now(),
                "messages": [],
                "previous_responses": set(),  # Track previous responses
                "question_count": 0           # Track question count for variations
            }
        
        # Add user message to session
        chat_sessions[session_id]["messages"].append({
            "role": "user",
            "content": request.message,
            "timestamp": datetime.now().isoformat()
        })
        
        # Update question count
        chat_sessions[session_id]["question_count"] += 1
        
        # Simulate processing time
        start_time = time.time()
        time.sleep(0.5)  # Reduced delay for better UX
        total_time = time.time() - start_time
        
        # Get last user messages for context (exclude current message)
        recent_messages = []
        if len(chat_sessions[session_id]["messages"]) > 1:
            recent_messages = [
                msg["content"] 
                for msg in chat_sessions[session_id]["messages"][:-1]  # Exclude the message just added
                if msg["role"] == "user"
            ]
        
        # Add current message to ensure it's included in analysis
        recent_messages.append(request.message)
        
        # Category-based question count to track topic-specific progression
        message_lower = request.message.lower()
        if "learn" in message_lower or "study" in message_lower:
            topic_key = "learning"
        elif "code" in message_lower or "programming" in message_lower or "pattern" in message_lower:
            topic_key = "coding"
        elif "project" in message_lower or "portfolio" in message_lower or "build" in message_lower:
            topic_key = "projects"
        else:
            topic_key = "general"
            
        # Initialize topic counters if they don't exist
        if "topic_counts" not in chat_sessions[session_id]:
            chat_sessions[session_id]["topic_counts"] = {
                "learning": 0,
                "coding": 0,
                "projects": 0,
                "general": 0
            }
            
        # Increment the specific topic counter
        chat_sessions[session_id]["topic_counts"][topic_key] += 1
        topic_question_count = chat_sessions[session_id]["topic_counts"][topic_key]
        
        # Get response with context awareness
        response_data = get_response(
            request.message, 
            session_id=session_id,
            previous_responses=chat_sessions[session_id].get("previous_responses", set()),
            question_count=topic_question_count,  # Use topic-specific question count
            recent_messages=recent_messages
        )
        
        # Track this response to avoid repetition
        if "previous_responses" not in chat_sessions[session_id]:
            chat_sessions[session_id]["previous_responses"] = set()
            
        chat_sessions[session_id]["previous_responses"].add(response_data["response"][:100])  # Track first 100 chars
        
        # Add AI response to session
        chat_sessions[session_id]["messages"].append({
            "role": "assistant",
            "content": response_data["response"],
            "timestamp": datetime.now().isoformat()
        })
        
        # Create model times
        model_times = {
            "model1_time": total_time * 0.3,
            "model2_time": total_time * 0.4,
            "model3_time": total_time * 0.2,
            "fusion_time": total_time * 0.1,
            "total_time": total_time
        }
        
        return ChatResponse(
            response=response_data["response"],
            session_id=session_id,
            suggestions=response_data.get("suggestions", ["Ask more", "Tell me more", "Change topic"]),
            model_metadata={
                "models_used": ["model1", "model2", "model3"],
                **model_times,
                "confidence": 0.95
            }
        )
        
    except Exception as e:
        print(f"Error processing chat request: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error processing request: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    print("🚀 Starting Simple AI Mentor API")
    print("📍 API Documentation: http://localhost:8000/docs")
    print("💬 Chat Endpoint: http://localhost:8000/chat")
    print("🔧 Health Check: http://localhost:8000/health")
    uvicorn.run(app, host="0.0.0.0", port=8000)
