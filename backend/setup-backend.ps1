# EduBridge AI Backend Setup Script for Windows
# This script sets up and runs the AI backend with Python dependencies

Write-Host "🚀 EduBridge AI Backend Setup" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Green

# Check if we're in the right directory
if (-not (Test-Path "requirements.txt")) {
    Write-Host "❌ Error: Please run this script from the backend directory" -ForegroundColor Red
    exit 1
}

# Check Python installation
Write-Host "🐍 Checking Python installation..." -ForegroundColor Yellow
try {
    $pythonVersion = python --version 2>&1
    Write-Host "✅ $pythonVersion found" -ForegroundColor Green
} catch {
    Write-Host "❌ Error: Python not found. Please install Python 3.8+ first." -ForegroundColor Red
    Write-Host "Download from: https://www.python.org/downloads/" -ForegroundColor Cyan
    exit 1
}

# Check if virtual environment exists
if (-not (Test-Path "venv")) {
    Write-Host "📦 Creating virtual environment..." -ForegroundColor Yellow
    python -m venv venv
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Error: Failed to create virtual environment" -ForegroundColor Red
        exit 1
    }
    Write-Host "✅ Virtual environment created" -ForegroundColor Green
}

# Activate virtual environment
Write-Host "🔧 Activating virtual environment..." -ForegroundColor Yellow
& ".\venv\Scripts\Activate.ps1"

# Upgrade pip
Write-Host "📦 Upgrading pip..." -ForegroundColor Yellow
python -m pip install --upgrade pip

# Install requirements
Write-Host "📚 Installing Python dependencies..." -ForegroundColor Yellow
Write-Host "This may take several minutes for ML libraries..." -ForegroundColor Cyan
pip install -r requirements.txt

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Error: Failed to install dependencies" -ForegroundColor Red
    Write-Host "💡 Try installing dependencies manually:" -ForegroundColor Yellow
    Write-Host "pip install fastapi uvicorn transformers torch" -ForegroundColor White
    exit 1
}

# Copy environment file if it doesn't exist
if (-not (Test-Path ".env")) {
    Write-Host "⚙️ Creating environment configuration..." -ForegroundColor Yellow
    Copy-Item ".env.example" ".env"
    Write-Host "✅ .env file created" -ForegroundColor Green
}

# Run tests
Write-Host "🧪 Running backend tests..." -ForegroundColor Yellow
python test_backend.py

Write-Host ""
Write-Host "✅ Setup complete!" -ForegroundColor Green
Write-Host "🎯 To start the backend server:" -ForegroundColor Cyan
Write-Host "   python start.py" -ForegroundColor White
Write-Host ""
Write-Host "📚 Or run manually:" -ForegroundColor Cyan
Write-Host "   python main.py" -ForegroundColor White
Write-Host "   uvicorn main:app --host 0.0.0.0 --port 8000 --reload" -ForegroundColor White
Write-Host ""
Write-Host "🌐 API will be available at:" -ForegroundColor Cyan
Write-Host "   http://localhost:8000" -ForegroundColor White
Write-Host "   http://localhost:8000/docs (API Documentation)" -ForegroundColor White
Write-Host ""

# Ask if user wants to start the server
$startServer = Read-Host "Start the backend server now? (y/N)"
if ($startServer -eq "y" -or $startServer -eq "Y") {
    Write-Host "🚀 Starting backend server..." -ForegroundColor Green
    python start.py
}
