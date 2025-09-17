import requests

def test_specific_questions():
    questions = [
        "What is Python?",
        "How do I start learning programming?",
        "Can you help me with a project idea?",
        "I'm having trouble with debugging",
        "What career options are there in programming?"
    ]
    
    for question in questions:
        try:
            response = requests.post(
                "http://localhost:8000/chat", 
                json={"message": question}
            )
            print(f"\n{'='*50}")
            print(f"Question: {question}")
            print(f"Status: {response.status_code}")
            print(f"Response: {response.json()['reply'][:200]}...")
            
        except Exception as e:
            print(f"Error with question '{question}': {e}")

if __name__ == "__main__":
    test_specific_questions()
