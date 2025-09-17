import requests
import time

def test_backend_api():
    """Test the backend API to make sure it's working"""
    base_url = "http://localhost:8001"
    
    print("Testing Backend API...")
    print("=" * 50)
    
    # Test 1: Health check
    try:
        print("1. Testing health endpoint...")
        response = requests.get(f"{base_url}/health", timeout=5)
        print(f"   Status: {response.status_code}")
        print(f"   Response: {response.json()}")
        print("   ✅ Health check passed!")
    except Exception as e:
        print(f"   ❌ Health check failed: {e}")
        return False
    
    print()
    
    # Test 2: Basic chat
    try:
        print("2. Testing basic chat...")
        data = {"message": "Hello, how are you?"}
        response = requests.post(f"{base_url}/chat", json=data, timeout=5)
        print(f"   Status: {response.status_code}")
        result = response.json()
        print(f"   Response: {result['response'][:100]}...")
        print("   ✅ Basic chat passed!")
    except Exception as e:
        print(f"   ❌ Basic chat failed: {e}")
        return False
    
    print()
    
    # Test 3: Mock Interview Mode
    try:
        print("3. Testing Mock Interview Mode...")
        data = {"message": "[MOCK INTERVIEW MODE] Start interview"}
        response = requests.post(f"{base_url}/chat", json=data, timeout=5)
        print(f"   Status: {response.status_code}")
        result = response.json()
        print(f"   Response: {result['response'][:100]}...")
        print("   ✅ Mock Interview Mode passed!")
    except Exception as e:
        print(f"   ❌ Mock Interview Mode failed: {e}")
        return False
    
    print()
    
    # Test 4: Analogy Mode
    try:
        print("4. Testing Analogy Mode...")
        data = {"message": "[ANALOGY MODE] Explain recursion"}
        response = requests.post(f"{base_url}/chat", json=data, timeout=5)
        print(f"   Status: {response.status_code}")
        result = response.json()
        print(f"   Response: {result['response'][:100]}...")
        print("   ✅ Analogy Mode passed!")
    except Exception as e:
        print(f"   ❌ Analogy Mode failed: {e}")
        return False
    
    print()
    
    # Test 5: Study Room Mode
    try:
        print("5. Testing Study Room Mode...")
        data = {"message": "[STUDY ROOM MODE] Let's study together"}
        response = requests.post(f"{base_url}/chat", json=data, timeout=5)
        print(f"   Status: {response.status_code}")
        result = response.json()
        print(f"   Response: {result['response'][:100]}...")
        print("   ✅ Study Room Mode passed!")
    except Exception as e:
        print(f"   ❌ Study Room Mode failed: {e}")
        return False
    
    print()
    print("🎉 All tests passed! Chatbot is working correctly!")
    return True

if __name__ == "__main__":
    # Wait a moment for the server to be ready
    print("Waiting for server to be ready...")
    time.sleep(2)
    test_backend_api()