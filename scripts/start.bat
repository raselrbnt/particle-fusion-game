@echo off
title Particle Fusion - Full Stack Server
color 0A

echo.
echo ========================================
echo   Starting Particle Fusion Game
echo   Full Stack Mode (Backend + Frontend)
echo ========================================
echo.

:: Check Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js not found! Install from nodejs.org
    pause
    exit /b 1
)

:: Check Python
where python >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [WARNING] Python not found!
    echo Install Python or use another web server
    pause
    exit /b 1
)

echo [OK] Prerequisites found
echo.

:: Start backend in new window
echo Starting Backend Server (port 3000)...
start "Particle Fusion - Backend" cmd /k "cd /d %~dp0backend && npm start"
timeout /t 2 /nobreak >nul

:: Start frontend in new window  
echo Starting Frontend Server (port 8000)...
start "Particle Fusion - Frontend" cmd /k "cd /d %~dp0 && python -m http.server 8000"
timeout /t 2 /nobreak >nul

echo.
echo ========================================
echo   Servers Started!
echo ========================================
echo.
echo Backend:  http://localhost:3000
echo Frontend: http://localhost:8000
echo.
echo [IMPORTANT] Do NOT close the server windows!
echo.
echo Opening game in browser...
timeout /t 3 /nobreak >nul

:: Open browser
start http://localhost:8000

echo.
echo ========================================
echo   Game Running
echo ========================================
echo.
echo To stop servers:
echo   - Close this window
echo   - Or press Ctrl+C in each server window
echo.
echo Press any key to exit this window...
echo (Servers will keep running)
pause >nul
