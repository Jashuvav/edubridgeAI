#!/usr/bin/env python3

import requests
import json

def test_chat_api():
    url = "http://localhost:8000/chat"
    
    test_cases = [
        {"message": "What should I learn next?", "bot_type": "mentor"},
        {"message": "How to code better?", "bot_type": "coach"},
        {"message": "Help me with programming", "bot_type": "assistant"},
        {"message": "I need motivation", "bot_type": "mentor"},
        {"message": "Hello", "bot_type": "mentor"}
    ]
    
    for i, test_case in enumerate(test_cases, 1):
        try:
            print(f"\n=== Test {i}: {test_case['message']} ===")
            response = requests.post(url, json=test_case)
            
            if response.status_code == 200:
                data = response.json()
                print(f"Response: {data['response'][:200]}...")
                print(f"Bot Type: {data['bot_type']}")
            else:
                print(f"Error: {response.status_code} - {response.text}")
                
        except requests.exceptions.ConnectionError:
            print("Backend not running! Please start the backend first.")
            return
        except Exception as e:
            print(f"Error: {e}")

if __name__ == "__main__":
    test_chat_api()
