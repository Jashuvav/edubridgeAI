#!/usr/bin/env python3

def test_keyword_matching():
    message = "What should I learn next?"
    message_lower = message.lower()
    
    print(f"Testing message: '{message}'")
    print(f"Lowercase: '{message_lower}'")
    print()
    
    # Test all keyword groups
    keyword_groups = {
        "greeting": ["hello", "hi", "hey", "start", "begin"],
        "logic": ["logic", "logical", "thinking", "problem solving"],
        "programming": ["programming", "coding", "code", "algorithm", "function"],
        "career": ["career", "job", "work", "interview", "hire", "salary"],
        "learning": ["learn", "resource", "course", "tutorial", "book", "practice"],
        "project": ["project", "portfolio", "build", "create", "app"],
        "motivation": ["stuck", "difficult", "hard", "frustrated", "give up", "motivation"]
    }
    
    for group_name, keywords in keyword_groups.items():
        matched = any(word in message_lower for word in keywords)
        print(f"{group_name}: {matched} (keywords: {keywords})")
    
    print("\nSpecific word checks:")
    test_words = ["learn", "what", "should", "next"]
    for word in test_words:
        print(f"'{word}' in message: {word in message_lower}")

if __name__ == "__main__":
    test_keyword_matching()
