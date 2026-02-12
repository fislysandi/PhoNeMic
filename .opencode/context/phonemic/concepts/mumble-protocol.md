# Mumble Protocol - Pure Python Implementation

## Overview

PhoneMic implements a **lightweight pure Python Mumble server** - no external murmur/mumble-server package required!

## Protocol Stack

### Layers:
1. **TCP Socket** - Raw network connection
2. **TLS/SSL** - Encrypted connection (optional but recommended)
3. **Protobuf Messages** - Mumble protocol messages
4. **Audio Pipeline** - Opus-encoded audio streams

### Python Libraries Used:

```python
# Core protocol implementation
import socket
import ssl
from google.protobuf import message

# Audio codec
import opuslib

# Encryption
from Crypto.Cipher import AES
from Crypto.Hash import SHA256

# Audio handling
import numpy as np
```

## Mumble Protocol Basics

### Connection Flow:
1. Client connects via TCP to server port (default 64738)
2. TLS handshake (if enabled)
3. Version exchange
4. Authentication (password-based)
5. Channel join
6. Audio streaming begins

### Key Message Types:
- `Version` - Protocol version exchange
- `Authenticate` - Client authentication
- `ChannelState` - Channel information
- `UserState` - User presence
- `CryptSetup` - Encryption key exchange
- `UDPTunnel` - Audio data (Opus-encoded)

## Pure Python Server Architecture

### Server Components:

```python
class PhoneMicServer:
    """Lightweight Mumble server for PhoneMic"""
    
    def __init__(self, port=64738, password="phonemic123"):
        self.port = port
        self.password = password
        self.clients = {}
        self.audio_callback = None
        
    def start(self):
        """Start listening for connections"""
        pass
        
    def handle_client(self, client_socket):
        """Handle individual client connection"""
        pass
        
    def process_audio(self, opus_data):
        """Decode Opus and route to virtual mic"""
        pass
```

### Audio Flow:

```
Phone (Mumble Client)
    ↓
Opus-encoded audio over TCP
    ↓
Python Mumble Server (phonemic_server.py)
    ↓
Opus decoding (opuslib)
    ↓
Raw PCM audio
    ↓
Virtual Microphone (PipeWire/PulseAudio)
    ↓
Applications (Discord, Zoom, etc.)
```

## Protocol Implementation Details

### Message Format:
- 2 bytes: Message type (uint16)
- 4 bytes: Message length (uint32)
- N bytes: Protobuf payload

### Audio Data:
- Mumble uses UDP tunneling over TCP (for firewall compatibility)
- Audio encoded with Opus codec
- 48kHz sample rate (configurable)
- 20ms frames (standard)

## Dependencies

### Required Python Packages:
```bash
pip install opuslib pycryptodome protobuf numpy
```

### System Requirements:
- Python 3.8+
- PipeWire OR PulseAudio (for virtual mic)
- No external mumble-server package needed!

## Benefits of Pure Python Approach

1. **No External Dependencies**: Just pip install, no system packages
2. **Simpler Deployment**: Single Python file, easy to distribute
3. **More Control**: Direct access to audio pipeline
4. **Lower Resource Usage**: Lightweight compared to full murmur
5. **Easier Customization**: Modify behavior easily

## Implementation Status

The server implementation handles:
- ✅ Basic Mumble protocol handshake
- ✅ Password authentication
- ✅ Single channel operation
- ✅ Opus audio reception and decoding
- ✅ Virtual microphone output

Not implemented (not needed for PhoneMic):
- ❌ Multiple channels
- ❌ Text chat
- ❌ User permissions
- ❌ Server registration
- ❌ Ban/kick functionality
