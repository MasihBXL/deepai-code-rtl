@echo off
title DeepAI Code RTL Restore Original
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

echo ========================================================
echo          DeepAI Code RTL Restore Original
echo ========================================================
echo.
node src\patcher.js restore
echo.
pause
