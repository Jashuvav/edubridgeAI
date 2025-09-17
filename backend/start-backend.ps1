# Start backend server
Write-Host "Starting EduBridge AI Multi-Model Fusion Backend..."
$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $scriptPath

# Create virtual environment if it doesn't exist
if (-not (Test-Path ".\venv")) {
    Write-Host "Creating virtual environment..."
    python -m venv venv
}

# Activate virtual environment
Write-Host "Activating virtual environment..."
.\venv\Scripts\Activate.ps1

# Install dependencies
Write-Host "Installing dependencies..."
pip install -r requirements.txt

# Start the server
Write-Host "Starting FastAPI server..."
python -m uvicorn main_fusion:app --reload --host 0.0.0.0 --port 8000
