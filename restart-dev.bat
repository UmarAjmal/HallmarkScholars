@echo off
cd /d "%~dp0"
echo Stopping anything on port 3000...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":3000" ^| findstr "LISTENING"') do taskkill /F /PID %%a >nul 2>&1
if not exist "node_modules\" (
  echo Installing dependencies first run...
  call npm install
)
echo Starting dev server at http://localhost:3000
call npm run dev
pause