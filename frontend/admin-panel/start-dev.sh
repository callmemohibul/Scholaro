#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}🚀 Starting Scholaro Admin Panel Development Environment${NC}"
echo ""

# Function to check if a command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check if Node.js is installed
if ! command_exists node; then
    echo -e "${RED}❌ Node.js is not installed. Please install Node.js 18+ and try again.${NC}"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo -e "${RED}❌ Node.js version 18+ is required. Current version: $(node -v)${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Node.js $(node -v) detected${NC}"

# Create .env.local if it doesn't exist
if [ ! -f .env.local ]; then
    echo -e "${YELLOW}📝 Creating .env.local file...${NC}"
    cp env.example .env.local
    echo -e "${GREEN}✅ Environment file created${NC}"
fi

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}📦 Installing dependencies...${NC}"
    npm install
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ Dependencies installed${NC}"
    else
        echo -e "${RED}❌ Failed to install dependencies${NC}"
        exit 1
    fi
else
    echo -e "${GREEN}✅ Dependencies already installed${NC}"
fi

# Start mock server in background
echo -e "${YELLOW}🔧 Starting mock API server...${NC}"
cd mock-server

# Install mock server dependencies if needed
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}📦 Installing mock server dependencies...${NC}"
    npm install
fi

# Start mock server in background
npm start &
MOCK_SERVER_PID=$!
echo -e "${GREEN}✅ Mock API server started on http://localhost:8000${NC}"

# Return to root directory
cd ..

# Wait a moment for the server to start
sleep 2

# Start the frontend development server
echo -e "${YELLOW}🎨 Starting frontend development server...${NC}"
npm run dev &
FRONTEND_PID=$!

echo ""
echo -e "${GREEN}🎉 Development environment is ready!${NC}"
echo ""
echo -e "${BLUE}📊 Admin Panel: ${NC}http://localhost:3001/admin"
echo -e "${BLUE}🔗 API Server: ${NC}http://localhost:8000/api/v1"
echo ""
echo -e "${YELLOW}🔐 Test Credentials:${NC}"
echo -e "   Email: admin@scholaro.com"
echo -e "   Password: admin123"
echo ""
echo -e "${YELLOW}💡 Tips:${NC}"
echo -e "   - Press Ctrl+C to stop both servers"
echo -e "   - Check the browser console for any errors"
echo -e "   - API documentation available at http://localhost:8000"
echo ""

# Function to cleanup on exit
cleanup() {
    echo ""
    echo -e "${YELLOW}🛑 Shutting down servers...${NC}"
    kill $MOCK_SERVER_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    echo -e "${GREEN}✅ Cleanup complete${NC}"
    exit 0
}

# Trap Ctrl+C and cleanup
trap cleanup INT

# Wait for both processes
wait
