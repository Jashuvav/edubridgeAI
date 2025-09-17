# EduBridge AI Backend

This backend provides AI-powered chatbot functionality for the Logic to Career application using multiple Hugging Face models.

## Features

- **Multiple AI Models**: Integrates Llama-3.1-8B-Instruct, BlenderBot-3B, and DialoGPT-medium
- **Specialized Bots**: 
  - Mentor Bot (Llama): Deep guidance and logic-building walkthroughs
  - Coach Bot (BlenderBot): Interactive coaching and personalized learning  
  - Assistant Bot (DialoGPT): Quick tips and motivational support
- **Session Management**: Maintains conversation context and history
- **RESTful API**: Clean API endpoints for frontend integration
- **CORS Support**: Configured for frontend development
- **Error Handling**: Robust error handling with fallback responses

## Setup

### Prerequisites

- Python 3.8+ 
- pip or conda
- CUDA GPU (optional, for faster inference)

### Installation

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Copy environment configuration:
```bash
cp .env.example .env
```

5. Edit `.env` file with your preferences

### Running the Server

Start the development server:
```bash
python main.py
```

Or using uvicorn directly:
```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

The API will be available at: `http://localhost:8000`

API documentation: `http://localhost:8000/docs`

## API Endpoints

### Chat Endpoint
```
POST /chat
Content-Type: application/json

{
  "message": "How do I improve my logical thinking?",
  "bot_type": "mentor",
  "session_id": "optional-session-id",
  "user_id": "optional-user-id"
}
```

Response:
```json
{
  "response": "Logical thinking improves with practice...",
  "bot_type": "mentor", 
  "session_id": "uuid-session-id",
  "confidence": 0.8
}
```

### Bot Types
- `mentor`: Deep guidance using Llama model
- `coach`: Interactive coaching using BlenderBot
- `assistant`: Quick help using DialoGPT
- `general`: Automatic model selection

### Other Endpoints
- `GET /health` - Health check and model status
- `GET /models/status` - List all models and their status
- `POST /models/load/{model_name}` - Load specific model
- `POST /models/unload/{model_name}` - Unload model to free memory
- `GET /chat/sessions/{user_id}` - Get user's chat sessions
- `DELETE /chat/sessions/{session_id}` - Delete chat session

## Model Information

### Llama-3.1-8B-Instruct (Mentor Bot)
- **Purpose**: Deep guidance and step-by-step logic tutorials
- **Strengths**: Complex reasoning, detailed explanations
- **Context**: Up to 128K tokens
- **Languages**: Multiple including Hindi

### BlenderBot-3B (Coach Bot)  
- **Purpose**: Interactive coaching and personalized learning
- **Strengths**: Context-aware conversations, engaging dialogue
- **Use Cases**: Q&A sessions, skill assessment

### DialoGPT-medium (Assistant Bot)
- **Purpose**: Quick tips and motivational support
- **Strengths**: Human-like responses, fast inference
- **Use Cases**: General assistance, encouragement

## Frontend Integration

Add these functions to your React frontend:

```javascript
// Chat API service
const API_BASE = 'http://localhost:8000';

export const chatAPI = {
  async sendMessage(message, botType = 'general', sessionId = null) {
    const response = await fetch(`${API_BASE}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        bot_type: botType,
        session_id: sessionId,
      }),
    });
    return response.json();
  },

  async getModelStatus() {
    const response = await fetch(`${API_BASE}/models/status`);
    return response.json();
  },

  async healthCheck() {
    const response = await fetch(`${API_BASE}/health`);
    return response.json();
  }
};
```

## Development Notes

- Models are loaded on-demand to manage memory usage
- DialoGPT loads first as it's most reliable and lightweight
- GPU acceleration is used when available
- Fallback responses ensure the system always responds
- Session management maintains conversation context

## Troubleshooting

### Model Loading Issues
- Ensure sufficient RAM (8GB+ recommended)
- Some models may require Hugging Face account access
- Check internet connection for model downloads

### Performance Issues  
- Use GPU for faster inference
- Unload unused models to free memory
- Adjust MAX_TOKENS in .env for shorter responses

### CORS Issues
- Update ALLOWED_ORIGINS in .env with your frontend URL
- Ensure frontend and backend ports match configuration

## Production Deployment

For production:
1. Set DEBUG=False in .env
2. Use proper SECRET_KEY
3. Configure HTTPS
4. Use production WSGI server (gunicorn)
5. Set up proper logging and monitoring
6. Consider model caching and load balancing
