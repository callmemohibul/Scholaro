"""
Pytest configuration and fixtures for Scholaro LMS Backend tests.
"""

import asyncio
import os
import pytest
from typing import AsyncGenerator, Generator
from unittest.mock import AsyncMock, MagicMock

import pytest_asyncio
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

# Import your FastAPI app and database models
# from app.main import app
# from app.database import Base, get_db
# from app.models import User, Course, etc.

# Test database URL
TEST_DATABASE_URL = "sqlite:///:memory:"

# Create test engine
test_engine = create_engine(
    TEST_DATABASE_URL,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)

# Create test session
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=test_engine)


@pytest.fixture(scope="session")
def event_loop() -> Generator[asyncio.AbstractEventLoop, None, None]:
    """Create an instance of the default event loop for the test session."""
    loop = asyncio.get_event_loop_policy().new_event_loop()
    yield loop
    loop.close()


@pytest.fixture(scope="session")
def db_engine():
    """Create a test database engine."""
    # Create all tables
    # Base.metadata.create_all(bind=test_engine)
    yield test_engine
    # Drop all tables
    # Base.metadata.drop_all(bind=test_engine)


@pytest.fixture
def db_session(db_engine):
    """Create a test database session."""
    connection = db_engine.connect()
    transaction = connection.begin()
    session = TestingSessionLocal(bind=connection)
    
    yield session
    
    session.close()
    transaction.rollback()
    connection.close()


@pytest.fixture
def client(db_session) -> Generator[TestClient, None, None]:
    """Create a test client with a test database session."""
    def override_get_db():
        try:
            yield db_session
        finally:
            pass
    
    # app.dependency_overrides[get_db] = override_get_db
    # with TestClient(app) as test_client:
    #     yield test_client
    # app.dependency_overrides.clear()
    
    # Temporary mock client for now
    mock_client = MagicMock()
    yield mock_client


@pytest.fixture
def mock_redis():
    """Mock Redis client for testing."""
    mock_redis = AsyncMock()
    mock_redis.get.return_value = None
    mock_redis.set.return_value = True
    mock_redis.delete.return_value = 1
    return mock_redis


@pytest.fixture
def mock_minio():
    """Mock MinIO client for testing."""
    mock_minio = MagicMock()
    mock_minio.put_object.return_value = True
    mock_minio.get_object.return_value = MagicMock()
    mock_minio.remove_object.return_value = True
    return mock_minio


@pytest.fixture
def mock_celery():
    """Mock Celery for testing."""
    mock_celery = MagicMock()
    mock_celery.send_task.return_value = MagicMock()
    return mock_celery


# Sample test data fixtures
@pytest.fixture
def sample_user_data():
    """Sample user data for testing."""
    return {
        "email": "test@example.com",
        "password": "testpassword123",
        "first_name": "Test",
        "last_name": "User",
        "role": "student"
    }


@pytest.fixture
def sample_course_data():
    """Sample course data for testing."""
    return {
        "title": "Test Course",
        "description": "A test course for testing purposes",
        "instructor_id": 1,
        "category": "programming",
        "difficulty": "beginner"
    }


# Async fixtures for async tests
@pytest_asyncio.fixture
async def async_client() -> AsyncGenerator[TestClient, None]:
    """Create an async test client."""
    # from app.main import app
    # async with TestClient(app) as test_client:
    #     yield test_client
    
    # Temporary mock client for now
    mock_client = AsyncMock()
    yield mock_client


# Environment setup
@pytest.fixture(autouse=True)
def setup_test_env():
    """Set up test environment variables."""
    os.environ["TESTING"] = "true"
    os.environ["DATABASE_URL"] = TEST_DATABASE_URL
    os.environ["SECRET_KEY"] = "test_secret_key"
    yield
    # Clean up
    if "TESTING" in os.environ:
        del os.environ["TESTING"]
    if "DATABASE_URL" in os.environ:
        del os.environ["DATABASE_URL"]
    if "SECRET_KEY" in os.environ:
        del os.environ["SECRET_KEY"]
