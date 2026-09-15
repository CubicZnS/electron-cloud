@echo off
rem ============================================================
rem  Crystal Lab - one-click launcher for Windows
rem
rem  ASCII only on purpose: cmd.exe reads .bat files in the active
rem  OEM code page, so non-ASCII text in a .bat breaks on some
rem  locales. Every user-facing (Chinese) message is printed by
rem  start_crystal_lab.py, which is UTF-8.
rem
rem  Usage - double-click this file, or from a terminal:
rem      start-crystal-lab.bat            deploy, start, open browser
rem      start-crystal-lab.bat status     report current state
rem      start-crystal-lab.bat stop       stop engine and preview
rem      start-crystal-lab.bat --no-open  start without a browser
rem ============================================================
setlocal
chcp 65001 >nul
set "PYTHONUTF8=1"
set "HELPER=%~dp0start_crystal_lab.py"

if not exist "%HELPER%" (
  echo [ERROR] start_crystal_lab.py was not found next to this file.
  echo         Re-download the repository 'tools' folder and try again.
  pause
  exit /b 1
)

call :detect
if not defined PY (
  where winget >nul 2>nul
  if errorlevel 1 (
    echo.
    echo [ERROR] Python 3.10-3.12 was not found, and winget is not available.
    echo         Install Python 3.12 from https://www.python.org/downloads/
    echo         ^(tick "Add python.exe to PATH" during setup^) and run this file again.
    pause
    exit /b 1
  )
  echo.
  echo Python 3.10-3.12 not found. Installing Python 3.12 with winget...
  winget install -e --id Python.Python.3.12 --accept-source-agreements --accept-package-agreements
  call :detect
)

if not defined PY (
  echo.
  echo [ERROR] Python is still not usable in this window. Close it, open a new
  echo         terminal and run this file again so PATH is refreshed.
  pause
  exit /b 1
)

%PY% "%HELPER%" %*
set "RC=%ERRORLEVEL%"
if not "%RC%"=="0" (
  echo.
  echo Launcher exited with code %RC%.
  pause
)
exit /b %RC%

:detect
set "PY="
for %%V in (3.12 3.11 3.10) do (
  if not defined PY (
    py -%%V -c "import sys" >nul 2>nul && set "PY=py -%%V"
  )
)
if not defined PY (
  python -c "import sys" >nul 2>nul && set "PY=python"
)
if not defined PY (
  python3 -c "import sys" >nul 2>nul && set "PY=python3"
)
exit /b 0
