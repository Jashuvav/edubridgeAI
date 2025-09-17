# AI Mentor with Transformers

This update adds a more advanced AI Mentor using Hugging Face Transformers models for improved, more dynamic, and contextually-aware conversations.

## Key Improvements

1. **Language Model Integration:**
   - Uses actual language models instead of template responses
   - More dynamic and varied responses that adapt to the conversation
   - Learns from context to provide better answers

2. **Improved Session Management:**
   - Better tracking of conversation history
   - Topic-specific counters for varied responses
   - Enhanced repetition detection

3. **Dual Backend System:**
   - Original backend (template-based) for reliability
   - Transformers backend (model-based) for more dynamic responses
   - Seamless switching between backends in the UI

## How to Use

1. **Start the Backends:**
   - Original backend: Run `python simple_ai_mentor.py` in the backend folder
   - Transformers backend: Run `python fallback_transformers_ai_mentor.py` in the backend folder

2. **Use the Frontend:**
   - The updated frontend automatically detects both backends
   - You can switch between them using the toggle in the settings sidebar
   - The transformers backend runs on port 8001, original on port 8000

3. **Settings Options:**
   - Toggle between original backend and transformers backend
   - Reset conversation to start fresh
   - See connection status for both backends

## Technical Details

### Transformers Backend
- Uses Hugging Face models for language generation
- Gracefully falls back to templates if models can't be loaded
- Improved session management and response generation

### Frontend Updates
- New settings sidebar for backend control
- Visual indicators for active backend type
- Reset chat functionality
- Separate session management for each backend

## Troubleshooting

- If a backend fails to connect, check that it's running on the correct port
- The transformers backend requires additional Python packages (transformers, torch)
- If the transformers backend can't load models, it will still work with fallback templates

## Future Improvements

- Add more language models for different response styles
- Implement fine-tuning for better learning-focused responses
- Add model selection in the UI
