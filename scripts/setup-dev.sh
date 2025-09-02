#!/bin/bash

# Scholaro Development Setup Script
# This script sets up the development environment for the Scholaro LMS project

set -e

echo "🚀 Setting up Scholaro Development Environment..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if required tools are installed
check_requirements() {
    print_status "Checking system requirements..."
    
    # Check Docker
    if ! command -v docker &> /dev/null; then
        print_error "Docker is not installed. Please install Docker first."
        exit 1
    fi
    
    # Check Docker Compose
    if ! command -v docker-compose &> /dev/null; then
        print_error "Docker Compose is not installed. Please install Docker Compose first."
        exit 1
    fi
    
    # Check Node.js
    if ! command -v node &> /dev/null; then
        print_warning "Node.js is not installed. Some frontend features may not work."
    else
        NODE_VERSION=$(node --version)
        print_success "Node.js $NODE_VERSION found"
    fi
    
    # Check Python
    if ! command -v python3 &> /dev/null; then
        print_warning "Python 3 is not installed. Some backend features may not work."
    else
        PYTHON_VERSION=$(python3 --version)
        print_success "Python $PYTHON_VERSION found"
    fi
    
    print_success "System requirements check completed"
}

# Setup environment files
setup_env_files() {
    print_status "Setting up environment files..."
    
    # Backend environment
    if [ ! -f "backend/.env" ]; then
        cp backend/env.example backend/.env 2>/dev/null || cp backend/.env.example backend/.env 2>/dev/null || true
        print_success "Backend environment file created"
    else
        print_warning "Backend environment file already exists"
    fi
    
    # Frontend environment files
    if [ ! -f "frontend/admin-panel/.env" ]; then
        cp frontend/admin-panel/env.example frontend/admin-panel/.env 2>/dev/null || true
        print_success "Admin panel environment file created"
    fi
    
    if [ ! -f "frontend/student-panel/.env" ]; then
        cp frontend/student-panel/env.example frontend/student-panel/.env 2>/dev/null || true
        print_success "Student panel environment file created"
    fi
    
    print_success "Environment files setup completed"
}

# Install dependencies
install_dependencies() {
    print_status "Installing project dependencies..."
    
    # Backend dependencies
    if [ -f "backend/requirements.txt" ]; then
        print_status "Installing Python dependencies..."
        cd backend
        python3 -m pip install --user -r requirements.txt || print_warning "Failed to install Python dependencies"
        cd ..
    fi
    
    # Frontend dependencies
    if [ -f "frontend/admin-panel/package.json" ]; then
        print_status "Installing admin panel dependencies..."
        cd frontend/admin-panel
        npm install || print_warning "Failed to install admin panel dependencies"
        cd ../..
    fi
    
    if [ -f "frontend/student-panel/package.json" ]; then
        print_status "Installing student panel dependencies..."
        cd frontend/student-panel
        npm install || print_warning "Failed to install student panel dependencies"
        cd ../..
    fi
    
    print_success "Dependencies installation completed"
}

# Setup pre-commit hooks
setup_pre_commit() {
    print_status "Setting up pre-commit hooks..."
    
    if command -v pre-commit &> /dev/null; then
        pre-commit install
        pre-commit install --hook-type commit-msg
        print_success "Pre-commit hooks installed"
    else
        print_warning "Pre-commit not found. Install with: pip install pre-commit"
    fi
}

# Setup database
setup_database() {
    print_status "Setting up database..."
    
    # Start services
    docker-compose -f infra/docker-compose.dev.yml up -d postgres redis minio
    
    # Wait for services to be ready
    print_status "Waiting for services to be ready..."
    sleep 10
    
    print_success "Database setup completed"
}

# Display next steps
show_next_steps() {
    echo ""
    echo "🎉 Setup completed successfully!"
    echo ""
    echo "Next steps:"
    echo "1. Start the development environment:"
    echo "   make dev"
    echo ""
    echo "2. Or start in background:"
    echo "   make dev-background"
    echo ""
    echo "3. View logs:"
    echo "   make logs"
    echo ""
    echo "4. Stop services:"
    echo "   make stop"
    echo ""
    echo "5. Run tests:"
    echo "   make test"
    echo ""
    echo "6. Format code:"
    echo "   make format"
    echo ""
    echo "Services will be available at:"
    echo "  - Backend API: http://localhost:8000"
    echo "  - Admin Panel: http://localhost:3001"
    echo "  - Student Panel: http://localhost:3000"
    echo "  - MinIO Console: http://localhost:9001"
    echo "  - Mailhog: http://localhost:8025"
    echo ""
    echo "Happy coding! 🚀"
}

# Main execution
main() {
    echo "Welcome to Scholaro LMS Development Setup!"
    echo "=========================================="
    echo ""
    
    check_requirements
    setup_env_files
    install_dependencies
    setup_pre_commit
    setup_database
    show_next_steps
}

# Run main function
main "$@"
