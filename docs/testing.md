# Testing Guide for Scholaro LMS

This guide covers the testing strategy, tools, and best practices for the Scholaro LMS project.

## 🧪 Testing Strategy

Scholaro LMS follows a comprehensive testing strategy that includes:

- **Unit Tests**: Testing individual components and functions
- **Integration Tests**: Testing component interactions
- **API Tests**: Testing backend endpoints
- **Frontend Tests**: Testing React components and user interactions
- **End-to-End Tests**: Testing complete user workflows
- **Performance Tests**: Testing system performance under load
- **Security Tests**: Testing for vulnerabilities and security issues

## 🛠️ Testing Tools

### Backend Testing
- **Pytest**: Main testing framework for Python
- **Pytest-asyncio**: Async testing support
- **Pytest-cov**: Code coverage reporting
- **Factory-boy**: Test data generation
- **HTTPX**: HTTP client for testing FastAPI

### Frontend Testing
- **Vitest**: Unit testing framework (Vite-native)
- **React Testing Library**: Component testing utilities
- **Jest**: Alternative testing framework
- **Playwright**: End-to-end testing
- **MSW**: Mock Service Worker for API mocking

### End-to-End Testing
- **Playwright**: Cross-browser E2E testing
- **Cypress**: Alternative E2E testing framework

### Performance Testing
- **Locust**: Load testing framework
- **Artillery**: Performance testing toolkit

## 📁 Test Structure

```
tests/
├── backend/                   # Backend tests
│   ├── unit/                 # Unit tests
│   ├── integration/          # Integration tests
│   └── api/                  # API endpoint tests
├── frontend/                  # Frontend tests
│   ├── unit/                 # Component unit tests
│   ├── integration/          # Component integration tests
│   └── e2e/                  # End-to-end tests
├── performance/               # Performance tests
└── security/                  # Security tests
```

## 🚀 Running Tests

### Backend Tests

```bash
# Run all backend tests
make test-backend

# Run specific test file
cd backend && pytest tests/test_auth.py

# Run tests with coverage
cd backend && pytest --cov=app --cov-report=html

# Run tests in parallel
cd backend && pytest -n auto

# Run tests with verbose output
cd backend && pytest -v
```

### Frontend Tests

```bash
# Run admin panel tests
cd frontend/admin-panel && npm test

# Run student panel tests
cd frontend/student-panel && npm test

# Run tests with coverage
cd frontend/admin-panel && npm run test:coverage

# Run tests in watch mode
cd frontend/admin-panel && npm run test:watch
```

### All Tests

```bash
# Run all tests
make test

# Run tests with coverage
make test-coverage
```

## 📝 Writing Tests

### Backend Test Example

```python
# tests/test_auth.py
import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_user_registration():
    """Test user registration endpoint."""
    response = client.post(
        "/api/v1/auth/register",
        json={
            "email": "test@example.com",
            "password": "testpassword123",
            "first_name": "Test",
            "last_name": "User"
        }
    )
    
    assert response.status_code == 201
    data = response.json()
    assert data["email"] == "test@example.com"
    assert "id" in data

def test_user_login():
    """Test user login endpoint."""
    response = client.post(
        "/api/v1/auth/login",
        data={
            "username": "test@example.com",
            "password": "testpassword123"
        }
    )
    
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert "token_type" in data
```

### Frontend Test Example

```typescript
// tests/components/LoginForm.test.tsx
import { render, screen, fireEvent } from '@testing-library/react'
import { LoginForm } from '../components/LoginForm'

describe('LoginForm', () => {
  it('renders login form', () => {
    render(<LoginForm />)
    
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument()
  })

  it('handles form submission', async () => {
    const mockOnSubmit = jest.fn()
    render(<LoginForm onSubmit={mockOnSubmit} />)
    
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: 'test@example.com' }
    })
    fireEvent.change(screen.getByLabelText(/password/i), {
      target: { value: 'password123' }
    })
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }))
    
    expect(mockOnSubmit).toHaveBeenCalledWith({
      email: 'test@example.com',
      password: 'password123'
    })
  })
})
```

## 🔧 Test Configuration

### Pytest Configuration (`backend/pytest.ini`)

