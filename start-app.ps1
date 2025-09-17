# Start both backend and frontend
Write-Host "Starting EduBridge AI Application..."
$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path

# Start backend in a new window
Start-Process powershell -ArgumentList "-NoExit", "-File", "$scriptPath\backend\start-backend.ps1"

# Wait a moment for backend to initialize
Write-Host "Waiting for backend to initialize..."
Start-Sleep -Seconds 5

# Start frontend in a new window
Start-Process powershell -ArgumentList "-NoExit", "-File", "$scriptPath\backend\start-frontend.ps1"

Write-Host "Application started! Check the PowerShell windows for details."
