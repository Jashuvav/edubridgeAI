@echo off
REM Start both backend and frontend
echo Starting EduBridge AI Application...

REM Start backend in a new window
start cmd /k "cd %~dp0 && start-backend.bat"

REM Wait a moment for backend to initialize
timeout /t 5

REM Start frontend in a new window
start cmd /k "cd %~dp0 && start-frontend.bat"

echo Application started! Check the terminal windows for details.
