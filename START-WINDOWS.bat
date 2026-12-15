@echo off
cd /d "%~dp0"
where py >nul 2>nul
if %errorlevel% equ 0 (
  py -3 START-LOCAL.py
) else (
  python START-LOCAL.py
)
pause
