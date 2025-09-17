# Logic to Career PWA Startup Script

Write-Host "Starting Logic to Career PWA..." -ForegroundColor Green
Write-Host ""

Write-Host "Building the app..." -ForegroundColor Yellow
npm run build

Write-Host ""
Write-Host "Starting preview server..." -ForegroundColor Yellow
Write-Host "The PWA will be available at: http://localhost:4173" -ForegroundColor Cyan
Write-Host ""

Write-Host "Instructions for mobile testing:" -ForegroundColor Green
Write-Host "1. Make sure your mobile device is on the same WiFi network"
Write-Host "2. Find your computer's IP address using: ipconfig"
Write-Host "3. Access http://[YOUR-IP]:4173 from your mobile browser"
Write-Host "4. You should see an 'Install App' prompt on supported browsers"
Write-Host ""

Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Red
Write-Host ""

npm run preview