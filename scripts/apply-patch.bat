@echo off
title DeepAI Code RTL Patch Installer
cd /d "%~dp0\.."

:: Check for administrative rights
net session >nul 2>&1
if %errorLevel% neq 0 (
    echo ========================================================
    echo   Requesting Administrator privileges for Program Files...
    echo ========================================================
    powershell -NoProfile -Command "Start-Process cmd -ArgumentList '/k \"\"%~f0\"\"' -Verb RunAs"
    exit /b
)

:: If elevated, ensure write permissions so future runs don't require UAC
icacls "C:\Program Files\DeepAI Code" /grant Users:(OI)(CI)F /T /Q >nul 2>&1

echo ========================================================
echo       DeepAI Code Persian and RTL Enhancer Installer
echo ========================================================
echo.
node src\patcher.js patch
echo.
pause
