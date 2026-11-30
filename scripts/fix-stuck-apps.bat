@echo off
title Fix DeepAI Code and Switcher
cd /d "%~dp0"

echo ========================================================
echo   Fixing Stuck DeepAI Code ^& Switcher Background Tasks
echo ========================================================
echo.

echo [1/3] Terminating any ghost/zombie processes...
taskkill /F /T /IM "DeepAI Code.exe" 2>nul
taskkill /F /T /IM "DeepAI Switcher.exe" 2>nul
taskkill /F /T /IM "DeepAI Switcher Pro.exe" 2>nul

echo.
echo [2/3] Clearing stale lockfiles...
if exist "%APPDATA%\deepai-code-v2\lockfile" (
    del /f /q "%APPDATA%\deepai-code-v2\lockfile" 2>nul
    echo   Lockfile removed.
) else (
    echo   No lockfile found.
)

echo.
echo [3/3] Checking RTL Patch status...
call node ..\src\patcher.js status 2>nul

echo.
echo ========================================================
echo   [SUCCESS] Everything is cleaned up!
echo   You can now launch DeepAI Code or Switcher normally.
echo ========================================================
echo.
pause
