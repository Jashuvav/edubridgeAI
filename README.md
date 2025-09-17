# EduBridge AI Multi-Model Fusion System

## Overview

EduBridge AI is an educational platform that uses a multi-model fusion approach to provide intelligent responses to learning-related queries. The system combines the strengths of different AI models to provide comprehensive, conversational, and practical responses.

## Features

- **Multi-Model Fusion**: Combines responses from simulated Llama, BlenderBot, and DialoGPT models
- **Specialized Responses**: Different models excel at different topics (programming, career advice, learning strategies)
- **Real-time Processing**: Displays processing times and model contributions
- **Session Management**: Maintains conversation history for context
- **Suggestion System**: Provides contextual suggestions based on conversation
- **Fallback Mode**: Works even when backend is unavailable

## Project Structure

```
logic-to-career/
├── backend/                # Python backend with FastAPI
│   ├── fusion_model.py     # Simulated multi-model implementation
│   ├── main_fusion.py      # FastAPI endpoints and session management
│   └── requirements.txt    # Python dependencies
├── src/                    # React/TypeScript frontend
│   ├── components/         # UI components
│   └── pages/              # Application pages including AIMentor.tsx
```

## Getting Started

### Prerequisites

- Node.js (v14+)
- Python (v3.8+)
- npm or yarn

### Installation & Running

#### Easy Start (Both Backend and Frontend)

**Windows:**
- Run `start-app.bat` in the root directory

**PowerShell:**
- Run `.\start-app.ps1` in the root directory

#### Manual Start

**Backend:**
1. Navigate to the backend directory
2. Run `start-backend.bat` (Windows) or `.\start-backend.ps1` (PowerShell)

**Frontend:**
1. Navigate to the root directory
2. Run `start-frontend.bat` (Windows) or `.\start-frontend.ps1` (PowerShell)

## How It Works

1. When a user sends a message, it's sent to the backend API
2. The backend processes the message through simulated models:
   - Llama (for programming and detailed explanations)
   - BlenderBot (for conversational and career guidance)
   - DialoGPT (for concise, practical advice)
3. The FusionBrain combines these responses based on topic relevance
4. The frontend displays the response with model contribution metadata

## Development

### Backend (FastAPI)

- `/chat` endpoint processes messages and returns AI responses
- `fusion_model.py` contains the simulated models and fusion mechanism
- Sessions are stored in memory for demo purposes

### Frontend (React/TypeScript)

- `AIMentor.tsx` contains the main UI and interaction logic
- Uses Tailwind CSS for styling
- Displays model contributions and processing times

## License

MIT License

---

## Project Origin

**Lovable Project URL**: https://lovable.dev/projects/809f21db-0e82-4641-bd87-c52ed8b2ab4a

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/809f21db-0e82-4641-bd87-c52ed8b2ab4a) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/tips-tricks/custom-domain#step-by-step-guide)
