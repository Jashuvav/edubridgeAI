#!/usr/bin/env python3
"""
Test script for EduBridge AI Backend
"""

import asyncio
import json
import sys
import os

# Add the backend directory to path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

async def test_chat_service():
    """Test the chat service functionality"""
    print("Testing Chat Service...")
    
    try:
        from ai_models import AIModelManager
        from chat_service import ChatService
        
        # Initialize services
        model_manager = AIModelManager()
        chat_service = ChatService(model_manager)
        
        # Test without loading AI models (fallback responses)
        print("\n1. Testing fallback responses...")
        
        test_messages = [
            ("Hello!", "assistant"),
            ("How can I improve my logical thinking?", "mentor"),
            ("I need help with my career", "coach"),
            ("What's the best way to learn programming?", "general")
        ]
        
        for message, bot_type in test_messages:
            print(f"\nUser ({bot_type}): {message}")
            response = await chat_service.process_message(message, bot_type)
            print(f"Bot: {response['response']}")
            print(f"Session ID: {response['session_id']}")
        
        print("\n✓ Chat service test completed successfully!")
        
    except Exception as e:
        print(f"✗ Chat service test failed: {e}")
        return False
    
    return True

async def test_model_manager():
    """Test the AI model manager"""
    print("\nTesting AI Model Manager...")
    
    try:
        from ai_models import AIModelManager
        
        model_manager = AIModelManager()
        
        # Test model status
        status = model_manager.get_models_status()
        print(f"Available models: {len(status)}")
        
        for model in status:
            print(f"- {model['model_name']}: {model['status']} ({model['type']})")
        
        # Test model selection
        for bot_type in ["mentor", "coach", "assistant", "general"]:
            best_model = model_manager.get_best_model_for_task(bot_type)
            print(f"Best model for {bot_type}: {best_model or 'None available'}")
        
        print("\n✓ Model manager test completed successfully!")
        
    except Exception as e:
        print(f"✗ Model manager test failed: {e}")
        return False
    
    return True

def test_api_imports():
    """Test that all required modules can be imported"""
    print("Testing API imports...")
    
    try:
        # Test basic imports
        import uvicorn
        print("✓ uvicorn imported")
        
        import fastapi
        print("✓ fastapi imported")
        
        # Test our modules
        from main import app
        print("✓ main app imported")
        
        from ai_models import AIModelManager
        print("✓ AIModelManager imported")
        
        from chat_service import ChatService
        print("✓ ChatService imported")
        
        print("\n✓ All imports successful!")
        return True
        
    except ImportError as e:
        print(f"✗ Import error: {e}")
        print("Please install requirements: pip install -r requirements.txt")
        return False
    
    except Exception as e:
        print(f"✗ Unexpected error: {e}")
        return False

async def main():
    """Run all tests"""
    print("🧪 EduBridge AI Backend Test Suite")
    print("=" * 50)
    
    tests = [
        ("API Imports", test_api_imports),
        ("Model Manager", test_model_manager),
        ("Chat Service", test_chat_service),
    ]
    
    results = []
    
    for test_name, test_func in tests:
        print(f"\n📋 Running {test_name} test...")
        try:
            if asyncio.iscoroutinefunction(test_func):
                result = await test_func()
            else:
                result = test_func()
            results.append((test_name, result))
        except Exception as e:
            print(f"✗ {test_name} test failed with exception: {e}")
            results.append((test_name, False))
    
    # Print summary
    print("\n" + "=" * 50)
    print("📊 Test Results Summary:")
    print("=" * 50)
    
    passed = 0
    for test_name, result in results:
        status = "✓ PASS" if result else "✗ FAIL"
        print(f"{test_name}: {status}")
        if result:
            passed += 1
    
    print(f"\nTests passed: {passed}/{len(results)}")
    
    if passed == len(results):
        print("🎉 All tests passed! Backend is ready.")
        return True
    else:
        print("⚠ Some tests failed. Please check the errors above.")
        return False

if __name__ == "__main__":
    success = asyncio.run(main())
    sys.exit(0 if success else 1)
