@echo off
setlocal
chcp 65001 >nul

set "SCRIPT=%~dp0LANCER_MAZZ_CODE.ps1"
if not exist "%SCRIPT%" (
  echo [MAZZ Code] Lanceur introuvable : "%SCRIPT%"
  pause
  exit /b 1
)

where pwsh >nul 2>&1
if %errorlevel%==0 (
  pwsh -NoProfile -ExecutionPolicy Bypass -File "%SCRIPT%" %*
) else (
  powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%SCRIPT%" %*
)

set "EXIT_CODE=%errorlevel%"
if not "%EXIT_CODE%"=="0" (
  echo.
  echo [MAZZ Code] Arret avec le code %EXIT_CODE%.
  pause
)
exit /b %EXIT_CODE%
