#!/bin/bash

echo "🚀 Starting Scholaro Admin Panel with Mock Server"

# Start mock server in background
cd mock-server && npm start &
MOCK_PID=$!

# Wait for mock server to start
sleep 3

# Return to main directory and start dev server  
cd .. && npm run dev &
DEV_PID=$!

echo "✅ Servers started!"
echo "🔗 Admin Panel: http://localhost:3001/admin"
echo "📊 API Server: http://localhost:8000"
echo "🔐 Login: admin@scholaro.com / admin123"

# Cleanup function
cleanup() {
    echo "🛑 Stopping servers..."
    kill $MOCK_PID 2>/dev/null
    kill $DEV_PID 2>/dev/null
    exit 0
}

trap cleanup INT
wait
