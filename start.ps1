# Pharmaceutical Wholesaler Management System - Startup Script
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Starting Pharma Management System" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if .env exists in server
if (-not (Test-Path "server\.env")) {
    Write-Host "Creating .env file from template..." -ForegroundColor Yellow
    Copy-Item "server\env.example" "server\.env"
    Write-Host "✓ .env file created. Please update database credentials if needed." -ForegroundColor Green
}

# Start Backend Server
Write-Host ""
Write-Host "Starting Backend Server (Port 4000)..." -ForegroundColor Green
Set-Location server
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Write-Host 'Backend Server - Port 4000' -ForegroundColor Green; npm run dev"
Set-Location ..

# Wait a bit for backend to start
Start-Sleep -Seconds 3

# Start Frontend Server
Write-Host "Starting Frontend Server (Port 5173)..." -ForegroundColor Green
Set-Location client
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Write-Host 'Frontend Server - Port 5173' -ForegroundColor Green; npm run dev"
Set-Location ..

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Servers are starting..." -ForegroundColor Cyan
Write-Host "Backend:  http://localhost:4000" -ForegroundColor Yellow
Write-Host "Frontend: http://localhost:5173" -ForegroundColor Yellow
Write-Host ""
Write-Host "Make sure MySQL is running!" -ForegroundColor Red
Write-Host "Default credentials:" -ForegroundColor White
Write-Host "  Admin:  admin@pharma.local / Admin@1234" -ForegroundColor Gray
Write-Host "  Manager: manager@pharma.local / Manager@1234" -ForegroundColor Gray
Write-Host "  Sales:   sales@pharma.local / Sales@1234" -ForegroundColor Gray
Write-Host "========================================" -ForegroundColor Cyan

