# Contributing to Scholaro

Thank you for your interest in contributing to Scholaro! This document provides guidelines and instructions to help you get started.

## Code of Conduct

Please read our [Code of Conduct](CODE_OF_CONDUCT.md) before contributing to the project. We expect all contributors to follow these guidelines to ensure a positive and inclusive community.

## Getting Started

### Prerequisites

- Docker and Docker Compose
- Node.js (v18+)
- Python (v3.10+)
- Git

### Setting Up the Development Environment

1. Fork the repository on GitHub
2. Clone your fork locally:
   ```bash
   git clone https://github.com/yourusername/scholaro.git
   cd scholaro
   ```
3. Set up the development environment:
   ```bash
   make dev
   ```

## Development Workflow

### Branching Strategy

We follow a simplified Git flow:

- `main` - Production-ready code
- `develop` - Integration branch for feature development
- `feature/*` - Feature branches (e.g., `feature/user-authentication`)
- `bugfix/*` - Bug fix branches
- `hotfix/*` - Urgent fixes for production

Always create new branches from `develop` unless you're fixing a critical production issue.

### Commit Conventions

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

- `feat:` - A new feature
- `fix:` - A bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, semicolons, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

Examples:
```
feat: add user registration form
fix: correct email validation in login form
docs: update API documentation for auth endpoints
```

### Pull Request Process

1. Update your feature branch with the latest changes from `develop`
2. Ensure your code passes all tests and linting
3. Create a pull request to merge into `develop`
4. Fill out the PR template with all required information
5. Request a review from maintainers
6. Address any feedback from code reviews
7. Once approved, your PR will be merged

### Coding Style

#### Backend (Python)

- Follow [PEP 8](https://www.python.org/dev/peps/pep-0008/) style guide
- Use type hints for function parameters and return values
- Write docstrings for all functions, classes, and modules
- Use ruff for linting

#### Frontend (TypeScript/React)

- Follow the project's ESLint and Prettier configurations
- Use functional components with hooks
- Use TypeScript interfaces for props and state
- Follow the component structure defined in the project
- Use the shadcn/ui component system for UI elements

### Testing

- Write unit tests for all new functionality
- Ensure all tests pass before submitting a PR
- Aim for high test coverage for critical code paths

#### Running Tests

```bash
# Run backend tests
make test-backend

# Run frontend tests
make test-frontend

# Run all tests
make test
```

## Documentation

- Update documentation for any new features or changes
- Document API endpoints using OpenAPI/Swagger annotations
- Keep the README and other guides up to date

## Release Process

1. Features are merged into `develop`
2. When ready for release, `develop` is merged into `main`
3. A new tag is created following semantic versioning
4. CI/CD pipeline builds and deploys the release

## Getting Help

If you have questions or need help, you can:

- Open an issue on GitHub
- Reach out to the maintainers
- Join our community chat

## Thank You

Your contributions make this project better for everyone. We appreciate your time and effort!
