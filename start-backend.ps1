# Start Backend Server
Write-Host "Starting Backend Server..." -ForegroundColor Green
Set-Location server
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm run dev"
Set-Location ..

