#!/bin/bash

# Start development environment for Scholaro Student Panel
echo "🚀 Starting Scholaro Student Panel Development Environment"
echo ""

# Function to kill background processes on script exit
cleanup() {
    echo ""
    echo "🛑 Shutting down development servers..."
    kill $MOCK_SERVER_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    exit 0
}

# Set up signal handlers
trap cleanup SIGINT SIGTERM

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

# Start mock server
echo "📡 Starting mock server on port 3002..."
cd mock-server
if [ ! -d "node_modules" ]; then
    echo "📦 Installing mock server dependencies..."
    npm install
fi
npm start &
MOCK_SERVER_PID=$!
cd ..

# Wait a moment for mock server to start
sleep 2

# Start frontend development server
echo "🌐 Starting frontend development server on port 5173..."
if [ ! -d "node_modules" ]; then
    echo "📦 Installing frontend dependencies..."
    npm install
fi
npm run dev &
FRONTEND_PID=$!

echo ""
echo "✅ Development environment is running!"
echo ""
echo "🔗 Frontend: http://localhost:5173"
echo "🔗 Mock API: http://localhost:3002"
echo ""
echo "📧 Test credentials:"
echo "   Email: student@example.com"
echo "   Password: password123"
echo ""
echo "Press Ctrl+C to stop all servers"
echo ""

# Wait for processes to complete
wait
