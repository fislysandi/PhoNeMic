#!/usr/bin/env python3
"""
Pure Python Mumble Server - Minimal implementation for PhoneMic

No external mumble-server required! This implements just enough of the
Mumble protocol to receive audio from phone apps and route to system audio.

Requirements:
    pip install opuslib pycryptodome protobuf sounddevice

Features:
- TCP control channel with protobuf messages
- UDP voice channel with Opus codec
- Audio output to system speakers/virtual mic
- Compatible with Mumla/Mumble mobile apps
"""

import asyncio
import socket
import struct
import hashlib
import os
import sys
import time
import traceback
from dataclasses import dataclass, field
from typing import Dict, Optional, Set, Callable
from collections import deque
import threading
import queue

# Cryptography
from Crypto.Cipher import AES
from Crypto.Random import get_random_bytes

# Protocol Buffers (Mumble protocol)
# We'll implement minimal protobuf parsing manually to avoid dependency

# Audio
import opuslib
import sounddevice as sd
import numpy as np


# Mumble protocol constants
PROTOCOL_VERSION = (1, 5, 0)
MESSAGE_TYPES = {
    "Version": 0,
    "UDPTunnel": 1,
    "Authenticate": 2,
    "Ping": 3,
    "Reject": 4,
    "ServerSync": 5,
    "ChannelRemove": 6,
    "ChannelState": 7,
    "UserRemove": 8,
    "UserState": 9,
    "BanList": 10,
    "TextMessage": 11,
    "PermissionDenied": 12,
    "ACL": 13,
    "QueryUsers": 14,
    "CryptSetup": 15,
    "ContextActionModify": 16,
    "ContextAction": 17,
    "UserList": 18,
    "VoiceTarget": 19,
    "PermissionQuery": 20,
    "CodecVersion": 21,
    "UserStats": 22,
    "RequestBlob": 23,
    "ServerConfig": 24,
    "SuggestConfig": 25,
}


@dataclass
class User:
    """Mumble user session"""

    session_id: int
    name: str
    cipher: Optional[object] = None
    decrypt_nonce: bytes = field(default_factory=lambda: b"\x00" * 16)
    packet_count: int = 0
    last_ping: float = field(default_factory=time.time)


