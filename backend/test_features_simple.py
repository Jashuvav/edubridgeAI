import requests
import json
import time

def test_ai_mentor_features():
    """Test all AI Mentor features via HTTP requests"""
    base_url = "http://localhost:8001"
    
    print("🚀 AI Mentor Features Test Suite")
    print("=" * 50)
    
    results = {}
    
    # Test 1: Health Endpoint
    print("🔍 Testing Health Endpoint...")
    try:
        response = requests.get(f"{base_url}/health", timeout=5)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
        results["Health Endpoint"] = response.status_code == 200
        print("✅ Health endpoint working")
    except Exception as e:
        print(f"❌ Health endpoint failed: {e}")
        results["Health Endpoint"] = False
    
    # Test 2: Basic Chat
    print("\n💬 Testing Basic Chat...")
    try:
        response = requests.post(
            f"{base_url}/chat", 
            json={"message": "What is Python programming?"}, 
            timeout=10
        )
        print(f"Status Code: {response.status_code}")
        response_data = response.json()
        print(f"Response: {response_data}")
        results["Basic Chat"] = response.status_code == 200 and len(response_data.get("response", "")) > 0
        print("✅ Basic chat working")
    except Exception as e:
        print(f"❌ Basic chat failed: {e}")
        results["Basic Chat"] = False
    
    # Test 3: Mock Interview Mode
    print("\n📢 Testing Mock Interview Mode...")
    try:
        mock_message = "[MOCK INTERVIEW MODE] Conduct a technical interview. Ask question 1 of 5. User's answer: I want to practice for a software engineer position. Provide feedback and next question."
        response = requests.post(
            f"{base_url}/chat", 
            json={"message": mock_message}, 
            timeout=15
        )
        print(f"Status Code: {response.status_code}")
        response_data = response.json()
        print(f"Response: {response_data}")
        
        if response.status_code == 200:
            response_text = response_data.get("response", "")
            interview_keywords = ["question", "interview", "technical", "role", "experience", "tell me", "describe", "explain"]
            has_interview_style = any(keyword.lower() in response_text.lower() for keyword in interview_keywords)
            results["Mock Interview Mode"] = has_interview_style
            print(f"✅ Interview-style response detected: {has_interview_style}")
        else:
            results["Mock Interview Mode"] = False
    except Exception as e:
        print(f"❌ Mock interview test failed: {e}")
        results["Mock Interview Mode"] = False
    
    # Test 4: Real-World Analogies Mode
    print("\n🌍 Testing Real-World Analogies Mode...")
    try:
        analogy_message = "[ANALOGY MODE] Explain the following using real-world analogies and everyday examples: What is recursion in programming?"
        response = requests.post(
            f"{base_url}/chat", 
            json={"message": analogy_message}, 
            timeout=15
        )
        print(f"Status Code: {response.status_code}")
        response_data = response.json()
        print(f"Response: {response_data}")
        
        if response.status_code == 200:
            response_text = response_data.get("response", "")
            analogy_keywords = ["like", "similar to", "imagine", "think of", "analogy", "example", "real-world", "as if", "just like"]
            has_analogies = any(keyword.lower() in response_text.lower() for keyword in analogy_keywords)
            results["Real-World Analogies Mode"] = has_analogies
            print(f"✅ Analogy-style response detected: {has_analogies}")
        else:
            results["Real-World Analogies Mode"] = False
    except Exception as e:
        print(f"❌ Analogy mode test failed: {e}")
        results["Real-World Analogies Mode"] = False
    
    # Test 5: Collaborative Learning Rooms
    print("\n👥 Testing Collaborative Learning Rooms...")
    try:
        study_message = "[STUDY ROOM MODE] You are guiding multiple learners. Respond in a collaborative learning style: How do we approach learning data structures together?"
        response = requests.post(
            f"{base_url}/chat", 
            json={"message": study_message}, 
            timeout=15
        )
        print(f"Status Code: {response.status_code}")
        response_data = response.json()
        print(f"Response: {response_data}")
        
        if response.status_code == 200:
            response_text = response_data.get("response", "")
            collaborative_keywords = ["together", "we", "group", "team", "everyone", "let's", "our", "collaborate", "all of us"]
            has_collaborative_style = any(keyword.lower() in response_text.lower() for keyword in collaborative_keywords)
            results["Collaborative Learning Rooms"] = has_collaborative_style
            print(f"✅ Collaborative-style response detected: {has_collaborative_style}")
        else:
            results["Collaborative Learning Rooms"] = False
    except Exception as e:
        print(f"❌ Study room test failed: {e}")
        results["Collaborative Learning Rooms"] = False
    
    # Print Results Summary
    print("\n" + "=" * 50)
    print("📊 TEST RESULTS SUMMARY")
    print("=" * 50)
    
    for test_name, passed in results.items():
        status = "✅ PASS" if passed else "❌ FAIL"
        print(f"{test_name}: {status}")
    
    total_tests = len(results)
    passed_tests = sum(results.values())
    print(f"\nPassed: {passed_tests}/{total_tests} tests")
    
    if passed_tests == total_tests:
        print("🎉 All features are working correctly!")
        return True
    else:
        print("⚠️  Some features need attention.")
        return False

if __name__ == "__main__":
    success = test_ai_mentor_features()