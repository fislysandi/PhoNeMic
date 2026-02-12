#!/usr/bin/env python3
"""
Pure Python Mumble Server - Minimal implementation for PhoneMic

No external mumble-server required! This implements just enough of the
Mumble protocol to receive audio from phone apps and route to system audio.

Requirements (install with uv):
    uv pip install -r requirements.txt

Features:
- TCP control channel with protobuf messages
- UDP voice channel with Opus codec
- Audio output to system speakers/virtual mic
- Compatible with Mumla/Mumble mobile apps
- Tailscale VPN support

Usage:
    from phonemic_server import PureMumbleServer
    server = PureMumbleServer(host="0.0.0.0", port=64738, password="")
    server.start()
"""

import asyncio
import socket
import ssl
import struct
import hashlib
import os
import sys
import time
import traceback
import tempfile
import subprocess
import ipaddress
from pathlib import Path
from dataclasses import dataclass, field
from typing import Dict, Optional, Set, Callable, List, Any
from collections import deque
import threading
import queue

# Try to import dependencies - provide helpful error if missing
try:
    from Crypto.Cipher import AES
    from Crypto.Random import get_random_bytes

    CRYPTO_AVAILABLE = True
except ImportError:
    CRYPTO_AVAILABLE = False
    print("⚠️  Warning: pycryptodome not available. Running without encryption support.")

# Try to import cryptography for OCB-AES support
try:
    from cryptography.hazmat.primitives.ciphers.aead import AESOCB3

    OCB_AVAILABLE = True
except ImportError:
    OCB_AVAILABLE = False
    print(
        "⚠️  Warning: cryptography library not available. OCB-AES decryption disabled."
    )

try:
    import opuslib

    OPUS_AVAILABLE = True
except ImportError:
    OPUS_AVAILABLE = False
    print("❌ Error: opuslib not available. Audio decoding will not work.")
    print("   Install with: uv pip install opuslib")

try:
    import sounddevice as sd
    import numpy as np

    AUDIO_AVAILABLE = True
except ImportError:
    AUDIO_AVAILABLE = False
    print("⚠️  Warning: sounddevice/numpy not available. Audio output disabled.")


# Protobuf encoding helpers
def encode_varint(value):
    """Encode integer as protobuf varint"""
    # Handle negative numbers (convert to unsigned 64-bit)
    if value < 0:
        value = value & 0xFFFFFFFFFFFFFFFF

    result = []
    while value > 127:
        result.append((value & 0x7F) | 0x80)
        value >>= 7
    result.append(value)
    return bytes(result)


def decode_varint(data, pos=0):
    """Decode protobuf varint from data"""
    result = 0
    shift = 0
    while True:
        byte = data[pos]
        result |= (byte & 0x7F) << shift
        pos += 1
        if not (byte & 0x80):
            break
        shift += 7
    return result, pos


def make_protobuf_string(field_num, text):
    """Create a protobuf string field (field number << 3 | 2 for wire type)"""
    tag = (field_num << 3) | 2  # Wire type 2 = length-delimited
    encoded_text = text.encode("utf-8")
    return bytes([tag]) + encode_varint(len(encoded_text)) + encoded_text


def make_protobuf_varint(field_num, value):
    """Create a protobuf varint field (field number << 3 | 0 for wire type)"""
    tag = (field_num << 3) | 0  # Wire type 0 = varint
    return bytes([tag]) + encode_varint(value)


def make_protobuf_bytes(field_num, data):
    """Create a protobuf bytes field"""
    tag = (field_num << 3) | 2
    return bytes([tag]) + encode_varint(len(data)) + data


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


def generate_self_signed_cert(cert_path: str, key_path: str) -> bool:
    """Generate self-signed certificate for TLS"""
    try:
        # Try using cryptography library first
        from cryptography import x509
        from cryptography.x509.oid import NameOID
        from cryptography.hazmat.primitives import hashes
        from cryptography.hazmat.primitives.asymmetric import rsa
        from cryptography.hazmat.primitives import serialization
        import datetime

        # Generate private key
        key = rsa.generate_private_key(
            public_exponent=65537,
            key_size=2048,
        )

        # Generate certificate
        subject = issuer = x509.Name(
            [
                x509.NameAttribute(NameOID.COMMON_NAME, "PhoneMic Server"),
            ]
        )

        cert = (
            x509.CertificateBuilder()
            .subject_name(subject)
            .issuer_name(issuer)
            .public_key(key.public_key())
            .serial_number(x509.random_serial_number())
            .not_valid_before(datetime.datetime.utcnow())
            .not_valid_after(datetime.datetime.utcnow() + datetime.timedelta(days=365))
            .add_extension(
                x509.SubjectAlternativeName(
                    [
                        x509.DNSName("localhost"),
                        x509.IPAddress(ipaddress.ip_address("127.0.0.1")),
                    ]
                ),
                critical=False,
            )
            .sign(key, hashes.SHA256())
        )

        # Write to files
        with open(key_path, "wb") as f:
            f.write(
                key.private_bytes(
                    encoding=serialization.Encoding.PEM,
                    format=serialization.PrivateFormat.TraditionalOpenSSL,
                    encryption_algorithm=serialization.NoEncryption(),
                )
            )

        with open(cert_path, "wb") as f:
            f.write(cert.public_bytes(serialization.Encoding.PEM))

        return True

    except ImportError:
        # Fall back to openssl command
        try:
            subprocess.run(
                [
                    "openssl",
                    "req",
                    "-x509",
                    "-newkey",
                    "rsa:2048",
                    "-keyout",
                    key_path,
                    "-out",
                    cert_path,
                    "-days",
                    "365",
                    "-nodes",
                    "-subj",
                    "/CN=PhoneMic Server",
                ],
                check=True,
                capture_output=True,
            )
            return True
        except (subprocess.CalledProcessError, FileNotFoundError):
            print(
                "❌ Failed to generate SSL certificate. Neither cryptography library nor openssl command available."
            )
            return False


