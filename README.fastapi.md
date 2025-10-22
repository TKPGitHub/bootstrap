# FastAPI Application with SQLAlchemy and PostgreSQL

A modular FastAPI application with async SQLAlchemy, asyncpg driver, and PostgreSQL database.

## Project Structure

```
app/
├── __init__.py
├── main.py                 # Application entry point
├── api/
│   ├── __init__.py
│   └── v1/
│       ├── __init__.py
│       ├── router.py       # API router aggregator
│       ├── users.py        # User endpoints
│       └── items.py        # Item endpoints
├── core/
│   ├── __init__.py
│   └── config.py           # Application configuration
├── db/
│   ├── __init__.py
│   ├── session.py          # Database session and engine
│   └── init_db.py          # Database initialization
├── models/
│   ├── __init__.py
│   ├── user.py             # User model
│   └── item.py             # Item model
├── schemas/
│   ├── __init__.py
│   ├── user.py             # User schemas (Pydantic)
│   └── item.py             # Item schemas (Pydantic)
└── services/
    ├── __init__.py
    ├── user_service.py     # User business logic
    └── item_service.py     # Item business logic
```

## Features

- **FastAPI**: Modern, fast web framework for building APIs
- **SQLAlchemy 2.0**: Async ORM with full typing support
- **asyncpg**: High-performance async PostgreSQL driver
- **Pydantic v2**: Data validation using Python type annotations
- **Alembic**: Database migrations
- **PostgreSQL**: Robust relational database
- **Docker Compose**: Easy database setup
- **Modular Architecture**: Clean separation of concerns

## Prerequisites

- Python 3.11+
- Docker and Docker Compose (for PostgreSQL)
- pip or poetry for package management

## Installation

1. **Clone the repository and navigate to the project directory**

2. **Create a virtual environment**

```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. **Install dependencies**

```bash
pip install -r requirements.txt
```

4. **Set up environment variables**

```bash
cp .env.example .env
# Edit .env with your configuration
```

5. **Start PostgreSQL using Docker Compose**

```bash
docker-compose up -d postgres
```

This will start:
- PostgreSQL on port 5432
- (Optional) pgAdmin on port 5050 (http://localhost:5050)
  - Email: admin@admin.com
  - Password: admin

6. **Create database tables**

The application will automatically create tables on startup, or you can use Alembic for migrations:

```bash
# Generate initial migration
alembic revision --autogenerate -m "Initial migration"

# Run migrations
alembic upgrade head
```

## Running the Application

### Development Mode

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Production Mode

```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 4
```

## API Documentation

Once the application is running, you can access:

- **Interactive API docs (Swagger UI)**: http://localhost:8000/docs
- **Alternative API docs (ReDoc)**: http://localhost:8000/redoc
- **OpenAPI schema**: http://localhost:8000/api/v1/openapi.json

## API Endpoints

### Users

- `GET /api/v1/users/` - List all users
- `POST /api/v1/users/` - Create a new user
- `GET /api/v1/users/{user_id}` - Get user by ID
- `PUT /api/v1/users/{user_id}` - Update user
- `DELETE /api/v1/users/{user_id}` - Delete user

### Items

- `GET /api/v1/items/` - List all items
- `POST /api/v1/items/` - Create a new item
- `GET /api/v1/items/{item_id}` - Get item by ID
- `PUT /api/v1/items/{item_id}` - Update item
- `DELETE /api/v1/items/{item_id}` - Delete item
- `GET /api/v1/items/owner/{owner_id}` - Get items by owner

### Health Check

- `GET /health` - Health check endpoint
- `GET /` - Root endpoint with API info

## Example Usage

### Create a User

```bash
curl -X POST "http://localhost:8000/api/v1/users/" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "username": "johndoe",
    "password": "secret123",
    "full_name": "John Doe"
  }'
```

### Get All Users

```bash
curl "http://localhost:8000/api/v1/users/"
```

### Create an Item

```bash
curl -X POST "http://localhost:8000/api/v1/items/?owner_id=1" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My First Item",
    "description": "This is a test item"
  }'
```

## Database Migrations

### Create a new migration

```bash
alembic revision --autogenerate -m "Description of changes"
```

### Apply migrations

```bash
alembic upgrade head
```

### Rollback migration

```bash
alembic downgrade -1
```

### Show migration history

```bash
alembic history
```

## Testing

```bash
pytest
```

## Configuration

Configuration is managed through environment variables. See `.env.example` for all available options:

- `APP_NAME`: Application name
- `APP_VERSION`: Application version
- `DEBUG`: Debug mode (True/False)
- `DATABASE_URL`: PostgreSQL connection string
- `DB_POOL_SIZE`: Database connection pool size
- `DB_MAX_OVERFLOW`: Maximum overflow for connection pool
- `API_V1_PREFIX`: API version prefix
- `BACKEND_CORS_ORIGINS`: Allowed CORS origins

## Development

### Adding a New Model

1. Create model in `app/models/`
2. Create schemas in `app/schemas/`
3. Create service in `app/services/`
4. Create endpoints in `app/api/v1/`
5. Register router in `app/api/v1/router.py`
6. Generate and run migrations

### Code Style

This project follows Python best practices:
- Type hints throughout
- Async/await for I/O operations
- Service layer for business logic
- Pydantic for data validation
- SQLAlchemy 2.0 style with Mapped types

## Production Considerations

1. **Security**:
   - Implement proper password hashing (bcrypt, argon2)
   - Add authentication (JWT, OAuth2)
   - Use HTTPS in production
   - Validate and sanitize all inputs

2. **Performance**:
   - Enable connection pooling
   - Add caching (Redis)
   - Use database indexes
   - Monitor query performance

3. **Monitoring**:
   - Add logging
   - Implement health checks
   - Use APM tools (Sentry, DataDog)

4. **Deployment**:
   - Use environment-specific configs
   - Set up CI/CD pipelines
   - Use container orchestration (Kubernetes, Docker Swarm)

## License

MIT

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## Support

For issues and questions, please open an issue in the repository.
