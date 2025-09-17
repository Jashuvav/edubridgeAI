#!/usr/bin/env python3
"""
Test script to verify Gemini API integration
"""

import google.generativeai as genai
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Configure Gemini API
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if not GEMINI_API_KEY:
    raise ValueError("GEMINI_API_KEY environment variable is required")

genai.configure(api_key=GEMINI_API_KEY)

# Test different model names
models_to_test = [
    'gemini-1.5-flash',
    'gemini-1.5-pro', 
    'gemini-pro',
    'models/gemini-1.5-flash',
    'models/gemini-1.5-pro'
]

print("Testing Gemini API models...")
print("=" * 50)

for model_name in models_to_test:
    try:
        print(f"\nTesting model: {model_name}")
        model = genai.GenerativeModel(model_name)
        response = model.generate_content("Hello! Just say 'Working!' if you can respond.")
        print(f"✅ SUCCESS: {response.text}")
        break  # Use the first working model
    except Exception as e:
        print(f"❌ FAILED: {str(e)}")

print("\n" + "=" * 50)
print("Test completed!")