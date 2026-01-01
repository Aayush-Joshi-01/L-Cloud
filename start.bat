@echo off
echo L-Cloud Setup
echo =============
echo.

if not exist .env (
    echo Creating .env file...
    copy .env.example .env
    echo .env file created. Please update with your settings.
    echo.
)

echo Starting Docker containers...
docker-compose up -d

echo.
echo Setup complete!
echo.
echo Services:
echo - Frontend: http://localhost:3000
echo - Backend API: http://localhost:8000
echo - API Docs: http://localhost:8000/docs
echo.
echo Commands:
echo - View logs: docker-compose logs -f
echo - Stop: docker-compose down
echo - Restart: docker-compose restart
