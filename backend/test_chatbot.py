import requests
import json

def test_chatbot():
    """Test the chatbot API endpoints"""
    base_url = "http://localhost:8001"
    
    # Test health endpoint
    try:
        health_response = requests.get(f"{base_url}/health")
        print(f"Health check: {health_response.status_code}")
        print(f"Health response: {health_response.json()}")
    except Exception as e:
        print(f"Health check failed: {e}")
    
    # Test chat endpoint
    try:
        chat_data = {
            "message": "Hello, how are you?"
        }
        chat_response = requests.post(f"{base_url}/chat", json=chat_data)
        print(f"\nChat test: {chat_response.status_code}")
        print(f"Chat response: {chat_response.json()}")
    except Exception as e:
        print(f"Chat test failed: {e}")
    
    # Test learning mode
    try:
        learning_data = {
            "message": "What should I learn next?",
            "mode": "learning"
        }
        learning_response = requests.post(f"{base_url}/chat", json=learning_data)
        print(f"\nLearning mode test: {learning_response.status_code}")
        print(f"Learning response: {learning_response.json()}")
    except Exception as e:
        print(f"Learning mode test failed: {e}")

if __name__ == "__main__":
    test_chatbot()