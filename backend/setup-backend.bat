@echo off
title EduBridge AI Backend Setup

echo 🚀 EduBridge AI Backend Setup
echo ================================

REM Check if we're in the backend directory
if not exist "requirements.txt" (
    echo ❌ Error: Please run this script from the backend directory
    pause
    exit /b 1
)

REM Check Python installation
echo 🐍 Checking Python installation...
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Error: Python not found. Please install Python 3.8+ first.
    echo Download from: https://www.python.org/downloads/
    pause
    exit /b 1
)

echo ✅ Python found

REM Create virtual environment if it doesn't exist
if not exist "venv" (
    echo 📦 Creating virtual environment...
    python -m venv venv
    if errorlevel 1 (
        echo ❌ Error: Failed to create virtual environment
        pause
        exit /b 1
    )
    echo ✅ Virtual environment created
)

REM Activate virtual environment
echo 🔧 Activating virtual environment...
call venv\Scripts\activate.bat

REM Upgrade pip
echo 📦 Upgrading pip...
python -m pip install --upgrade pip

REM Install requirements
echo 📚 Installing Python dependencies...
echo This may take several minutes for ML libraries...
pip install -r requirements.txt

if errorlevel 1 (
    echo ❌ Error: Failed to install dependencies
    echo 💡 Try installing dependencies manually:
    echo pip install fastapi uvicorn transformers torch
    pause
    exit /b 1
)

REM Copy environment file if it doesn't exist
if not exist ".env" (
    echo ⚙️ Creating environment configuration...
    copy ".env.example" ".env"
    echo ✅ .env file created
)

REM Run tests
echo 🧪 Running backend tests...
python test_backend.py

echo.
echo ✅ Setup complete!
echo 🎯 To start the backend server:
echo    python start.py
echo.
echo 📚 Or run manually:
echo    python main.py
echo    uvicorn main:app --host 0.0.0.0 --port 8000 --reload
echo.
echo 🌐 API will be available at:
echo    http://localhost:8000
echo    http://localhost:8000/docs (API Documentation)
echo.

REM Ask if user wants to start the server
set /p startServer="Start the backend server now? (y/N): "
if /i "%startServer%"=="y" (
    echo 🚀 Starting backend server...
    python start.py
) else (
    echo.
    echo To start the server later, run: python start.py
    pause
)