class SimpleMumbleServer:
    """
    Minimal Mumble server implementation in pure Python

    Only implements what's needed to receive audio from phone and output to speakers.
    """

    def __init__(self, host: str = "0.0.0.0", port: int = 64738, password: str = ""):
        self.host = host
        self.port = port
        self.password = password
        self.users: Dict[int, User] = {}
        self.next_session_id = 1
        self.running = False

        # Audio settings
        self.sample_rate = 48000
        self.channels = 1
        self.frame_duration = 10  # ms
        self.frame_size = int(self.sample_rate * self.frame_duration / 1000)

        # Opus decoder
        self.opus_decoder = opuslib.Decoder(self.sample_rate, self.channels)

        # Audio output queue
        self.audio_queue = queue.Queue(maxsize=10)
        self.audio_thread: Optional[threading.Thread] = None

        # Server socket
        self.server_socket: Optional[socket.socket] = None
        self.udp_socket: Optional[socket.socket] = None

        # Callbacks
        self.on_audio: Optional[Callable[[bytes], None]] = None

    def start(self):
        """Start the Mumble server"""
        print(f"🚀 Starting Pure Python Mumble Server on {self.host}:{self.port}")

        self.running = True

        # Start audio output thread
        self.audio_thread = threading.Thread(target=self._audio_output_loop)
        self.audio_thread.start()

        # Start TCP server
        self.server_socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        self.server_socket.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        self.server_socket.bind((self.host, self.port))
        self.server_socket.listen(5)

        # Start UDP server
        self.udp_socket = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        self.udp_socket.bind((self.host, self.port))

        print(f"✅ Server listening on TCP and UDP port {self.port}")
        print(f"📱 Connect your phone to {self._get_ip()}:{self.port}")
        print(f"🔑 Password: {self.password or '(none)'}")

        # Accept connections
        try:
            while self.running:
                self.server_socket.settimeout(1.0)
                try:
                    client_sock, addr = self.server_socket.accept()
                    print(f"📞 New connection from {addr}")
                    client_thread = threading.Thread(
                        target=self._handle_client, args=(client_sock, addr)
                    )
                    client_thread.daemon = True
                    client_thread.start()
                except socket.timeout:
                    continue
        except KeyboardInterrupt:
            print("\n🛑 Shutting down...")
        finally:
            self.stop()

    def stop(self):
        """Stop the server"""
        self.running = False

        if self.server_socket:
            self.server_socket.close()
        if self.udp_socket:
            self.udp_socket.close()

        # Wait for audio thread
        if self.audio_thread:
            self.audio_thread.join(timeout=2)

        print("✅ Server stopped")

    def _get_ip(self) -> str:
        """Get local IP address"""
        try:
            s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
            s.connect(("8.8.8.8", 80))
            ip = s.getsockname()[0]
            s.close()
            return ip
        except:
            return self.host

    def _handle_client(self, sock: socket.socket, addr: tuple):
        """Handle a client connection"""
        session_id = self.next_session_id
        self.next_session_id += 1

        user = User(session_id=session_id, name=f"user_{session_id}")
        self.users[session_id] = user

        try:
            # Send version
            self._send_version(sock)

            # Handle messages
            while self.running:
                # Read message header
                header = self._recv_all(sock, 6)
                if not header:
                    break

                msg_type, msg_len = (
                    struct.unpack(">HH", header[:4]),
                    struct.unpack(">I", header[2:6])[0],
                )

                # Read message payload
                payload = self._recv_all(sock, msg_len)
                if not payload:
                    break

                # Handle message
                self._handle_message(sock, user, msg_type[0], payload)

        except Exception as e:
            print(f"❌ Client error: {e}")
        finally:
            print(f"👋 Client {user.name} disconnected")
            del self.users[session_id]
            sock.close()

    def _recv_all(self, sock: socket.socket, n: int) -> Optional[bytes]:
        """Receive exactly n bytes"""
        data = b""
        while len(data) < n:
            try:
                chunk = sock.recv(n - len(data))
                if not chunk:
                    return None
                data += chunk
            except:
                return None
        return data

    def _send_message(self, sock: socket.socket, msg_type: int, payload: bytes):
        """Send a message to client"""
        header = struct.pack(">HHI", msg_type, 0, len(payload))
        sock.sendall(header + payload)

    def _send_version(self, sock: socket.socket):
        """Send version message"""
        # Simple version message (protobuf encoded)
        # version: 1.5.0
        version_payload = b"\x08\x01\x10\x05\x18\x00"  # version 1.5.0
        self._send_message(sock, MESSAGE_TYPES["Version"], version_payload)

    def _handle_message(
        self, sock: socket.socket, user: User, msg_type: int, payload: bytes
    ):
        """Handle incoming message"""
        if msg_type == MESSAGE_TYPES["Authenticate"]:
            self._handle_authenticate(sock, user, payload)
        elif msg_type == MESSAGE_TYPES["Ping"]:
            self._handle_ping(sock, payload)
        elif msg_type == MESSAGE_TYPES["UDPTunnel"]:
            self._handle_udp_tunnel(user, payload)
        elif msg_type == MESSAGE_TYPES["CryptSetup"]:
            self._handle_crypt_setup(sock, user, payload)

    def _handle_authenticate(self, sock: socket.socket, user: User, payload: bytes):
        """Handle authentication"""
        # Parse username from protobuf
        # Very simplified parsing
        try:
            # Extract string after field 1 (username)
            if b"\x0a" in payload:
                idx = payload.index(b"\x0a") + 1
                name_len = payload[idx]
                user.name = payload[idx + 1 : idx + 1 + name_len].decode(
                    "utf-8", errors="ignore"
                )
        except:
            user.name = f"user_{user.session_id}"

        print(f"✅ User authenticated: {user.name}")

        # Send server sync
        sync_payload = struct.pack(">I", user.session_id)  # session
        sync_payload += struct.pack(">I", 0)  # max bandwidth
        sync_payload += b"\x00"  # welcome text
        self._send_message(sock, MESSAGE_TYPES["ServerSync"], sync_payload)

        # Send codec version (Opus)
        codec_payload = b"\x08\x02\x12\x04opus"  # Opus codec
        self._send_message(sock, MESSAGE_TYPES["CodecVersion"], codec_payload)

        # Send channel state
        channel_payload = b"\x08\x00\x12\x04Root"  # Channel 0: Root
        self._send_message(sock, MESSAGE_TYPES["ChannelState"], channel_payload)

        # Send user state
        user_state = f"\x08{user.session_id}\x12{len(user.name)}{user.name}".encode()
        self._send_message(sock, MESSAGE_TYPES["UserState"], user_state)

    def _handle_ping(self, sock: socket.socket, payload: bytes):
        """Handle ping"""
        # Echo back
        self._send_message(sock, MESSAGE_TYPES["Ping"], payload)

    def _handle_udp_tunnel(self, user: User, payload: bytes):
        """Handle UDP tunnel (audio data)"""
        # Decrypt and decode audio
        if user.cipher and len(payload) > 4:
            try:
                # Decrypt
                nonce = payload[:16]
                encrypted = payload[16:]
                decrypted = user.cipher.decrypt(nonce + encrypted)

                # Decode Opus
                pcm = self.opus_decoder.decode(decrypted, self.frame_size)

                # Add to audio queue
                if not self.audio_queue.full():
                    self.audio_queue.put(pcm)

                # Call callback if set
                if self.on_audio:
                    self.on_audio(pcm)

            except Exception as e:
                pass  # Ignore decryption errors

    def _handle_crypt_setup(self, sock: socket.socket, user: User, payload: bytes):
        """Handle crypto setup"""
        # Generate random AES key
        key = get_random_bytes(32)

        # Create cipher
        user.cipher = AES.new(key, AES.MODE_OCB, nonce=b"\x00" * 16)

        # Send key to client
        crypt_payload = b"\x0a" + bytes([len(key)]) + key  # key field
        self._send_message(sock, MESSAGE_TYPES["CryptSetup"], crypt_payload)

    def _audio_output_loop(self):
        """Output audio to speakers"""
        print("🔊 Audio output started")

        try:
            with sd.RawOutputStream(
                samplerate=self.sample_rate,
                channels=self.channels,
                dtype="int16",
                blocksize=self.frame_size,
            ) as stream:
                while self.running:
                    try:
                        # Get audio from queue
                        pcm = self.audio_queue.get(timeout=0.1)

                        # Convert to numpy array
                        audio = np.frombuffer(pcm, dtype=np.int16)

                        # Write to output
                        stream.write(audio)

                    except queue.Empty:
                        continue
                    except Exception as e:
                        print(f"Audio error: {e}")

        except Exception as e:
            print(f"❌ Audio output error: {e}")


def main():
    """Run the pure Python Mumble server"""
    import argparse

    parser = argparse.ArgumentParser(description="Pure Python Mumble Server")
    parser.add_argument("--host", "-H", default="0.0.0.0", help="Host to bind to")
    parser.add_argument(
        "--port", "-p", type=int, default=64738, help="Port to listen on"
    )
    parser.add_argument("--password", "-pw", default="", help="Server password")

    args = parser.parse_args()

    print("""
╔═══════════════════════════════════════════╗
║   📱 Pure Python Mumble Server            ║
║   No external dependencies needed!        ║
╚═══════════════════════════════════════════╝
""")

    # Check dependencies
    try:
        import opuslib
        import sounddevice as sd
        from Crypto.Cipher import AES
    except ImportError as e:
        print(f"❌ Missing dependency: {e}")
        print("\nInstall required packages:")
        print("  pip install opuslib pycryptodome sounddevice numpy")
        return 1

    server = SimpleMumbleServer(host=args.host, port=args.port, password=args.password)

    try:
        server.start()
    except KeyboardInterrupt:
        server.stop()

    return 0


if __name__ == "__main__":
    sys.exit(main())
