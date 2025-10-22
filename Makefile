.PHONY: help install dev db-up db-down migrate migrate-create run test clean

help:
	@echo "FastAPI Project Commands:"
	@echo "  make install        - Install dependencies"
	@echo "  make dev            - Run development server"
	@echo "  make db-up          - Start PostgreSQL with Docker Compose"
	@echo "  make db-down        - Stop PostgreSQL"
	@echo "  make migrate        - Run database migrations"
	@echo "  make migrate-create - Create new migration"
	@echo "  make run            - Run production server"
	@echo "  make test           - Run tests"
	@echo "  make clean          - Clean Python cache files"

install:
	pip install -r requirements.txt

dev:
	uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

db-up:
	docker-compose up -d postgres

db-down:
	docker-compose down

migrate:
	alembic upgrade head

migrate-create:
	@read -p "Enter migration message: " msg; \
	alembic revision --autogenerate -m "$$msg"

run:
	uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 4

test:
	pytest

clean:
	find . -type d -name "__pycache__" -exec rm -rf {} +
	find . -type f -name "*.pyc" -delete
	find . -type f -name "*.pyo" -delete
	find . -type f -name "*.egg-info" -exec rm -rf {} +
	find . -type d -name ".pytest_cache" -exec rm -rf {} +
