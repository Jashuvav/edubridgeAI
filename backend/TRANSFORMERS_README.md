# Transformers AI Mentor

This implementation of the AI Mentor uses Hugging Face Transformers for more dynamic and contextually-aware responses. It uses a small but powerful language model called Phi-2 that can run on most machines.

## Features

- Uses a real language model to generate responses instead of templates
- Maintains conversation history and context
- Detects and handles repeated questions with varied responses
- Falls back to template responses if the model fails to load
- Tracks topic-specific counters to provide diverse responses

## Setup Instructions

1. Make sure you have Python installed (3.8 or newer recommended)

2. Install the required dependencies:
   ```
   pip install transformers torch accelerate python-dotenv fastapi uvicorn
   ```

3. (Optional) Get a Hugging Face API token:
   - Visit https://huggingface.co/settings/tokens
   - Create a new token
   - Update the `.env` file with your token

4. Start the AI Mentor backend:
   - On Windows: Run `start_transformers_ai_mentor.bat`
   - On Mac/Linux: Run `bash start_transformers_ai_mentor.sh`

## Configuration

You can modify the following settings in the `.env` file:

- `HF_TOKEN`: Your Hugging Face API token (optional)
- `MODEL_NAME`: The model to use (default is `microsoft/phi-2`)
- `HOST` and `PORT`: Server configuration
- `ALLOWED_ORIGINS`: CORS settings for frontend connections

## Troubleshooting

If the model doesn't load (which can happen due to memory constraints or connection issues), the API will automatically fall back to template-based responses similar to the original AI Mentor.

## Model Information

The default model is Microsoft's Phi-2, which is:
- Small enough to run on most computers
- Powerful enough to generate helpful responses
- Fast enough for real-time chat

If you have a powerful computer with a GPU, you can change the model to a larger one by updating the `MODEL_NAME` in the `.env` file.

## API Endpoints

- `GET /`: Check if the server is running
- `GET /health`: Check model status and configuration
- `POST /chat`: Send a message and get a response
