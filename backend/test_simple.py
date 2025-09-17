import requests
import json

def test_simple():
    try:
        # Test health endpoint first
        health_response = requests.get("http://localhost:8000/health")
        print(f"Health check: {health_response.status_code} - {health_response.json()}")
        
        # Test chat endpoint
        chat_response = requests.post(
            "http://localhost:8000/chat", 
            json={"message": "Hello"}
        )
        print(f"Chat response status: {chat_response.status_code}")
        print(f"Chat response: {chat_response.json()}")
        
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_simple()
