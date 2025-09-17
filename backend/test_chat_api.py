import requests
import json

def test_chat_api():
    url = "http://localhost:8000/chat"
    data = {"message": "What is Python programming?"}
    
    try:
        response = requests.post(url, json=data)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_chat_api()
