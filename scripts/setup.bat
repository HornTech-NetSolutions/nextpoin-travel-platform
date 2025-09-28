@echo off
echo 🚀 Setting up NextPoin Travel ^& Logistics Platform...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ first.
    pause
    exit /b 1
)

echo ✅ Node.js version: 
node --version

REM Install dependencies
echo 📦 Installing dependencies...
npm install

if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo ✅ Dependencies installed successfully!

REM Create .env.local file if it doesn't exist
if not exist .env.local (
    echo 📝 Creating .env.local file...
    (
        echo # NextPoin Travel Platform Environment Variables
        echo NEXT_PUBLIC_APP_NAME=NextPoin Travel ^& Logistics
        echo NEXT_PUBLIC_APP_VERSION=1.0.0
    ) > .env.local
    echo ✅ .env.local file created
)

echo.
echo 🎉 Setup completed successfully!
echo.
echo To start the development server, run:
echo   npm run dev
echo.
echo Then open http://localhost:3000 in your browser
echo.
echo 📚 For more information, check the README.md file
pause
