#!/usr/bin/env python3

import requests
import json

def test_specific_questions():
    url = "http://localhost:8000/chat"
    
    test_cases = [
        {"message": "What should I learn next?", "bot_type": "mentor", "expected": "learning path"},
        {"message": "How to code better?", "bot_type": "coach", "expected": "programming help"},
        {"message": "Help me with programming", "bot_type": "assistant", "expected": "programming guidance"},
        {"message": "I'm stuck", "bot_type": "mentor", "expected": "motivation"},
        {"message": "Hello", "bot_type": "mentor", "expected": "greeting"}
    ]
    
    print("🧪 Testing AI Chat Responses")
    print("=" * 50)
    
    for i, test_case in enumerate(test_cases, 1):
        try:
            print(f"\n{i}. Testing: '{test_case['message']}' (bot_type: {test_case['bot_type']})")
            print("-" * 40)
            
            response = requests.post(url, json=test_case)
            
            if response.status_code == 200:
                data = response.json()
                response_text = data['response']
                
                # Show first 200 characters
                preview = response_text[:200] + "..." if len(response_text) > 200 else response_text
                print(f"✅ Response: {preview}")
                
                # Check if it's the default response (indicating no match)
                if "Hello! I'm here to help with whatever you need" in response_text:
                    print("⚠️  WARNING: Getting default response - keywords might not be matching")
                elif "That's an interesting question!" in response_text:
                    print("⚠️  WARNING: Getting fallback response - specific keywords not found")
                else:
                    print("✅ SUCCESS: Got specific intelligent response!")
                    
            else:
                print(f"❌ Error: {response.status_code} - {response.text}")
                
        except requests.exceptions.ConnectionError:
            print("❌ Backend not running! Please start the backend first.")
            return
        except Exception as e:
            print(f"❌ Error: {e}")
    
    print("\n" + "=" * 50)
    print("🎯 Test completed!")

if __name__ == "__main__":
    test_specific_questions()