```ini
[tool:pytest]
testpaths = tests
python_files = test_*.py
python_classes = Test*
python_functions = test_*
addopts = 
    -v
    --tb=short
    --strict-markers
    --disable-warnings
markers =
    slow: marks tests as slow (deselect with '-m "not slow"')
    integration: marks tests as integration tests
    unit: marks tests as unit tests
```

### Vitest Configuration (`frontend/admin-panel/vitest.config.ts`)

```typescript
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    globals: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
    },
  },
})
```

## 🎯 Test Categories

### Unit Tests
- **Purpose**: Test individual functions and methods in isolation
- **Coverage**: Should cover 80%+ of code
- **Speed**: Fast execution (< 1 second per test)
- **Dependencies**: Mocked external dependencies

### Integration Tests
- **Purpose**: Test component interactions and data flow
- **Coverage**: Test critical user workflows
- **Speed**: Medium execution (1-5 seconds per test)
- **Dependencies**: Real database, mocked external services

### API Tests
- **Purpose**: Test backend endpoints and responses
- **Coverage**: All public API endpoints
- **Speed**: Fast execution (< 2 seconds per test)
- **Dependencies**: Test database, mocked external services

### End-to-End Tests
- **Purpose**: Test complete user workflows
- **Coverage**: Critical user journeys
- **Speed**: Slow execution (10-30 seconds per test)
- **Dependencies**: Full application stack

## 📊 Test Coverage

### Coverage Goals
- **Backend**: 90%+ line coverage
- **Frontend**: 80%+ line coverage
- **Critical Paths**: 100% coverage

### Coverage Reports

```bash
# Generate coverage reports
make test-coverage

# View HTML coverage report
open backend/htmlcov/index.html
open frontend/admin-panel/coverage/lcov-report/index.html
```

## 🚨 Test Failures

### Common Issues

1. **Database State**: Tests affecting each other
   - **Solution**: Use database transactions and rollback

2. **Async Operations**: Race conditions in tests
   - **Solution**: Proper async/await handling

3. **External Dependencies**: Tests failing due to external services
   - **Solution**: Mock external services

4. **Environment Variables**: Missing or incorrect configuration
   - **Solution**: Use test-specific environment files

### Debugging Tests

```bash
# Run single test with debugger
cd backend && pytest tests/test_auth.py::test_user_registration -s

# Run tests with print statements
cd backend && pytest tests/test_auth.py -s

# Run tests with pdb
cd backend && pytest tests/test_auth.py --pdb
```

## 🔒 Security Testing

### Security Test Types
- **Authentication Tests**: Test login/logout flows
- **Authorization Tests**: Test access control
- **Input Validation**: Test for injection attacks
- **API Security**: Test for common vulnerabilities

### Security Testing Tools
- **Bandit**: Python security linter
- **ESLint Security**: JavaScript security rules
- **OWASP ZAP**: Web application security scanner

## 📈 Performance Testing

### Performance Test Types
- **Load Testing**: Test system under expected load
- **Stress Testing**: Test system under maximum load
- **Endurance Testing**: Test system over extended periods

### Performance Testing Tools
- **Locust**: Python-based load testing
- **Artillery**: Node.js-based performance testing
- **JMeter**: Java-based load testing

## 🧹 Test Maintenance

### Best Practices
1. **Keep Tests Fast**: Tests should run quickly
2. **Test Data Management**: Use factories and fixtures
3. **Test Isolation**: Tests should not depend on each other
4. **Meaningful Assertions**: Test behavior, not implementation
5. **Regular Updates**: Keep tests up-to-date with code changes

### Test Data
- Use factories for generating test data
- Keep test data realistic but minimal
- Clean up test data after tests
- Use database transactions for isolation

## 🤝 Contributing Tests

### When Adding Tests
1. **New Features**: Add tests for new functionality
2. **Bug Fixes**: Add tests to prevent regression
3. **Refactoring**: Ensure existing tests still pass
4. **Documentation**: Update test documentation

### Test Review Checklist
- [ ] Tests cover the main functionality
- [ ] Tests are isolated and independent
- [ ] Tests use meaningful assertions
- [ ] Tests handle edge cases
- [ ] Tests are properly documented

## 📚 Additional Resources

- [Pytest Documentation](https://docs.pytest.org/)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Playwright Documentation](https://playwright.dev/)
- [Testing Best Practices](https://martinfowler.com/articles/microservice-testing/)

---

*This testing guide should be updated as the project evolves and new testing patterns emerge.*
