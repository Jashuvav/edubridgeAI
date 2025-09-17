#!/bin/bash
echo "Starting Transformers AI Mentor API"
echo "------------------------------"
echo "This script will start the AI Mentor with Hugging Face Transformers model"
echo "If the model download fails, the API will fall back to template responses"
echo "------------------------------"

python transformers_ai_mentor.py
