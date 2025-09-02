# Scholaro LMS Project Structure

This document provides a comprehensive overview of the Scholaro LMS project structure, explaining the organization of files, directories, and their purposes.

## 📁 Root Directory Structure

```
scholaro/
├── .github/                    # GitHub-specific configurations
├── .gitignore                  # Git ignore patterns
├── .editorconfig              # Editor configuration
├── .pre-commit-config.yaml    # Pre-commit hooks configuration
├── Makefile                   # Development tasks and automation
├── README.md                  # Project overview and quick start
├── CONTRIBUTING.md            # Contribution guidelines
├── CODE_OF_CONDUCT.md         # Community behavior standards
├── LICENSE                    # MIT License
├── backend/                   # FastAPI backend application
├── frontend/                  # React frontend applications
├── infra/                     # Infrastructure and deployment
├── docs/                      # Project documentation
├── scripts/                   # Development and utility scripts
└── tests/                     # End-to-end and integration tests
```

## 🐍 Backend Structure (`backend/`)

```
backend/
├── app/                       # Main application package
│   ├── __init__.py
│   ├── main.py               # FastAPI application entry point
│   ├── config.py             # Configuration management
│   ├── database.py           # Database connection and session
│   ├── dependencies.py       # Dependency injection
│   ├── middleware.py         # Custom middleware
│   ├── api/                  # API routes
│   │   ├── __init__.py
│   │   ├── v1/              # API version 1
│   │   │   ├── __init__.py
│   │   │   ├── auth.py      # Authentication endpoints
│   │   │   ├── users.py     # User management
│   │   │   ├── courses.py   # Course management
│   │   │   └── assessments.py # Assessment endpoints
│   ├── core/                 # Core functionality
│   │   ├── __init__.py
│   │   ├── security.py      # Security utilities
│   │   ├── email.py         # Email functionality
│   │   └── storage.py       # File storage management
│   ├── models/               # Database models
│   │   ├── __init__.py
│   │   ├── user.py          # User model
│   │   ├── course.py        # Course model
│   │   └── assessment.py    # Assessment model
│   ├── schemas/              # Pydantic schemas
│   │   ├── __init__.py
│   │   ├── user.py          # User schemas
│   │   ├── course.py        # Course schemas
│   │   └── assessment.py    # Assessment schemas
│   ├── services/             # Business logic
│   │   ├── __init__.py
│   │   ├── auth_service.py  # Authentication service
│   │   ├── user_service.py  # User management service
│   │   └── course_service.py # Course management service
│   └── utils/                # Utility functions
│       ├── __init__.py
│       └── helpers.py        # Helper functions
├── tests/                    # Test suite
│   ├── __init__.py
│   ├── conftest.py          # Pytest configuration
│   ├── test_api/            # API tests
│   ├── test_models/         # Model tests
│   ├── test_services/       # Service tests
│   └── test_utils/          # Utility tests
├── scripts/                  # Utility scripts
│   ├── seed_data.py         # Database seeding
│   └── migrations.py        # Database migrations
├── alembic/                  # Database migration management
│   ├── versions/            # Migration files
│   ├── env.py               # Alembic environment
│   └── alembic.ini         # Alembic configuration
├── requirements.txt          # Production dependencies
├── requirements-dev.txt      # Development dependencies
├── Dockerfile               # Production Docker image
├── Dockerfile.dev           # Development Docker image
└── .env.example             # Environment variables template
```

## ⚛️ Frontend Structure (`frontend/`)

### Admin Panel (`frontend/admin-panel/`)

```
frontend/admin-panel/
├── src/
│   ├── app/                 # Application setup
│   │   ├── providers.tsx    # Context providers
│   │   └── router.tsx       # Routing configuration
│   ├── components/          # Reusable components
│   │   ├── layout/          # Layout components
│   │   ├── ui/              # UI components
│   │   └── shared/          # Shared components
│   ├── pages/               # Page components
│   │   ├── auth/            # Authentication pages
│   │   ├── dashboard/       # Dashboard pages
│   │   ├── courses/         # Course management
│   │   ├── users/           # User management
│   │   └── analytics/       # Analytics pages
│   ├── lib/                 # Utilities and configurations
│   │   ├── api/             # API client
│   │   ├── hooks/           # Custom React hooks
│   │   └── utils/           # Utility functions
│   ├── store/               # State management
│   ├── styles/              # Global styles
│   └── types/               # TypeScript type definitions
├── public/                  # Static assets
├── package.json             # Dependencies and scripts
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── Dockerfile               # Production Docker image
├── Dockerfile.dev           # Development Docker image
└── .env.example             # Environment variables template
```

### Student Panel (`frontend/student-panel/`)

