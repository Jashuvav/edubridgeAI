# EduBridge AI - Complete Setup Guide

This project now includes a powerful AI backend with multiple chatbot models for enhanced learning assistance.

## 🚀 Quick Start

### Frontend Setup
The frontend is already running. If you need to restart it:

```bash
cd "d:\edubridge ai\logic-to-career"
npm run dev
```

### Backend Setup

#### Option 1: Automated Setup (Recommended)
1. Open PowerShell as Administrator
2. Navigate to the backend directory:
   ```powershell
   cd "d:\edubridge ai\logic-to-career\backend"
   ```
3. Run the setup script:
   ```powershell
   .\setup-backend.ps1
   ```

#### Option 2: Manual Setup
1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Create virtual environment:
   ```bash
   python -m venv venv
   ```

3. Activate virtual environment:
   - Windows: `venv\Scripts\activate`
   - Mac/Linux: `source venv/bin/activate`

4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

5. Start the server:
   ```bash
   python start.py
   ```

## 🤖 AI Models Integration

The backend integrates three specialized Hugging Face models:

### 1. **Llama-3.1-8B-Instruct** (Mentor Bot)
- **Purpose**: Deep guidance and logic-building walkthroughs
- **Strengths**: Complex reasoning, detailed explanations
- **Use Cases**: Step-by-step tutorials, advanced problem solving
- **Context Length**: Up to 128K tokens

### 2. **BlenderBot-3B** (Coach Bot)
- **Purpose**: Interactive coaching and personalized learning
- **Strengths**: Context-aware conversations, engaging dialogue
- **Use Cases**: Q&A sessions, skill assessments, practice guidance

### 3. **DialoGPT-medium** (Assistant Bot)
- **Purpose**: Quick tips and motivational support
- **Strengths**: Human-like responses, fast inference
- **Use Cases**: General assistance, encouragement, quick answers

## 🌐 API Endpoints

Once the backend is running (http://localhost:8000):

- **Chat Endpoint**: `POST /chat`
- **Health Check**: `GET /health`
- **Model Status**: `GET /models/status`
- **API Documentation**: `http://localhost:8000/docs`

## 💬 Bot Types

The frontend allows switching between different AI personalities:

- **🎓 Mentor**: Deep logic and programming guidance
- **💪 Coach**: Interactive coaching and skill development
- **🤝 Assistant**: Quick help and motivational support
- **🧠 General**: Smart adaptive assistant

## 📱 Features

### Frontend Features
- Real-time chat interface with multiple AI bots
- Bot switching during conversations
- Session management and history
- Connection status monitoring
- Offline mode with fallback responses
- Quick question suggestions

### Backend Features
- Multi-model AI integration
- Session-based conversations
- Context-aware responses
- Model management (load/unload)
- Fallback responses for reliability
- RESTful API with comprehensive documentation

## 🔧 Configuration

### Environment Variables

**Frontend** (`.env`):
```env
VITE_API_BASE_URL=http://localhost:8000
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_key
```

**Backend** (`backend/.env`):
```env
HOST=0.0.0.0
PORT=8000
DEBUG=True
DEFAULT_MODEL=dialogpt
ENABLE_GPU=True
MAX_TOKENS=512
TEMPERATURE=0.7
```

## 🚨 Troubleshooting

### Backend Issues

**1. Python/pip not found**
- Install Python 3.8+ from https://www.python.org/downloads/
- Make sure Python is added to PATH

**2. Model loading errors**
- Ensure sufficient RAM (8GB+ recommended)
- Check internet connection for model downloads
- Some models may require Hugging Face account

**3. GPU issues**
- CUDA is optional but recommended for faster inference
- Set `ENABLE_GPU=False` in `.env` if GPU causes issues

**4. Port conflicts**
- Change `PORT=8001` in backend `.env` if port 8000 is busy
- Update `VITE_API_BASE_URL` in frontend `.env` accordingly

### Frontend Issues

**1. API connection errors**
- Ensure backend is running on http://localhost:8000
- Check CORS settings in backend
- Verify `VITE_API_BASE_URL` in frontend `.env`

**2. Chat not working**
- The app works in offline mode with limited functionality
- Check browser console for error messages
- Verify backend health at http://localhost:8000/health

## 📊 Performance Notes

### System Requirements
- **Minimum**: 8GB RAM, 2GB free disk space
- **Recommended**: 16GB RAM, GPU with CUDA support
- **Network**: Internet connection for initial model downloads

### Model Loading Times
- **DialoGPT**: ~30 seconds (loads first, most reliable)
- **BlenderBot**: ~1-2 minutes
- **Llama**: ~2-3 minutes (largest model)

### Memory Usage
- **DialoGPT**: ~1.5GB RAM
- **BlenderBot**: ~3GB RAM  
- **Llama**: ~6-8GB RAM

## 🎯 Usage Examples

### API Usage
```javascript
// Send a message to the AI mentor
const response = await fetch('http://localhost:8000/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    message: "How do I improve my logical thinking?",
    bot_type: "mentor",
    session_id: "optional-session-id"
  })
});

const data = await response.json();
console.log(data.response); // AI response
```

### Frontend Integration
The `ChatInterface` component handles all AI interactions automatically. Simply import and use:

```tsx
import ChatInterface from '@/components/chat/ChatInterface';

<ChatInterface initialBotType="mentor" />
```

## 🔄 Development Workflow

1. **Start Frontend**: `npm run dev` (runs on http://localhost:8080)
2. **Start Backend**: `python start.py` (runs on http://localhost:8000)
3. **Test Connection**: Visit http://localhost:8000/health
4. **View API Docs**: Visit http://localhost:8000/docs
5. **Test Chat**: Use the AI Mentor page in the frontend

## 📈 Future Enhancements

Potential improvements:
- Database integration for persistent chat history
- User authentication and personalized AI responses
- Model fine-tuning for domain-specific responses
- Integration with more specialized AI models
- Advanced analytics and learning progress tracking

## 🆘 Support

If you encounter issues:
1. Check the troubleshooting section above
2. Verify all dependencies are installed correctly
3. Check the console logs for error messages
4. Ensure both frontend and backend are running
5. Test the backend independently at http://localhost:8000/docs

The system is designed to work in offline mode if the backend is unavailable, providing a seamless user experience even when AI features are limited.
