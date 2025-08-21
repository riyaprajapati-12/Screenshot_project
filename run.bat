@echo off
echo ================================
echo   Starting Screenshot Bot...
echo ================================

REM Ensure dependencies installed
if not exist node_modules (
    echo Installing dependencies...
    call npm install
)

REM Ensure screenshots folder exists
if not exist screenshots (
    mkdir screenshots
)

REM Ensure counter.txt file exists
if not exist counter.txt (
    echo 1 > counter.txt
)

REM Run the script
node index.js

pause
