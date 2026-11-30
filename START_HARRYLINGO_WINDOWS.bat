@echo off
cd /d "%~dp0"
start "HarryLingo" http://localhost:8765
py -3 -m http.server 8765
if errorlevel 1 python -m http.server 8765
pause
