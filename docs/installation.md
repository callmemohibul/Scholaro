# Scholaro Installation Guide

This guide provides detailed instructions for setting up the Scholaro Learning Management System in different environments.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Development Setup](#development-setup)
- [Production Setup](#production-setup)
- [Configuration](#configuration)
- [Troubleshooting](#troubleshooting)

## Prerequisites

Before installing Scholaro, ensure you have the following prerequisites:

### For Development

- **Docker** and **Docker Compose** (latest version)
- **Node.js** (v18+)
- **Python** (v3.10+)
- **Git**

### For Production

- **Kubernetes** cluster (v1.22+)
- **Helm** (v3+)
- **PostgreSQL** database (v14+)
- **Redis** (v6+)
- **Object Storage** (MinIO/S3)

## Development Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/scholaro.git
cd scholaro
```

### 2. Environment Configuration

Copy the example environment files:

```bash
# Backend environment
cp backend/.env.example backend/.env

# Frontend environment files
cp frontend/admin-panel/env.example frontend/admin-panel/.env
cp frontend/student-panel/env.example frontend/student-panel/.env
```

Edit the `.env` files to configure your development environment.

### 3. Start the Development Environment

Using the provided Makefile:

```bash
# Start all services
make dev

# Or start specific components
make dev-backend
make dev-admin
make dev-student
```

This will start:
- Backend API server on http://localhost:8000
- Admin panel on http://localhost:3001
- Student panel on http://localhost:3000
- PostgreSQL, Redis, and MinIO services

### 4. Initialize the Database

```bash
make migrate
make seed  # Optional: Add sample data
```

### 5. Access the Application

- **API Documentation**: http://localhost:8000/docs
- **Admin Panel**: http://localhost:3001
- **Student Panel**: http://localhost:3000

Default admin credentials:
- Email: `admin@example.com`
- Password: `password123`

## Production Setup

### 1. Configure Kubernetes Resources

```bash
# Add Scholaro Helm repository
helm repo add scholaro https://charts.scholaro.io
helm repo update

# Install with custom values
helm install scholaro scholaro/scholaro -f values.yaml
```

### 2. Configure External Services

Scholaro requires:
- PostgreSQL database
- Redis instance
- S3-compatible object storage

Update your `values.yaml` to point to these services.

### 3. Set Up Domain and TLS

Configure your ingress controller and TLS certificates:

```yaml
# Example values.yaml snippet
ingress:
  enabled: true
  annotations:
    kubernetes.io/ingress.class: nginx
    cert-manager.io/cluster-issuer: letsencrypt-prod
  hosts:
    - host: api.scholaro.example.com
      paths: ["/"]
    - host: admin.scholaro.example.com
      paths: ["/"]
    - host: student.scholaro.example.com
      paths: ["/"]
  tls:
    - secretName: scholaro-tls
      hosts:
        - api.scholaro.example.com
        - admin.scholaro.example.com
        - student.scholaro.example.com
```

### 4. Initialize the Database

```bash
kubectl exec -it deployment/scholaro-backend -- python -m app.db.init
```

## Configuration

### Environment Variables

#### Backend

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://postgres:postgres@db:5432/scholaro` |
| `REDIS_URL` | Redis connection string | `redis://redis:6379/0` |
| `SECRET_KEY` | JWT signing key | `changeme` |
| `ENVIRONMENT` | Deployment environment | `development` |
| `S3_ENDPOINT` | S3/MinIO endpoint | `http://minio:9000` |
| `S3_ACCESS_KEY` | S3/MinIO access key | `minioadmin` |
| `S3_SECRET_KEY` | S3/MinIO secret key | `minioadmin` |
| `S3_BUCKET` | S3/MinIO bucket name | `scholaro` |

#### Frontend

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `http://localhost:8000` |
| `VITE_ENVIRONMENT` | Deployment environment | `development` |

### Custom Configuration

For advanced configuration, see:
- [Backend Configuration](backend.md#configuration)
- [Frontend Configuration](frontend.md#configuration)

## Troubleshooting

### Common Issues

#### Database Connection Errors

```
Error: Could not connect to database
```

**Solution**: Verify your database is running and the connection string is correct.

#### MinIO/S3 Connection Issues

```
Error: Could not connect to S3 service
```

**Solution**: Check your S3 credentials and endpoint URL.

#### Frontend API Connection

If the frontend cannot connect to the API:

1. Check that the API is running
2. Verify the `VITE_API_URL` is set correctly
3. Check for CORS issues in the browser console

### Getting Help

If you encounter issues not covered here:

1. Check the [GitHub Issues](https://github.com/yourusername/scholaro/issues)
2. Join our community chat
3. Open a new issue with detailed information about your problem
