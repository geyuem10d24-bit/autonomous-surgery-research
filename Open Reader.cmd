@echo off
cd /d "%~dp0reader"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found. Install it from https://nodejs.org and run this file again.
  pause
  exit /b 1
)
if not exist node_modules\.package-lock.json (
  call npm.cmd ci --omit=dev --ignore-scripts --no-audit --no-fund
  if errorlevel 1 (
    pause
    exit /b 1
  )
)
node server.mjs --open
if errorlevel 1 pause