@dataclass
class User:
    """Mumble user session"""

    session_id: int
    name: str = "Unknown"
    cipher: Optional[Any] = None
    decrypt_key: Optional[bytes] = None
    decrypt_nonce: bytes = field(default_factory=lambda: b"\x00" * 16)
    server_nonce: Optional[bytes] = None
    client_nonce: Optional[bytes] = None
    packet_count: int = 0
    last_ping: float = field(default_factory=time.time)
    connected: bool = False


class PureMumbleServer:
    """
    Minimal Mumble server implementation in pure Python

    Only implements what's needed to receive audio from phone and output to speakers.
    """

    def __init__(
        self,
        host: str = "0.0.0.0",
        port: int = 64738,
        password: str = "",
        debug: bool = False,
    ):
        self.host = host
        self.port = port
        self.password = password
        self.debug = debug
        self.users: Dict[int, User] = {}
        self.next_session_id = 1
        self.running = False

        # Audio settings - Mumble uses 20ms frames (960 samples at 48kHz)
        self.sample_rate = 48000
        self.channels = 1
        self.frame_duration = 20  # ms - Mumble standard
        self.frame_size = int(
            self.sample_rate * self.frame_duration / 1000
        )  # 960 samples

        # Opus decoder
        self.opus_decoder = None
        if OPUS_AVAILABLE:
            try:
                self.opus_decoder = opuslib.Decoder(self.sample_rate, self.channels)
            except Exception as e:
                print(f"⚠️  Failed to create Opus decoder: {e}")

        # Audio output queue - sized to handle network bursts without excessive latency
        # 60 packets = ~1.2 seconds of audio at 48kHz/20ms frames
        self.audio_queue = queue.Queue(maxsize=60)

        # Server socket
        self.server_socket: Optional[socket.socket] = None
        self.udp_socket: Optional[socket.socket] = None

        # SSL/TLS context
        self.ssl_context: Optional[ssl.SSLContext] = None
        self.cert_dir = Path.home() / ".config" / "phonemic"
        self.cert_path = self.cert_dir / "server.crt"
        self.key_path = self.cert_dir / "server.key"

        # Threads
        self.audio_thread: Optional[threading.Thread] = None
        self.udp_thread: Optional[threading.Thread] = None

        # Callbacks
        self.on_audio: Optional[Callable[[bytes], None]] = None

    def _cleanup_existing_processes(self):
        """Kill any existing processes using our port"""
        import subprocess
        import os
        import signal

        print("🧹 Cleaning up existing processes...")

        # Find processes using our port
        try:
            # Use lsof to find processes using the port
            result = subprocess.run(
                ["lsof", "-t", "-i", f":{self.port}"], capture_output=True, text=True
            )

            if result.returncode == 0 and result.stdout.strip():
                pids = result.stdout.strip().split("\n")
                print(f"   Found {len(pids)} process(es) using port {self.port}")

                for pid_str in pids:
                    try:
                        pid = int(pid_str)
                        # Don't kill ourselves
                        if pid != os.getpid():
                            print(f"   Killing process {pid}")
                            os.kill(pid, signal.SIGTERM)
                    except (ValueError, ProcessLookupError):
                        pass

                # Wait a moment for processes to die
                import time

                time.sleep(1)

                # Force kill any remaining
                result = subprocess.run(
                    ["lsof", "-t", "-i", f":{self.port}"],
                    capture_output=True,
                    text=True,
                )
                if result.returncode == 0 and result.stdout.strip():
                    for pid_str in result.stdout.strip().split("\n"):
                        try:
                            pid = int(pid_str)
                            if pid != os.getpid():
                                print(f"   Force killing process {pid}")
                                os.kill(pid, signal.SIGKILL)
                        except (ValueError, ProcessLookupError):
                            pass
                    time.sleep(0.5)

                print("   ✓ Cleanup complete")
            else:
                print("   ✓ No existing processes found")

        except FileNotFoundError:
            # lsof not available, try alternative method
            print("   ⚠️  lsof not available, trying alternative cleanup...")
            try:
                # Try using fuser
                subprocess.run(
                    ["fuser", "-k", f"{self.port}/tcp"],
                    capture_output=True,
                    check=False,
                )
                print("   ✓ Cleanup complete")
            except FileNotFoundError:
                print("   ⚠️  Cannot clean up automatically, please ensure port is free")

    def _setup_ssl(self) -> bool:
        """Setup SSL/TLS context and certificates"""
        # Create certificate directory
        self.cert_dir.mkdir(parents=True, exist_ok=True)

        # Generate certificate if it doesn't exist
        if not self.cert_path.exists() or not self.key_path.exists():
            print("🔐 Generating SSL certificate...")
            if not generate_self_signed_cert(str(self.cert_path), str(self.key_path)):
                print(
                    "⚠️  Warning: Failed to generate SSL certificate. TLS will be disabled."
                )
                return False
            print(f"✓ Certificate saved to {self.cert_dir}")

        # Create SSL context
        self.ssl_context = ssl.create_default_context(ssl.Purpose.CLIENT_AUTH)
        self.ssl_context.check_hostname = False
        self.ssl_context.verify_mode = (
            ssl.CERT_NONE
        )  # Mumble uses its own crypto after TLS

        try:
            self.ssl_context.load_cert_chain(str(self.cert_path), str(self.key_path))
            return True
        except ssl.SSLError as e:
            print(f"⚠️  Warning: Failed to load SSL certificate: {e}")
            return False

    def start(self):
        """Start the Mumble server"""
        print(f"🚀 Starting Pure Python Mumble Server on {self.host}:{self.port}")

        # Clean up any existing processes using our port
        self._cleanup_existing_processes()

        self.running = True

        # Setup SSL/TLS
        self._setup_ssl()

        # Start audio output thread
        if AUDIO_AVAILABLE:
            self.audio_thread = threading.Thread(
                target=self._audio_output_loop, daemon=True
            )
            self.audio_thread.start()

        # Start UDP listener thread
        self.udp_thread = threading.Thread(
            target=self._udp_listener_thread, daemon=True
        )
        self.udp_thread.start()

        # Start TCP server
        self.server_socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        self.server_socket.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        self.server_socket.bind((self.host, self.port))
        self.server_socket.listen(5)

        print(f"✅ Server listening on TCP and UDP port {self.port}")
        print(f"🔒 TLS encryption enabled")
        print(f"📱 Connect your phone to {self.host}:{self.port}")
        if self.password:
            print(f"🔑 Password: {self.password}")

        # Accept connections
        try:
            while self.running:
                self.server_socket.settimeout(1.0)
                try:
                    client_sock, addr = self.server_socket.accept()
                    print(f"📞 New connection from {addr}")

                    # Wrap with SSL if available
                    if self.ssl_context:
                        try:
                            ssl_sock = self.ssl_context.wrap_socket(
                                client_sock,
                                server_side=True,
                                do_handshake_on_connect=True,
                            )
                            print(f"🔒 TLS handshake successful with {addr}")
                            # Set timeout on SSL socket to prevent indefinite blocking
                            ssl_sock.settimeout(30.0)  # 30 second timeout
                            client_sock = ssl_sock
                        except ssl.SSLError as e:
                            print(f"❌ TLS handshake failed for {addr}: {e}")
                            client_sock.close()
                            continue

                    client_thread = threading.Thread(
                        target=self._handle_client,
                        args=(client_sock, addr),
                        daemon=True,
                    )
                    client_thread.start()
                except socket.timeout:
                    continue
        except KeyboardInterrupt:
            print("\n🛑 Shutting down...")
        finally:
            self.stop()

    def stop(self):
        """Stop the server gracefully"""
        self.running = False

        # Clear audio queue to prevent underrun warnings during shutdown
        try:
            while not self.audio_queue.empty():
                self.audio_queue.get_nowait()
        except:
            pass

        if self.server_socket:
            self.server_socket.close()
        if self.udp_socket:
            self.udp_socket.close()

        # Wait for threads
        if self.audio_thread and self.audio_thread.is_alive():
            self.audio_thread.join(timeout=2)
        if self.udp_thread and self.udp_thread.is_alive():
            self.udp_thread.join(timeout=2)

        print("✅ Server stopped")

    def _handle_client(self, sock: socket.socket, addr: tuple):
        """Handle a client connection"""
        # Set socket timeout - use longer timeout for mobile clients
        # Mobile clients may have intermittent connectivity
        sock.settimeout(60.0)  # 60 second timeout

        session_id = self.next_session_id
        self.next_session_id += 1

        user = User(session_id=session_id, name=f"user_{session_id}")
        self.users[session_id] = user

        try:
            # Send version
            print(f"📤 Sending Version to {addr}")
            self._send_version(sock)

            # Handle messages
            message_count = 0
            while self.running:
                message_count += 1
                print(f"📥 [{user.name}] Waiting for message #{message_count}...")

                # Read message header (6 bytes: type[2] + reserved[0] + length[4])
                header = self._recv_all(sock, 6)
                if not header:
                    print(f"   No header received (timeout or disconnect)")
                    break

                msg_type = struct.unpack(">H", header[:2])[0]
                msg_len = struct.unpack(">I", header[2:6])[0]

                msg_names = {
                    0: "Version",
                    1: "UDPTunnel",
                    2: "Authenticate",
                    3: "Ping",
                    4: "Reject",
                    5: "ServerSync",
                    6: "ChannelRemove",
                    7: "ChannelState",
                    8: "UserRemove",
                    9: "UserState",
                    15: "CryptSetup",
                    21: "CodecVersion",
                }
                msg_name = msg_names.get(msg_type, f"Type{msg_type}")

                print(f"   Received {msg_name} (type={msg_type}, len={msg_len})")

                # Read message payload
                if msg_len > 0:
                    payload = self._recv_all(sock, msg_len)
                    if not payload:
                        print(f"   Failed to read payload")
                        break
                else:
                    payload = b""

                # Handle message
                try:
                    self._handle_message(sock, user, msg_type, payload)
                    print(f"   ✓ Handled {msg_name}")
                except Exception as e:
                    print(f"   ❌ Error handling {msg_name}: {e}")
                    import traceback

                    traceback.print_exc()

        except Exception as e:
            print(f"❌ Client error: {e}")
            import traceback

            traceback.print_exc()
        finally:
            print(
                f"👋 Client {user.name} disconnected (handled {message_count} messages)"
            )
            user.connected = False
            if session_id in self.users:
                del self.users[session_id]
            try:
                sock.close()
            except:
                pass

    def _recv_all(self, sock: socket.socket, n: int) -> Optional[bytes]:
        """Receive exactly n bytes with timeout handling"""
        data = b""
        # Use a longer timeout to prevent premature disconnections
        sock.settimeout(30.0)  # 30 second timeout per read operation

        while len(data) < n:
            try:
                chunk = sock.recv(n - len(data))
                if not chunk:
                    print(f"   ⚠️  Connection closed by peer (received 0 bytes)")
                    return None
                data += chunk
            except socket.timeout:
                # Timeout - this is expected for long-lived connections
                # Return what we have or None if empty
                if len(data) == 0:
                    return None
                return data
            except (ssl.SSLError, ConnectionResetError, BrokenPipeError) as e:
                # Connection closed or SSL error
                print(f"   ⚠️  Connection error: {e}")
                return None
            except Exception as e:
                print(f"   ⚠️  Receive error: {e}")
                return None

        return data

    def _send_message(self, sock: socket.socket, msg_type: int, payload: bytes):
        """Send a message to client"""
        # Mumble message format: type (2 bytes) + length (4 bytes) + payload
        header = struct.pack(">H", msg_type) + struct.pack(">I", len(payload))
        try:
            sock.sendall(header + payload)
        except:
            pass

    def _send_version(self, sock: socket.socket):
        """Send version message with proper protobuf encoding"""
        # Version message fields:
        # 1: version (uint32) - encoded as varint with version << 16 | minor << 8 | patch
        # 2: release (string)
        # 3: os (string)
        # 4: os_version (string)
        # 5: version_v2 (uint64) - NEW: required field

        version_v1 = (1 << 16) | (5 << 8) | 0  # 1.5.0
        version_v2 = (1 << 48) | (5 << 32) | (0 << 16)  # version_v2 format

        payload = make_protobuf_varint(1, version_v1)
        payload += make_protobuf_string(2, "PhoneMic Server 1.0")
        payload += make_protobuf_string(3, "Linux")
        payload += make_protobuf_string(4, "Python 3.x")
        payload += make_protobuf_varint(5, version_v2)  # Add version_v2

        self._send_message(sock, MESSAGE_TYPES["Version"], payload)

    def _handle_permission_query(self, sock: socket.socket, payload: bytes):
        """Handle PermissionQuery and respond with permissions"""
        # Parse channel_id from payload
        channel_id = 0
        pos = 0
        while pos < len(payload):
            tag = payload[pos]
            pos += 1
            field_num = tag >> 3
            wire_type = tag & 0x07

            if wire_type == 0:  # Varint
                value, pos = decode_varint(payload, pos)
                if field_num == 1:
                    channel_id = value

        # Send PermissionQuery response
        perm_payload = make_protobuf_varint(1, channel_id)
        perm_payload += make_protobuf_varint(2, 0xF8FF)  # Full permissions
        self._send_message(sock, MESSAGE_TYPES["PermissionQuery"], perm_payload)

    def _handle_message(
        self, sock: socket.socket, user: User, msg_type: int, payload: bytes
    ):
        """Handle incoming message"""
        if msg_type == MESSAGE_TYPES["Version"]:
            # Client sending their version info, acknowledge but ignore
            pass
        elif msg_type == MESSAGE_TYPES["Authenticate"]:
            self._handle_authenticate(sock, user, payload)
        elif msg_type == MESSAGE_TYPES["Ping"]:
            self._handle_ping(sock, payload)
        elif msg_type == MESSAGE_TYPES["UDPTunnel"]:
            self._handle_udp_tunnel(user, payload)
        elif msg_type == MESSAGE_TYPES["CryptSetup"]:
            # Client may send CryptSetup acknowledgment, ignore it
            pass
        elif msg_type == MESSAGE_TYPES["UserState"]:
            # Client updating their state (mute/deaf/etc), acknowledge
            pass
        elif msg_type == MESSAGE_TYPES["ChannelState"]:
            # Client querying channel state, ignore
            pass
        elif msg_type == MESSAGE_TYPES["PermissionQuery"]:
            # Client querying permissions, send response with full permissions
            self._handle_permission_query(sock, payload)
        elif msg_type == MESSAGE_TYPES["RequestBlob"]:
            # Client requesting blob data, ignore
            pass
        elif msg_type == 26:  # UserStats (optional)
            pass
        else:
            # Unknown message type, log it for debugging
            print(f"   ⚠️  Unknown message type: {msg_type}")

    def _handle_authenticate(self, sock: socket.socket, user: User, payload: bytes):
        """Handle authentication with proper protobuf parsing"""
        try:
            # Parse Authenticate message fields:
            # 1: username (string)
            # 2: password (string)
            # 3: tokens (repeated string) - optional
            # 4: celt_versions (repeated int32) - optional
            # 5: opus (bool) - optional, should be true

            pos = 0
            username = ""
            password = ""

            while pos < len(payload):
                tag = payload[pos]
                pos += 1
                field_num = tag >> 3
                wire_type = tag & 0x07

                if wire_type == 0:  # Varint
                    value, pos = decode_varint(payload, pos)
                    if field_num == 5:  # opus
                        print(f"   Client Opus support: {bool(value)}")
                elif wire_type == 2:  # Length-delimited (string/bytes)
                    length, pos = decode_varint(payload, pos)
                    data = payload[pos : pos + length]
                    pos += length

                    if field_num == 1:  # username
                        username = data.decode("utf-8", errors="ignore")
                    elif field_num == 2:  # password
                        password = data.decode("utf-8", errors="ignore")

            if username:
                user.name = username

            # Check password
            if self.password and password != self.password:
                print(f"   ⚠️ Password mismatch for {user.name}")
                # Could send Reject message here
            else:
                print(f"   Password accepted")

        except Exception as e:
            print(f"   ⚠️ Error parsing auth: {e}")
            user.name = f"user_{user.session_id}"

        # CORRECT order per protocol spec:
        user.connected = True
        print(f"✅ User authenticated: {user.name}")

        # 1. CryptSetup first (enables UDP)
        self._send_crypt_setup(sock, user)

        # 2. Codec version
        self._send_codec_version(sock)

        # 3. Channel states
        self._send_channel_state(sock)

        # 4. PermissionQuery - CRITICAL: Must come before UserState
        self._send_permission_query(sock)

        # 5. UserState for connecting user
        self._send_user_state(sock, user)

        # 6. ServerSync signals end of sync
        self._send_server_sync(sock, user)

        # 7. ServerConfig
        self._send_server_config(sock)

        # 8. SuggestConfig (optional)
        self._send_suggest_config(sock)

    def _send_server_sync(self, sock: socket.socket, user: User):
        """Send server sync with proper protobuf"""
        # ServerSync fields:
        # 1: session (uint32)
        # 2: max_bandwidth (uint32)
        # 3: welcome_text (string)
        # 4: permissions (uint64) - REQUIRED! Fixes "null" error

        payload = make_protobuf_varint(1, user.session_id)
        payload += make_protobuf_varint(2, 128000)  # 128kbps max bandwidth
        payload += make_protobuf_string(3, "Welcome to PhoneMic!")
        # ADD THIS LINE - permissions field (required!)
        payload += make_protobuf_varint(4, 0xF8FF)  # Full permissions

        self._send_message(sock, MESSAGE_TYPES["ServerSync"], payload)

    def _send_codec_version(self, sock: socket.socket):
        """Send codec version (Opus)"""
        # CodecVersion fields:
        # 1: alpha (int32) - codec preference
        # 2: beta (int32) - codec preference
        # 3: prefer_alpha (bool)
        # 4: opus (bool) - Opus supported

        # Use 0 to disable CELT (not negative numbers!)
        payload = make_protobuf_varint(1, 0)  # alpha = 0 (disabled)
        payload += make_protobuf_varint(2, 0)  # beta = 0 (disabled)
        payload += make_protobuf_varint(3, 0)  # prefer_alpha = false
        payload += make_protobuf_varint(4, 1)  # opus = true

        self._send_message(sock, MESSAGE_TYPES["CodecVersion"], payload)

    def _send_channel_state(self, sock: socket.socket):
        """Send channel state"""
        # ChannelState fields:
        # 1: channel_id (uint32)
        # 2: parent (uint32) - optional
        # 3: name (string)
        # 4: links (repeated uint32) - optional
        # 5: description (string) - optional
        # 6: links_add (repeated uint32) - optional
        # 7: links_remove (repeated uint32) - optional
        # 8: temporary (bool) - optional
        # 9: position (int32) - optional
        # 10: description_hash (bytes) - optional
        # 11: max_users (uint32) - optional

        payload = make_protobuf_varint(1, 0)  # channel_id = 0 (Root)
        payload += make_protobuf_string(3, "Root")
        payload += make_protobuf_varint(9, 0)  # position = 0

        self._send_message(sock, MESSAGE_TYPES["ChannelState"], payload)

    def _send_user_state(self, sock: socket.socket, user: User):
        """Send user state"""
        # UserState fields:
        # 1: session (uint32)
        # 2: actor (uint32) - optional
        # 3: name (string)
        # 4: user_id (uint32) - optional
        # 5: channel_id (uint32)
        # 6: mute (bool) - optional
        # 7: deaf (bool) - optional
        # 8: suppress (bool) - optional
        # 9: self_mute (bool) - optional
        # 10: self_deaf (bool) - optional
        # 11: texture (bytes) - optional
        # 12: plugin_context (bytes) - optional
        # 13: plugin_identity (string) - optional
        # 14: comment (string) - optional
        # 15: hash (string) - optional
        # 16: comment_hash (bytes) - optional
        # 17: texture_hash (bytes) - optional
        # 18: priority_speaker (bool) - optional
        # 19: recording (bool) - optional

        payload = make_protobuf_varint(1, user.session_id)
        payload += make_protobuf_string(3, user.name)
        payload += make_protobuf_varint(5, 0)  # channel_id = 0 (Root)
        payload += make_protobuf_varint(6, 0)  # mute = false
        payload += make_protobuf_varint(7, 0)  # deaf = false

        self._send_message(sock, MESSAGE_TYPES["UserState"], payload)

    def _send_server_config(self, sock: socket.socket):
        """Send server configuration"""
        # ServerConfig fields:
        # 1: max_bandwidth (uint32) - max bandwidth per user
        # 2: welcome_text (string) - server welcome message
        # 3: allow_html (bool) - allow HTML in messages
        # 4: max_users (uint32) - max users allowed
        # 5: recording_allowed (bool) - allow recording

        payload = make_protobuf_varint(1, 128000)  # 128kbps bandwidth
        payload += make_protobuf_string(2, "Welcome to PhoneMic!")
        payload += make_protobuf_varint(3, 0)  # allow_html = false
        payload += make_protobuf_varint(4, 10)  # max_users = 10
        payload += make_protobuf_varint(5, 1)  # recording_allowed = true

        self._send_message(sock, MESSAGE_TYPES["ServerConfig"], payload)
        print(f"   ✓ ServerConfig sent")

    def _send_permission_query(self, sock: socket.socket):
        """Send permission query response"""
        # PermissionQuery fields:
        # 1: channel_id (uint32)
        # 2: permissions (uint64)
        # 3: flush (bool)

        payload = make_protobuf_varint(1, 0)  # channel_id = 0 (Root)
        payload += make_protobuf_varint(2, 0xF8FF)  # Full permissions
        payload += make_protobuf_varint(3, 1)  # flush = true

        self._send_message(sock, MESSAGE_TYPES["PermissionQuery"], payload)
        print(f"   ✓ PermissionQuery sent")

    def _send_suggest_config(self, sock: socket.socket):
        """Send suggested configuration"""
        payload = make_protobuf_varint(1, (1 << 16) | (5 << 8) | 0)  # version 1.5.0
        payload += make_protobuf_varint(2, 0)  # positional = false
        payload += make_protobuf_varint(3, 0)  # push_to_talk = false

        self._send_message(sock, MESSAGE_TYPES["SuggestConfig"], payload)
        print(f"   ✓ SuggestConfig sent")

    def _handle_ping(self, sock: socket.socket, payload: bytes):
        """Handle ping - must respond to keep connection alive"""
        # Parse ping to see what client is asking
        try:
            # Ping fields (protobuf):
            # 1: timestamp (uint64) - unix timestamp in microseconds
            # 2: good (uint32) - good packets received (optional)
            # 3: late (uint32) - late packets (optional)
            # 4: lost (uint32) - lost packets (optional)
            # 5: resync (uint32) - resync count (optional)

            pos = 0
            timestamp = 0
            good = 0
            late = 0
            lost = 0
            resync = 0

            while pos < len(payload):
                tag = payload[pos]
                pos += 1
                field_num = tag >> 3
                wire_type = tag & 0x07

                if wire_type == 0:  # Varint
                    value, pos = decode_varint(payload, pos)
                    if field_num == 1:
                        timestamp = value
                    elif field_num == 2:
                        good = value
                    elif field_num == 3:
                        late = value
                    elif field_num == 4:
                        lost = value
                    elif field_num == 5:
                        resync = value

            # Send pong with timestamp and stats
            # Server should respond with same timestamp to measure latency
            import time

            pong_payload = make_protobuf_varint(1, timestamp)  # Same timestamp back

            self._send_message(sock, MESSAGE_TYPES["Ping"], pong_payload)

        except Exception as e:
            # Fallback: echo back original
            print(f"   ⚠️  Ping parse error: {e}, echoing back")
            self._send_message(sock, MESSAGE_TYPES["Ping"], payload)

    def _handle_udp_tunnel(self, user: User, payload: bytes):
        """Handle UDP tunnel (audio data)"""
        # This handles audio sent over TCP tunnel (UDPTunnel message)
        # For UDP audio, see _udp_listener_thread
        if not self.opus_decoder or len(payload) < 4:
            return

        try:
            # Parse sequence number from beginning of payload
            # Mumble UDP tunnel format: [varint session] [varint sequence] [encrypted audio]
            pos = 0

            # Parse session ID (skip it since we know the user)
            session, pos = decode_varint(payload, pos)

            # Parse sequence number
            seq, pos = decode_varint(payload, pos)

            # Rest is encrypted audio
            encrypted_audio = payload[pos:]

            # Try to decrypt
            audio_data = self._decrypt_audio(user, encrypted_audio, seq)

            if audio_data is None:
                # Decryption failed, try raw (might be unencrypted)
                audio_data = encrypted_audio

            # Decode Opus
            pcm = None
            for frame_size in [self.frame_size, 960, 480, 1920]:
                try:
                    pcm = self.opus_decoder.decode(audio_data, frame_size)
                    if pcm and len(pcm) > 0:
                        break
                except:
                    continue

            if pcm and len(pcm) > 0:
                # Validate frame size - accept variable Opus output sizes
                # Opus can output 120-5760 samples (2.5ms to 60ms at 48kHz)
                # At 48kHz mono with int16: 240 bytes (2.5ms) to 11520 bytes (60ms)
                min_expected = 240  # 120 samples * 2 bytes (2.5ms at 48kHz mono)
                max_expected = 11520  # 5760 samples * 2 bytes (60ms at 48kHz mono)

                if len(pcm) < min_expected or len(pcm) > max_expected:
                    # Silently reject obviously wrong sizes (corrupted data)
                    # Track frame size issues without spamming console
                    if not hasattr(self, "_frame_size_warning_count"):
                        self._frame_size_warning_count = 0
                    self._frame_size_warning_count += 1
                    if self._frame_size_warning_count <= 3:
                        print(
                            f"   ⚠️  Frame size out of range: {len(pcm)} bytes (limit: {min_expected}-{max_expected})"
                        )
                    elif self._frame_size_warning_count == 4:
                        print("   ⚠️  Frame size warnings suppressed (check decoder)")
                    return

                # Log frame size normalization once per session to avoid spam
                if len(pcm) != self.frame_size * 2:
                    if not hasattr(self, "_frame_size_logged"):
                        print(
                            f"   ℹ️  Audio frame size varies: {len(pcm)} bytes (expected: {self.frame_size * 2})"
                        )
                        self._frame_size_logged = True

                if not self.audio_queue.full():
                    self.audio_queue.put(pcm)
                if self.on_audio:
                    self.on_audio(pcm)

        except Exception as e:
            # Ignore decode errors
            pass

    def _send_crypt_setup(self, sock: socket.socket, user: User):
        """Send crypto setup to enable UDP audio"""
        if not CRYPTO_AVAILABLE:
            return

        print(f"   🔐 Setting up encryption...")

        # Generate 16-byte key for AES-128 (OCB mode)
        key = get_random_bytes(16)
        user.decrypt_key = key

        # Generate 16-byte nonces for OCB mode
        server_nonce = get_random_bytes(16)
        client_nonce = get_random_bytes(16)

        # Store nonces for decryption
        user.server_nonce = server_nonce
        user.client_nonce = client_nonce

        # Send CryptSetup message
        # Field 1: key (16 bytes)
        # Field 2: client_nonce (16 bytes) - client uses this to decrypt
        # Field 3: server_nonce (16 bytes) - server uses this to decrypt
        crypt_payload = make_protobuf_bytes(1, key)
        crypt_payload += make_protobuf_bytes(2, client_nonce)
        crypt_payload += make_protobuf_bytes(3, server_nonce)

        self._send_message(sock, MESSAGE_TYPES["CryptSetup"], crypt_payload)
        print(
            f"   ✓ CryptSetup sent (key: {len(key)} bytes, nonces: {len(server_nonce)} bytes)"
        )

    def _decrypt_audio(
        self, user: User, encrypted_data: bytes, sequence: int
    ) -> Optional[bytes]:
        """Decrypt audio using OCB-AES128"""
        if not OCB_AVAILABLE or not user.decrypt_key or not user.server_nonce:
            return None

        try:
            # Create OCB cipher with the key
            cipher = AESOCB3(user.decrypt_key)

            # Create nonce by XORing server_nonce with sequence number
            # Mumble uses the nonce as: server_nonce ^ sequence
            nonce = bytearray(user.server_nonce)
            seq_bytes = sequence.to_bytes(16, "big")
            for i in range(16):
                nonce[i] ^= seq_bytes[i]

            # Try to decrypt
            # OCB3 decrypt takes: nonce, data, associated_data (optional)
            decrypted = cipher.decrypt(bytes(nonce), encrypted_data, None)
            return decrypted

        except Exception as e:
            # Decryption failed
            return None

    def _udp_listener_thread(self):
        """Listen for UDP audio packets"""
        self.udp_socket = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        self.udp_socket.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        self.udp_socket.bind((self.host, self.port))
        self.udp_socket.settimeout(1.0)

        print("🎵 UDP listener started")

        while self.running:
            try:
                data, addr = self.udp_socket.recvfrom(1024)
                self._process_udp_packet(data, addr)
            except socket.timeout:
                continue
            except Exception as e:
                if self.running:
                    print(f"UDP error: {e}")

    def _process_udp_packet(self, data: bytes, addr: tuple):
        """Process incoming UDP audio packet"""
        if not self.opus_decoder or len(data) < 4:
            return

        # Parse header
        header = data[0]
        packet_type = (header >> 5) & 0x07  # Top 3 bits

        if packet_type == 1:  # Ping packet
            return

        # Parse session ID (varint)
        try:
            session, pos = decode_varint(data, 1)
        except:
            return

        # Find user by session ID
        user = self.users.get(session)
        if not user or not user.connected:
            return

        # Parse sequence number (varint)
        try:
            seq, pos = decode_varint(data, pos)
        except:
            return

        # Get encrypted audio
        encrypted_audio = data[pos:]

        # Decrypt
        audio_data = self._decrypt_audio(user, encrypted_audio, seq)
        if audio_data is None:
            # Failed to decrypt, try raw
            audio_data = encrypted_audio

        # Decode and play
        try:
            pcm = self.opus_decoder.decode(audio_data, self.frame_size)
            if pcm and len(pcm) > 0:
                # Validate frame size - accept variable Opus output sizes
                # Opus can output 120-5760 samples (2.5ms to 60ms at 48kHz)
                # At 48kHz mono with int16: 240 bytes (2.5ms) to 11520 bytes (60ms)
                min_expected = 240  # 120 samples * 2 bytes (2.5ms at 48kHz mono)
                max_expected = 11520  # 5760 samples * 2 bytes (60ms at 48kHz mono)

                if len(pcm) < min_expected or len(pcm) > max_expected:
                    # Silently reject obviously wrong sizes (corrupted data)
                    # Track frame size issues without spamming console
                    if not hasattr(self, "_frame_size_warning_count"):
                        self._frame_size_warning_count = 0
                    self._frame_size_warning_count += 1
                    if self._frame_size_warning_count <= 3:
                        print(
                            f"   ⚠️  Frame size out of range: {len(pcm)} bytes (limit: {min_expected}-{max_expected})"
                        )
                    elif self._frame_size_warning_count == 4:
                        print("   ⚠️  Frame size warnings suppressed (check decoder)")
                    return

                # Log frame size normalization once per session to avoid spam
                if len(pcm) != self.frame_size * 2:
                    if not hasattr(self, "_frame_size_logged"):
                        print(
                            f"   ℹ️  Audio frame size varies: {len(pcm)} bytes (expected: {self.frame_size * 2})"
                        )
                        self._frame_size_logged = True

                if not self.audio_queue.full():
                    self.audio_queue.put(pcm)
                if self.on_audio:
                    self.on_audio(pcm)
        except:
            pass

    def _find_virtual_mic_device(self):
        """Find the virtual microphone device index"""
        try:
            devices = sd.query_devices()

            # Look for devices matching our virtual mic
            for i, device in enumerate(devices):
                name = device["name"].lower()
                if any(
                    pattern in name
                    for pattern in ["phonemic", "phone", "mic", "virtual", "null"]
                ):
                    if device["max_output_channels"] > 0:
                        print(f"   Found virtual mic device: {i} - {device['name']}")
                        return i

            # Fallback: use pulse device
            for i, device in enumerate(devices):
                if (
                    "pulse" in device["name"].lower()
                    and device["max_output_channels"] > 0
                ):
                    print(f"   Using PulseAudio device: {i} - {device['name']}")
                    return i

            print("   ⚠️ Virtual mic not found, using default output")
            return None
        except Exception as e:
            print(f"   ⚠️ Device detection error: {e}")
            return None

    def _audio_output_loop(self):
        """Output audio to virtual mic (or speakers in debug mode)"""
        if not AUDIO_AVAILABLE or not self.opus_decoder:
            print("⚠️  Audio output not available")
            return

        try:
            # Use frame_size buffer (20ms) - Opus outputs 960 samples per frame
            buffer_size = self.frame_size  # 960 samples (20ms)

            # Determine output device
            if self.debug:
                print("🔊 Debug mode: Audio output to speakers")
                device = None
            else:
                print("🎤 Audio output to virtual microphone")
                device = self._find_virtual_mic_device()

            with sd.OutputStream(
                samplerate=self.sample_rate,
                channels=self.channels,
                dtype="int16",
                blocksize=buffer_size,
                latency="high",  # High latency for more ALSA buffering
                device=device,
            ) as stream:
                if self.debug:
                    print(
                        f"   Debug audio: {self.sample_rate}Hz, buffer={buffer_size} samples -> Speakers"
                    )
                else:
                    print(
                        f"   Virtual mic audio: {self.sample_rate}Hz, buffer={buffer_size} samples -> PhoneMic"
                    )

                # Improved buffering to prevent underruns
                # Jitter buffer: holds packets to smooth out network variations
                jitter_buffer = []
                jitter_buffer_start = (
                    20  # Packets needed to start playback (higher = more stable)
                )
                jitter_buffer_min = 3  # Packets needed to keep playing (hysteresis)
                jitter_buffer_max = 30  # Maximum packets to prevent excessive latency
                playback_started = False
                underrun_count = 0
                underrun_logged = False
                last_audio = None
                stopping = False  # Flag for graceful shutdown

                while self.running:
                    try:
                        # Check if we're stopping or have no connected clients
                        connected_users = sum(
                            1 for u in self.users.values() if u.connected
                        )
                        if connected_users == 0 and playback_started:
                            # Client disconnected, stop gracefully without underrun warnings
                            stopping = True
                            playback_started = False
                            jitter_buffer.clear()
                            underrun_count = 0
                            underrun_logged = False
                            continue

                        # Get audio from queue (longer timeout for better tolerance)
                        pcm = self.audio_queue.get(timeout=0.3)

                        # Convert to numpy array
                        audio = np.frombuffer(pcm, dtype=np.int16)

                        if len(audio) > 0:
                            # Store for underrun recovery
                            last_audio = audio

                            # Add to jitter buffer
                            jitter_buffer.append(audio)

                            # Limit buffer size to prevent excessive latency
                            if len(jitter_buffer) > jitter_buffer_max:
                                # Drop oldest packets to maintain target latency
                                dropped = len(jitter_buffer) - jitter_buffer_start
                                jitter_buffer = jitter_buffer[dropped:]
                                if not underrun_logged:
                                    print(
                                        f"   ⚠️  Jitter buffer overflow, dropped {dropped} packets"
                                    )

                            # Start playback once we have enough buffered (hysteresis)
                            if (
                                not playback_started
                                and len(jitter_buffer) >= jitter_buffer_start
                            ):
                                playback_started = True
                                print(
                                    f"   🎵 Audio playback started (buffer: {len(jitter_buffer)} packets)"
                                )
                                underrun_count = 0
                                underrun_logged = False

                            # Play audio if we're started
                            if playback_started:
                                # Play one frame from buffer
                                frame = jitter_buffer.pop(0)
                                stream.write(frame)

                    except queue.Empty:
                        if playback_started:
                            # Check if we have buffered audio to play
                            if len(jitter_buffer) > 0:
                                # Play from buffer
                                frame = jitter_buffer.pop(0)
                                stream.write(frame)
                                # Reset underrun count on successful playback
                                if underrun_count > 0:
                                    underrun_count = max(0, underrun_count - 1)
                            else:
                                # Check if we're stopping or no clients - skip underrun warnings
                                connected_users = sum(
                                    1 for u in self.users.values() if u.connected
                                )
                                if stopping or connected_users == 0:
                                    # Graceful shutdown - no warnings
                                    playback_started = False
                                    underrun_count = 0
                                    underrun_logged = False
                                    last_audio = None
                                    stopping = False
                                    continue

                                # Underrun: no audio available
                                underrun_count += 1
                                if not underrun_logged and underrun_count == 1:
                                    print(f"   ⚠️  Audio underrun detected")
                                    underrun_logged = True

                                # Try to recover: insert silence or repeat last frame
                                if last_audio is not None and underrun_count < 5:
                                    # Repeat last frame for short gaps (up to 100ms)
                                    stream.write(last_audio)
                                else:
                                    # Insert silence for longer gaps
                                    silence = np.zeros(buffer_size, dtype=np.int16)
                                    stream.write(silence)

                                # Reset playback only if underrun persists (hysteresis)
                                # Must drop below minimum buffer threshold for reset
                                if (
                                    underrun_count > 5
                                ):  # ~1.5s of continuous underrun (faster reset)
                                    if len(jitter_buffer) < jitter_buffer_min:
                                        print(
                                            f"   🔄 Resetting playback buffer (underrun: {underrun_count})"
                                        )
                                        playback_started = False
                                        underrun_count = 0
                                        underrun_logged = False
                                        last_audio = None
                    except Exception as e:
                        print(f"Audio write error: {e}")

        except Exception as e:
            print(f"❌ Audio output error: {e}")


