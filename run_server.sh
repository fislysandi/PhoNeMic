#!/bin/bash
# Script to run PhoneMic server with proper cleanup

echo "🧹 Cleaning up old PhoneMic processes..."

# Kill any existing phonemic processes
pkill -9 -f "phonemic.py" 2>/dev/null
pkill -9 -f "phonemic_server.py" 2>/dev/null
pkill -9 -f "python.*64738" 2>/dev/null

# Wait for processes to die
sleep 2

# Check if port is still in use
if lsof -Pi :64738 -sTCP:LISTEN -t >/dev/null 2>&1; then
    echo "⚠️  Port 64738 still in use, forcing kill..."
    kill -9 $(lsof -Pi :64738 -sTCP:LISTEN -t) 2>/dev/null
    sleep 1
fi

echo "✅ Cleanup complete"
echo ""

# Run the server
echo "🚀 Starting PhoneMic server..."
cd "/home/fislysandi/mainfiles/02 work/06 dev/phonemic"
uv run python phonemic.py start --port 64738 --password mysecret
