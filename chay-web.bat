@echo off
title Fox Shop - giu cua so nay mo khi dung web
cd /d "%~dp0web"
netstat -ano | findstr LISTENING | findstr ":3000 " >nul && (
  start "" http://localhost:3000
  exit /b
)
start "" /min cmd /c "ping -n 7 127.0.0.1 >nul & start http://localhost:3000"
call npm.cmd run dev
pause
