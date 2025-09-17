import requests

# Test Mock Interview Mode
print("Testing Mock Interview Mode...")
response = requests.post(
    "http://localhost:8001/chat", 
    json={"message": "[MOCK INTERVIEW MODE] Conduct a technical interview. Ask question 1 of 5. User's answer: I want to practice for a software engineer position. Provide feedback and next question."}, 
    timeout=10
)
print(f"Status: {response.status_code}")
print(f"Response: {response.json()}")
print("\n" + "="*50 + "\n")

# Test Analogy Mode  
print("Testing Real-World Analogies Mode...")
response = requests.post(
    "http://localhost:8001/chat", 
    json={"message": "[ANALOGY MODE] Explain the following using real-world analogies and everyday examples: What is recursion in programming?"}, 
    timeout=10
)
print(f"Status: {response.status_code}")
print(f"Response: {response.json()}")
print("\n" + "="*50 + "\n")

# Test Study Room Mode
print("Testing Collaborative Learning Rooms...")
response = requests.post(
    "http://localhost:8001/chat", 
    json={"message": "[STUDY ROOM MODE] You are guiding multiple learners. Respond in a collaborative learning style: How do we approach learning data structures together?"}, 
    timeout=10
)
print(f"Status: {response.status_code}")
print(f"Response: {response.json()}")
print("\n" + "="*50 + "\n")

# Test Basic Mode
print("Testing Basic Chat...")
response = requests.post(
    "http://localhost:8001/chat", 
    json={"message": "What is Python programming?"}, 
    timeout=10
)
print(f"Status: {response.status_code}")
print(f"Response: {response.json()}")