def main():
    """Run the pure Python Mumble server standalone"""
    import argparse

    parser = argparse.ArgumentParser(
        description="Pure Python Mumble Server for PhoneMic",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
Examples:
  %(prog)s                    # Start with defaults
  %(prog)s -p 5000           # Use custom port
  %(prog)s --password secret # Set password

Setup with uv:
  uv pip install -r requirements.txt
  %(prog)s
        """,
    )
    parser.add_argument("--host", "-H", default="0.0.0.0", help="Host to bind to")
    parser.add_argument(
        "--port", "-p", type=int, default=64738, help="Port to listen on"
    )
    parser.add_argument("--password", "-pw", default="", help="Server password")
    parser.add_argument(
        "--debug",
        "-d",
        action="store_true",
        help="Debug mode: output audio to speakers instead of virtual mic",
    )

    args = parser.parse_args()

    print("""
╔═══════════════════════════════════════════╗
║   📱 Pure Python Mumble Server            ║
║   No external dependencies needed!        ║
╚═══════════════════════════════════════════╝
""")

    # Check dependencies
    if not OPUS_AVAILABLE:
        print("❌ opuslib is required but not installed.")
        print("   Install with: uv pip install opuslib")
        return 1

    if not AUDIO_AVAILABLE:
        print("⚠️  Warning: sounddevice/numpy not available.")
        print("   Audio output disabled.")

    server = PureMumbleServer(
        host=args.host, port=args.port, password=args.password, debug=args.debug
    )

    try:
        server.start()
    except KeyboardInterrupt:
        server.stop()

    return 0


if __name__ == "__main__":
    sys.exit(main())