```
frontend/student-panel/
├── src/
│   ├── components/          # Reusable components
│   │   ├── layout/          # Layout components
│   │   ├── ui/              # UI components
│   │   └── shared/          # Shared components
│   ├── pages/               # Page components
│   │   ├── auth/            # Authentication pages
│   │   ├── dashboard/       # Student dashboard
│   │   ├── courses/         # Course catalog and details
│   │   └── profile/         # User profile
│   ├── lib/                 # Utilities and configurations
│   │   ├── api/             # API client
│   │   ├── hooks/           # Custom React hooks
│   │   └── utils/           # Utility functions
│   ├── store/               # State management
│   ├── styles/              # Global styles
│   └── types/               # TypeScript type definitions
├── public/                  # Static assets
├── package.json             # Dependencies and scripts
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── Dockerfile               # Production Docker image
├── Dockerfile.dev           # Development Docker image
└── .env.example             # Environment variables template
```

## 🏗️ Infrastructure Structure (`infra/`)

```
infra/
├── docker-compose.dev.yml    # Development environment
├── docker-compose.prod.yml   # Production environment
├── env.example               # Environment variables template
├── k8s/                      # Kubernetes manifests
│   ├── base/                 # Base configurations
│   ├── overlays/             # Environment-specific overlays
│   │   ├── development/      # Development environment
│   │   ├── staging/          # Staging environment
│   │   └── production/       # Production environment
│   └── charts/               # Helm charts
├── nginx/                    # Nginx configurations
│   ├── nginx.conf            # Main nginx configuration
│   ├── conf.d/               # Site-specific configurations
│   └── ssl/                  # SSL certificates
└── terraform/                # Infrastructure as Code
    ├── modules/              # Reusable Terraform modules
    ├── environments/         # Environment-specific configurations
    └── variables.tf          # Variable definitions
```

## 📚 Documentation Structure (`docs/`)

```
docs/
├── api-reference.md          # API documentation
├── architecture.md           # System architecture overview
├── frontend.md               # Frontend development guide
├── installation.md           # Installation instructions
├── project-structure.md      # This file
├── roadmap.md                # Development roadmap
├── contributing.md            # Contribution guidelines
├── testing.md                # Testing guide
├── deployment.md             # Deployment guide
└── troubleshooting.md        # Common issues and solutions
```

## 🧪 Testing Structure

```
tests/
├── e2e/                      # End-to-end tests
│   ├── admin-panel/          # Admin panel E2E tests
│   ├── student-panel/        # Student panel E2E tests
│   └── api/                  # API E2E tests
├── integration/               # Integration tests
├── performance/               # Performance tests
└── security/                  # Security tests
```

## 🔧 Scripts Structure (`scripts/`)

```
scripts/
├── setup-dev.sh              # Development environment setup
├── deploy.sh                 # Deployment automation
├── backup.sh                 # Database backup
├── migrate.sh                # Database migration
├── seed.sh                   # Database seeding
└── health-check.sh           # System health monitoring
```

## 📋 Key Configuration Files

### Root Level
- **`.gitignore`**: Specifies which files Git should ignore
- **`.editorconfig`**: Ensures consistent coding style across editors
- **`.pre-commit-config.yaml`**: Defines pre-commit hooks for code quality
- **`Makefile`**: Provides convenient commands for common development tasks

### Backend
- **`requirements.txt`**: Python production dependencies
- **`requirements-dev.txt`**: Python development dependencies
- **`alembic.ini`**: Database migration configuration
- **`Dockerfile`**: Production container configuration
- **`Dockerfile.dev`**: Development container configuration

### Frontend
- **`package.json`**: Node.js dependencies and scripts
- **`tsconfig.json`**: TypeScript compiler configuration
- **`vite.config.ts`**: Vite build tool configuration
- **`tailwind.config.js`**: Tailwind CSS configuration
- **`Dockerfile`**: Production container configuration
- **`Dockerfile.dev`**: Development container configuration

### Infrastructure
- **`docker-compose.dev.yml`**: Development environment services
- **`docker-compose.prod.yml`**: Production environment services
- **`env.example`**: Environment variables template

## 🚀 Development Workflow

1. **Setup**: Use `scripts/setup-dev.sh` to initialize the development environment
2. **Development**: Use `make dev` to start all services
3. **Testing**: Use `make test` to run the test suite
4. **Linting**: Use `make lint` to check code quality
5. **Formatting**: Use `make format` to format code
6. **Building**: Use `make build` to build production images
7. **Deployment**: Use `make docker-run` to run production containers

## 🔍 Understanding the Structure

### Separation of Concerns
- **Backend**: Handles business logic, data persistence, and API endpoints
- **Frontend**: Provides user interfaces for different user types
- **Infrastructure**: Manages deployment, scaling, and operational concerns
- **Documentation**: Guides users and contributors through the system

### Scalability Considerations
- **Microservices-ready**: Backend is structured to support future microservices
- **Component-based**: Frontend uses reusable components for maintainability
- **Infrastructure as Code**: Kubernetes and Terraform configurations for scalability
- **Containerization**: Docker images for consistent deployment across environments

### Development Experience
- **Hot Reloading**: Development servers support live code updates
- **Type Safety**: TypeScript and Pydantic ensure code quality
- **Automated Testing**: Comprehensive test suite with CI/CD integration
- **Code Quality**: Pre-commit hooks and linting enforce standards

This structure provides a solid foundation for a scalable, maintainable, and developer-friendly Learning Management System.
