@echo off
REM BeyondChats Article System - Setup Script for Windows

echo.
echo 🚀 BeyondChats Article System - Setup Script (Windows)
echo =====================================================
echo.

REM Check PHP
echo Checking PHP...
php -v >nul 2>&1
if errorlevel 1 (
    echo ❌ PHP not found. Please install PHP 8.1+
    exit /b 1
)
for /f "tokens=*" %%A in ('php -v') do (
    echo ✓ PHP found: %%A
    goto php_done
)

:php_done
REM Check Node.js
echo Checking Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js not found. Please install Node.js 16+
    exit /b 1
)
for /f "tokens=*" %%A in ('node --version') do (
    echo ✓ Node.js found: %%A
    goto node_done
)

:node_done
REM Backend Setup
echo.
echo Setting up Backend...
cd backend
php seed.php
cd ..
echo ✓ Backend ready

REM Frontend Setup
echo.
echo Setting up Frontend...
cd frontend
call npm install --legacy-peer-deps
cd ..
echo ✓ Frontend dependencies installed

REM LLM Service Setup
echo.
echo Setting up LLM Service...
cd llm-service
call npm install
if not exist .env (
    copy .env.example .env
    echo ⚠️  Created .env file - configure your API keys
)
cd ..
echo ✓ LLM Service ready

echo.
echo ✓ Setup complete!
echo.
echo Next steps:
echo 1. Start Backend:    cd backend ^&^& php -S localhost:8000
echo 2. Start Frontend:   cd frontend ^&^& npm run dev
echo 3. Run Enhancement:  cd llm-service ^&^& node index.js
echo.
echo Frontend will be at: http://localhost:5173
echo API will be at:      http://localhost:8000/api
echo.
pause
