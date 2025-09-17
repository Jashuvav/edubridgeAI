import requests
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

def test_ai_mentor():
    """Test the AI mentor API endpoints"""
    base_url = "http://localhost:8000"
    
    # Test health endpoint
    print("Testing health endpoint...")
    try:
        response = requests.get(f"{base_url}/health")
        if response.status_code == 200:
            print("✅ Health check successful!")
            print(f"Response: {response.json()}")
        else:
            print(f"❌ Health check failed: {response.status_code}")
            print(f"Response: {response.text}")
    except Exception as e:
        print(f"❌ Error connecting to health endpoint: {str(e)}")
    
    print("\n" + "-" * 50 + "\n")
    
    # Test chat endpoint
    print("Testing chat endpoint...")
    try:
        payload = {
            "message": "Explain Python loops with an example",
            "session_id": None,
            "history": []
        }
        
        response = requests.post(
            f"{base_url}/chat",
            json=payload
        )
        
        if response.status_code == 200:
            data = response.json()
            print("✅ Chat request successful!")
            print(f"\nQuestion: {payload['message']}")
            print(f"\nResponse: {data['response']}")
            
            print("\nModel Metadata:")
            if "model_metadata" in data and data["model_metadata"]:
                for key, value in data["model_metadata"].items():
                    print(f"  {key}: {value}")
            
            print("\nSuggestions:")
            if "suggestions" in data and data["suggestions"]:
                for suggestion in data["suggestions"]:
                    print(f"  • {suggestion}")
            
            print(f"\nSession ID: {data['session_id']}")
        else:
            print(f"❌ Chat request failed: {response.status_code}")
            print(f"Response: {response.text}")
    except Exception as e:
        print(f"❌ Error connecting to chat endpoint: {str(e)}")

if __name__ == "__main__":
    test_ai_mentor()
