#!/usr/bin/env python3
"""
EduBridge AI Backend Startup Script
"""

import os
import sys
import subprocess
import platform

def check_python_version():
    """Check if Python version is compatible"""
    if sys.version_info < (3, 8):
        print("Error: Python 3.8 or higher is required")
        sys.exit(1)
    print(f"✓ Python {sys.version.split()[0]} detected")

def check_virtual_environment():
    """Check if running in virtual environment"""
    if hasattr(sys, 'real_prefix') or (hasattr(sys, 'base_prefix') and sys.base_prefix != sys.prefix):
        print("✓ Virtual environment detected")
        return True
    else:
        print("⚠ Warning: Not running in virtual environment")
        return False

def install_requirements():
    """Install Python requirements"""
    print("Installing requirements...")
    try:
        subprocess.check_call([sys.executable, "-m", "pip", "install", "-r", "requirements.txt"])
        print("✓ Requirements installed successfully")
    except subprocess.CalledProcessError as e:
        print(f"Error installing requirements: {e}")
        sys.exit(1)

def check_env_file():
    """Check if .env file exists"""
    if not os.path.exists('.env'):
        print("Creating .env file from .env.example...")
        if os.path.exists('.env.example'):
            import shutil
            shutil.copy('.env.example', '.env')
            print("✓ .env file created")
        else:
            print("⚠ Warning: .env.example not found")
    else:
        print("✓ .env file exists")

def check_gpu_availability():
    """Check if GPU is available for PyTorch"""
    try:
        import torch
        if torch.cuda.is_available():
            gpu_count = torch.cuda.device_count()
            gpu_name = torch.cuda.get_device_name(0)
            print(f"✓ GPU available: {gpu_name} ({gpu_count} device(s))")
            return True
        else:
            print("⚠ No GPU detected, will use CPU")
            return False
    except ImportError:
        print("⚠ PyTorch not installed yet, GPU check skipped")
        return False

def start_server():
    """Start the FastAPI server"""
    print("\nStarting EduBridge AI Backend server...")
    try:
        import uvicorn
        uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
    except ImportError:
        print("Error: uvicorn not installed. Installing requirements first...")
        install_requirements()
        import uvicorn
        uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)

def main():
    """Main startup function"""
    print("🚀 EduBridge AI Backend Startup")
    print("=" * 40)
    
    # Check system requirements
    check_python_version()
    check_virtual_environment()
    check_env_file()
    
    # Install requirements
    install_requirements()
    
    # Check GPU
    check_gpu_availability()
    
    print("\n" + "=" * 40)
    print("✓ Setup complete! Starting server...")
    print("📍 API Documentation: http://localhost:8000/docs")
    print("💬 Chat Endpoint: http://localhost:8000/chat")
    print("🔧 Health Check: http://localhost:8000/health")
    print("=" * 40)
    
    # Start server
    start_server()

if __name__ == "__main__":
    main()
