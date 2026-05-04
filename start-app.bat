@echo off
echo Starting QuickBill Management System...
echo.

echo Starting Backend (Spring Boot) on port 9090...
cd springapp
start "QuickBill Backend" cmd /k "mvn spring-boot:run"

echo Waiting for backend to start...
timeout /t 10 /nobreak > nul

echo Starting Frontend (React) on port 8081...
cd ..\reactapp
start "QuickBill Frontend" cmd /k "npm start"

echo.
echo Both services are starting...
echo Backend: http://localhost:9090
echo Frontend: http://localhost:8081
echo H2 Database Console: http://localhost:9090/h2-console
echo.
echo Press any key to exit...
pause > nul