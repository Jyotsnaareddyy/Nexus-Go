@echo off
echo Starting Nexus Go Local Environment...

echo 1. Starting Docker Containers...
docker compose up -d
if %errorlevel% neq 0 (
    echo [ERROR] Docker failed to start. Is Docker Desktop running?
    pause
    exit /b %errorlevel%
)

echo 2. Starting FastAPI Backend (Port 8000)...
start "Nexus Go Backend" cmd /k "cd backend && (call venv\Scripts\activate.bat 2>nul || echo Virtual env not found, using global python) && uvicorn main:app --reload"

echo 3. Starting Celery Worker...
start "Nexus Go Celery Worker" cmd /k "cd backend && (call venv\Scripts\activate.bat 2>nul || echo Virtual env not found, using global python) && celery -A core.celery_app worker --loglevel=info -P solo"

echo 4. Starting Next.js Frontend (Port 3000)...
start "Nexus Go Frontend" cmd /k "cd frontend && npm run dev"

echo All services started! Opening Dashboard...
timeout /t 5
start http://localhost:3000
