@echo off
REM Use npm.cmd to avoid PowerShell execution-policy blocks on npm.ps1
cd /d "%~dp0"
call npm.cmd install %*
