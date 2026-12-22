@echo off
cd /d "%~dp0"
node scripts\add-products.js
echo.
echo Done. Refresh http://localhost:3000 in your browser. You can close this window.
pause
