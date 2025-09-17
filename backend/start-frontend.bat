@echo off
REM Start frontend server
echo Starting EduBridge AI Frontend...
cd %~dp0..
npm install
npm run dev
