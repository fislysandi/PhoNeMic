#!/usr/bin/env python3
"""Quick test to verify server works"""

import subprocess
import time
import sys

# Kill any existing servers
subprocess.run(["pkill", "-9", "-f", "phonemic_server"], capture_output=True)
time.sleep(1)

print("🚀 Starting server...")
server_proc = subprocess.Popen(
    ["uv", "run", "python", "phonemic_server.py"],
    stdout=subprocess.PIPE,
    stderr=subprocess.STDOUT,
    text=True,
)

# Wait for server to start
time.sleep(4)

print("📝 Server output so far:")
import select
import os

# Read available output
if server_proc.stdout:
    import fcntl

    fd = server_proc.stdout.fileno()
    fl = fcntl.fcntl(fd, fcntl.F_GETFL)
    fcntl.fcntl(fd, fcntl.F_SETFL, fl | os.O_NONBLOCK)

    try:
        output = server_proc.stdout.read()
        if output:
            print(output)
    except:
        pass

print("\n🔍 Testing with client...")
client_proc = subprocess.run(
    ["uv", "run", "python", "debug_client.py"],
    capture_output=True,
    text=True,
    timeout=15,
)

print(client_proc.stdout)
if client_proc.stderr:
    print("STDERR:", client_proc.stderr)

print("\n🛑 Stopping server...")
server_proc.terminate()
server_proc.wait(timeout=5)

print("\n✅ Test complete")
