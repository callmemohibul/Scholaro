.PHONY: help dev build test lint format clean install-deps docker-build docker-run

help: ## Show this help message
	@echo 'Usage: make [target]'
	@echo ''
	@echo 'Targets:'
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  %-15s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

dev: ## Start development environment
	docker-compose -f docker-compose.dev.yml up --build

dev-background: ## Start development environment in background
	docker-compose -f docker-compose.dev.yml up -d --build

build: ## Build all services
	docker-compose -f docker-compose.prod.yml build

test: ## Run all tests
	@echo "Running backend tests..."
	cd backend && python -m pytest
	@echo "Running frontend tests..."
	cd frontend/admin-panel && npm test
	cd frontend/student-panel && npm test

test-backend: ## Run backend tests only
	cd backend && python -m pytest

test-frontend: ## Run frontend tests only
	cd frontend/admin-panel && npm test
	cd frontend/student-panel && npm test

lint: ## Run linting on all code
	@echo "Linting backend..."
	cd backend && python -m flake8 . && python -m black --check . && python -m isort --check-only .
	@echo "Linting frontend..."
	cd frontend/admin-panel && npm run lint
	cd frontend/student-panel && npm run lint

format: ## Format all code
	@echo "Formatting backend..."
	cd backend && python -m black . && python -m isort .
	@echo "Formatting frontend..."
	cd frontend/admin-panel && npm run format
	cd frontend/student-panel && npm run format

install-deps: ## Install all dependencies
	@echo "Installing backend dependencies..."
	cd backend && pip install -r requirements.txt
	@echo "Installing frontend dependencies..."
	cd frontend/admin-panel && npm install
	cd frontend/student-panel && npm install

clean: ## Clean up generated files and containers
	docker-compose -f docker-compose.dev.yml down -v
	docker-compose -f docker-compose.prod.yml down -v
	docker system prune -f
	find . -type d -name "__pycache__" -exec rm -rf {} +
	find . -type d -name "node_modules" -exec rm -rf {} +
	find . -type f -name "*.pyc" -delete

docker-build: ## Build production Docker images
	docker-compose -f docker-compose.prod.yml build

docker-run: ## Run production Docker containers
	docker-compose -f docker-compose.prod.yml up -d

migrate: ## Run database migrations
	cd backend && python -m alembic upgrade head

seed: ## Seed database with sample data
	cd backend && python scripts/seed_data.py

logs: ## View application logs
	docker-compose -f docker-compose.dev.yml logs -f

stop: ## Stop all services
	docker-compose -f docker-compose.dev.yml down
	docker-compose -f docker-compose.prod.yml down
