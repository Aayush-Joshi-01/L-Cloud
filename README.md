# L-Cloud Monorepo

A full-stack cloud application with microservices architecture.

## Quick Start

1. Copy environment variables:
```bash
cp .env.example .env
```

2. Start all services:
```bash
docker-compose up -d
```

Or using Make:
```bash
make start
```

## Services

- **Frontend**: Next.js + TypeScript (http://localhost:3000)
- **Backend**: FastAPI + Python (http://localhost:8000)
- **Data Processor**: Python service for background tasks
- **PostgreSQL**: Database (localhost:5432)
- **Redis**: Cache and message queue (localhost:6379)

## Development

### View logs
```bash
make logs
```

### Access backend shell
```bash
make shell-backend
```

### Access frontend shell
```bash
make shell-frontend
```

### Stop services
```bash
make stop
```

### Clean everything
```bash
make clean
```

## Project Structure

```
L-Cloud/
├── frontend/           # Next.js frontend
├── backend/           # FastAPI backend
├── services/          # Microservices
│   └── data-processor/
├── docker-compose.yml
├── Makefile
└── .env
```

## API Documentation

Once running, visit:
- Backend API docs: http://localhost:8000/docs
- Backend Redoc: http://localhost:8000/redoc
