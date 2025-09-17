import requests
import json
import time

# Wait for server to start
time.sleep(3)

try:
    # Test basic chat
    response = requests.post('http://localhost:8001/chat', json={'message': 'Hello!'})
    data = response.json()
    
    print("🔍 CHATBOT TEST RESULTS")
    print("=" * 40)
    print(f"Status Code: {response.status_code}")
    print(f"Has suggestions: {'suggestions' in data}")
    print(f"Response length: {len(data.get('response', ''))}")
    
    if 'suggestions' in data:
        print(f"Suggestions: {data['suggestions']}")
    else:
        print("❌ No suggestions found")
    
    print("\n📝 Full Response:")
    print(json.dumps(data, indent=2))
    
    # Test mock interview mode
    print("\n🎯 TESTING MOCK INTERVIEW MODE")
    print("-" * 40)
    interview_response = requests.post('http://localhost:8001/chat', 
                                     json={'message': '[MOCK INTERVIEW MODE] Start interview'})
    interview_data = interview_response.json()
    print(f"Status: {interview_response.status_code}")
    print(f"Has suggestions: {'suggestions' in interview_data}")
    if 'suggestions' in interview_data:
        print(f"Suggestions: {interview_data['suggestions']}")
    
except Exception as e:
    print(f"❌ Error testing chatbot: {e}")