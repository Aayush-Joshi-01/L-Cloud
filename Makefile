.PHONY: help start stop restart build clean logs shell-backend shell-frontend install

help:
	@echo "L-Cloud Monorepo Commands"
	@echo "========================="
	@echo "make start          - Start all services"
	@echo "make stop           - Stop all services"
	@echo "make restart        - Restart all services"
	@echo "make build          - Build all containers"
	@echo "make clean          - Stop and remove all containers and volumes"
	@echo "make logs           - Show logs from all services"
	@echo "make shell-backend  - Open shell in backend container"
	@echo "make shell-frontend - Open shell in frontend container"
	@echo "make install        - Install dependencies locally"

start:
	docker-compose up -d

stop:
	docker-compose down

restart:
	docker-compose restart

build:
	docker-compose build

clean:
	docker-compose down -v
	docker system prune -f

logs:
	docker-compose logs -f

shell-backend:
	docker-compose exec backend /bin/sh

shell-frontend:
	docker-compose exec frontend /bin/sh

install:
	@echo "Installing backend dependencies..."
	cd backend && pip install -r requirements.txt
	@echo "Installing frontend dependencies..."
	cd frontend && npm install
