@echo off
cd /d "%~dp0reader"
if not exist node_modules\.package-lock.json (
  call npm.cmd ci --omit=dev --ignore-scripts --no-audit --no-fund
  if errorlevel 1 (
    pause
    exit /b 1
  )
)
node server.mjs --open
if errorlevel 1 pause
