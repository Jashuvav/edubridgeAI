@echo off
REM Start backend server
echo Starting EduBridge AI Multi-Model Fusion Backend...
cd %~dp0
python -m venv venv
call venv\Scripts\activate.bat
pip install -r requirements.txt
python -m uvicorn main_fusion:app --reload --host 0.0.0.0 --port 8000
