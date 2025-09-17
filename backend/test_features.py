#!/usr/bin/env python3
"""
Test script to verify the new AI Mentor features functionality
"""
import asyncio
import json
from main import app
from fastapi.testclient import TestClient

client = TestClient(app)

def test_health_endpoint():
    """Test if the health endpoint is working"""
    print("🔍 Testing Health Endpoint...")
    response = client.get("/health")
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.json()}")
    return response.status_code == 200

def test_mock_interview_mode():
    """Test Mock Interview Mode functionality"""
    print("\n📢 Testing Mock Interview Mode...")
    mock_interview_message = "[MOCK INTERVIEW MODE] Conduct a technical interview. Ask question 1 of 5. User's answer: I want to practice for a software engineer position. Provide feedback and next question."
    
    response = client.post("/chat", json={"message": mock_interview_message})
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.json()}")
    
    if response.status_code == 200:
        response_text = response.json().get("response", "")
        # Check if response indicates interview-style behavior
        interview_keywords = ["question", "interview", "technical", "role", "experience", "tell me"]
        has_interview_style = any(keyword.lower() in response_text.lower() for keyword in interview_keywords)
        print(f"✅ Interview-style response detected: {has_interview_style}")
        return has_interview_style
    return False

def test_analogy_mode():
    """Test Real-World Analogies Mode functionality"""
    print("\n🌍 Testing Real-World Analogies Mode...")
    analogy_message = "[ANALOGY MODE] Explain the following using real-world analogies and everyday examples: What is recursion in programming?"
    
    response = client.post("/chat", json={"message": analogy_message})
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.json()}")
    
    if response.status_code == 200:
        response_text = response.json().get("response", "")
        # Check if response includes analogies
        analogy_keywords = ["like", "similar to", "imagine", "think of", "analogy", "example", "real-world"]
        has_analogies = any(keyword.lower() in response_text.lower() for keyword in analogy_keywords)
        print(f"✅ Analogy-style response detected: {has_analogies}")
        return has_analogies
    return False

def test_study_room_mode():
    """Test Collaborative Learning Rooms functionality"""
    print("\n👥 Testing Collaborative Learning Rooms...")
    study_room_message = "[STUDY ROOM MODE] You are guiding multiple learners. Respond in a collaborative learning style: How do we approach learning data structures together?"
    
    response = client.post("/chat", json={"message": study_room_message})
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.json()}")
    
    if response.status_code == 200:
        response_text = response.json().get("response", "")
        # Check if response includes collaborative language
        collaborative_keywords = ["together", "we", "group", "team", "everyone", "let's", "our", "collaborate"]
        has_collaborative_style = any(keyword.lower() in response_text.lower() for keyword in collaborative_keywords)
        print(f"✅ Collaborative-style response detected: {has_collaborative_style}")
        return has_collaborative_style
    return False

def test_basic_chat():
    """Test basic chat functionality"""
    print("\n💬 Testing Basic Chat...")
    basic_message = "What is Python programming?"
    
    response = client.post("/chat", json={"message": basic_message})
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.json()}")
    
    return response.status_code == 200 and len(response.json().get("response", "")) > 0

if __name__ == "__main__":
    print("🚀 AI Mentor Features Test Suite")
    print("=" * 50)
    
    results = {}
    
    # Test all features
    results["Health Endpoint"] = test_health_endpoint()
    results["Basic Chat"] = test_basic_chat()
    results["Mock Interview Mode"] = test_mock_interview_mode()
    results["Real-World Analogies Mode"] = test_analogy_mode()
    results["Collaborative Learning Rooms"] = test_study_room_mode()
    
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
    else:
        print("⚠️  Some features need attention.")