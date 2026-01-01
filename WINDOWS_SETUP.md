# Windows Quick Start Guide

## Prerequisites

1. Install Docker Desktop for Windows
2. Install Git (if not already installed)

## Setup

1. Open PowerShell or Command Prompt in the `D:\L-Cloud` directory

2. Run the setup script:
```cmd
start.bat
```

This will:
- Create `.env` from `.env.example`
- Start all Docker containers
- Set up the complete environment

## Accessing Services

Once started:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs
- **Alternative API Docs**: http://localhost:8000/redoc

## Common Commands

### Start services
```cmd
start.bat
```
or
```cmd
docker-compose up -d
```

### Stop services
```cmd
stop.bat
```
or
```cmd
docker-compose down
```

### View logs
```cmd
docker-compose logs -f
```

### View specific service logs
```cmd
docker-compose logs -f backend
docker-compose logs -f frontend
```

### Rebuild containers
```cmd
docker-compose build
docker-compose up -d
```

### Clean everything
```cmd
docker-compose down -v
```

## Development

### Backend shell access
```cmd
docker-compose exec backend /bin/sh
```

### Frontend shell access
```cmd
docker-compose exec frontend /bin/sh
```

### Install dependencies locally (optional)
```cmd
cd backend
pip install -r requirements.txt

cd ..\frontend
npm install
```

## Troubleshooting

### Port already in use
If ports 3000, 8000, 5432, or 6379 are in use:
1. Stop the conflicting service
2. Or modify ports in `docker-compose.yml`

### Docker not starting
1. Ensure Docker Desktop is running
2. Check Docker Desktop settings for WSL 2 integration (if using WSL)

### Cannot connect to backend from frontend
1. Check all containers are running: `docker-compose ps`
2. Check backend logs: `docker-compose logs backend`
3. Verify .env file exists and has correct values
