# Scholaro - Open-Source Learning Management System

Scholaro is a modern, open-source Learning Management System (LMS) built with FastAPI, React, TypeScript, and TailwindCSS. It provides a flexible, scalable platform for educational institutions and organizations to create, manage, and deliver online courses.

## 📣 Noticeboard

Scholaro is an active, ongoing project. There has been no official release yet, but the first preview version will be released soon. Follow the roadmap and repository updates for timelines and progress.

## Preview Demo

Preview dashboards for the Student and Admin panels. Screens reflect the current development build and may evolve before the first preview release.

![Student Panel Dashboard](docs/images/student-panel-dashboard.png)

![Admin Panel Dashboard](docs/images/admin-panel-dashboard.png)

## 🚀 Features

- **Dual Interface**: Separate admin and student panels for optimized experiences
- **Course Management**: Create, organize, and publish courses with rich content
- **Assessment Tools**: Quizzes, assignments, and automated grading
- **User Management**: Role-based access control with customizable permissions
- **Analytics**: Track student progress, engagement, and course performance
- **Media Support**: Video streaming, document viewing, and asset management
- **Discussions**: Course-specific forums and community engagement
- **Multi-tenancy**: Support for multiple organizations with data isolation
- **API-First**: Well-documented OpenAPI specification for integrations

## 🛠️ Tech Stack

### Backend
- **Framework**: FastAPI (Python)
- **Database**: PostgreSQL with SQLAlchemy ORM
- **Authentication**: JWT-based auth with refresh tokens
- **Task Queue**: Celery with Redis for background jobs
- **Storage**: MinIO/S3 for media files

### Frontend
- **Framework**: React with TypeScript
- **Styling**: TailwindCSS with shadcn/ui components
- **State Management**: Zustand and React Query
- **Routing**: React Router
- **Form Handling**: React Hook Form with Zod validation

### Infrastructure
- **Development**: Docker Compose
- **Production**: Kubernetes-ready with Helm charts
- **CI/CD**: GitHub Actions workflows

## 📋 Getting Started

### Prerequisites
- Docker and Docker Compose
- Node.js (v18+)
- Python (v3.10+)

### Quick Start

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/scholaro.git
cd scholaro
```

2. **Setup development environment**
```bash
# Run the automated setup script
./scripts/setup-dev.sh

# Or manually setup
make install-deps
make dev
```

3. **Start the development environment**
```bash
make dev
```

This will start:
- Backend API server on http://localhost:8000
- Admin panel on http://localhost:3001
- Student panel on http://localhost:3000
- PostgreSQL, Redis, and MinIO services
- Mailhog for email testing on http://localhost:8025

### Alternative Setup Methods

**Using Docker Compose directly:**
```bash
docker-compose -f infra/docker-compose.dev.yml up --build
```

**Using individual services:**
```bash
# Start only database services
make dev-background

# Start backend
cd backend && python -m uvicorn main:app --reload

# Start frontend (in separate terminals)
cd frontend/admin-panel && npm run dev
cd frontend/student-panel && npm run dev
```

For more detailed setup instructions, see the [Installation Guide](docs/installation.md).

## 📚 Documentation

- [Installation Guide](docs/installation.md)
- [Architecture Overview](docs/architecture.md)
- [API Reference](docs/api-reference.md)
- [Project Structure](docs/project-structure.md)
- [Testing Guide](docs/testing.md)
- [Development Roadmap](docs/roadmap.md)
- [Contributing Guide](CONTRIBUTING.md)
- [Frontend Documentation](docs/frontend.md)
- [Backend Documentation](docs/backend.md)

## 🤝 Contributing

We welcome contributions from the community! Please read our [Contributing Guide](CONTRIBUTING.md) to get started.

### Development Workflow

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Setup development environment** (`./scripts/setup-dev.sh`)
4. **Make your changes**
5. **Run tests and quality checks**
   ```bash
   make test          # Run all tests
   make lint          # Check code quality
   make format        # Format code
   ```
6. **Commit your changes** (follows conventional commits)
   ```bash
   git commit -m 'feat: add amazing feature'
   ```
7. **Push to the branch** (`git push origin feature/amazing-feature`)
8. **Open a Pull Request**

### Available Commands

```bash
make help              # Show all available commands
make dev               # Start development environment
make test              # Run all tests
make lint              # Check code quality
make format            # Format code
make clean             # Clean up containers and files
make install-deps      # Install all dependencies
make docker-build      # Build production images
make docker-run        # Run production containers
```

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- All our contributors and community members
- Open-source projects that made this possible
