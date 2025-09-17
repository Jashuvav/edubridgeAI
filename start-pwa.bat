@echo off
echo Starting Logic to Career PWA...
echo.
echo Building the app...
call npm run build

echo.
echo Starting preview server...
echo The PWA will be available at: http://localhost:4173
echo.
echo Instructions for mobile testing:
echo 1. Make sure your mobile device is on the same WiFi network
echo 2. Find your computer's IP address
echo 3. Access http://[YOUR-IP]:4173 from your mobile browser
echo 4. You should see an "Install App" prompt on supported browsers
echo.
echo Press Ctrl+C to stop the server
echo.

call npm run preview