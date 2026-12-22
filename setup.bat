@echo off
cd /d "%~dp0"
echo Make sure MySQL is started in the XAMPP Control Panel.
where node >nul 2>nul || (echo Node.js 20.12 or newer is needed: https://nodejs.org & pause & exit /b 1)
node scripts/make-env.js || goto fail
call npm install || goto fail
call npx prisma migrate deploy || goto fail
call npm run db:seed || goto fail
echo.
echo Site: http://localhost:3000    Admin: http://localhost:3000/admin
echo Admin email and password are in the .env file.
call npm run dev
exit /b 0
:fail
echo.
echo Setup failed. Copy the red text above and send it to Claude.
pause
exit /b 1
