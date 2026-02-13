@echo off
title Expense Management System Server
echo Starting the Expense Management System...
echo (You can close this window to stop the server)
echo.
cd /d "%~dp0"
call npm run dev
if errorlevel 1 (
    echo.
    echo Error occurred. Trying with cmd /c...
    cmd /c "npm run dev"
)
pause
