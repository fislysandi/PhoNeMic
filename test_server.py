#!/usr/bin/env python3
"""Debug test for PhoneMic server"""

import sys
sys.path.insert(0, '/home/fislysandi/mainfiles/02 work/06 dev/phonemic')

from phonemic_server import PureMumbleServer
import time

# Create server with debug
server = PureMumbleServer(host="0.0.0.0", port=64738, password="mysecret")

# Add debug callback
def on_audio(data):
    print(f"🎵 Audio received: {len(data)} bytes")

server.on_audio = on_audio

print("🔍 Starting debug server...")
print("Connect your phone and watch the output")
print("Press Ctrl+C to stop\n")

try:
    server.start()
except KeyboardInterrupt:
    print("\n🛑 Stopping...")
    server.stop()
