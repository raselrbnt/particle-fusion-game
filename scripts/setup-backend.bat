@echo off
echo ========================================
echo   Particle Fusion - Backend Setup
echo ========================================
echo.

:: Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js not found!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js found: 
node --version
echo.

:: Navigate to backend folder
cd /d "%~dp0backend"

:: Check if package.json exists
if not exist "package.json" (
    echo [ERROR] package.json not found!
    echo Are you in the correct directory?
    pause
    exit /b 1
)

:: Install dependencies
echo [STEP 1/3] Installing dependencies...
echo.
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] npm install failed!
    pause
    exit /b 1
)
echo.
echo [OK] Dependencies installed
echo.

:: Setup .env file
echo [STEP 2/3] Setting up environment...
echo.
if not exist ".env" (
    echo Creating .env file from template...
    copy ".env.example" ".env" >nul
    echo [OK] .env file created
) else (
    echo [OK] .env file already exists
)
echo.

:: Final instructions
echo [STEP 3/3] Final Setup
echo.
echo ========================================
echo   IMPORTANT: Setup Database
echo ========================================
echo.
echo Please complete these steps manually:
echo.
echo 1. Start Laragon (Start All button)
echo    - Make sure MySQL service is running
echo.
echo 2. Open phpMyAdmin:
echo    - Click "Database" button in Laragon
echo    - Or open: http://localhost/phpmyadmin
echo.
echo 3. Create database:
echo    - Click "SQL" tab
echo    - Copy-paste contents of: backend\database\schema.sql
echo    - Click "Go" button
echo.
echo 4. Verify:
echo    - Database "particle_fusion" should appear
echo    - 3 tables should be created
echo.
echo ========================================
echo.

:: Ask if user wants to start server now
set /p START="Database setup complete? Start backend server? (y/n): "
if /i "%START%"=="y" (
    echo.
    echo Starting backend server...
    echo.
    echo Server will run on http://localhost:3000
    echo Press Ctrl+C to stop
    echo.
    npm start
) else (
    echo.
    echo To start the server later, run:
    echo   cd backend
    echo   npm start
    echo.
    pause
)
