#!/usr/bin/env python3
"""
PhoneMic Audio Debug & Test Tool

This script simulates a Mumble client and tests the PhoneMic server,
providing detailed diagnostics about the connection and audio flow.

Usage:
    uv run python debug_simulator.py [server_ip] [port]

Example:
    uv run python debug_simulator.py 127.0.0.1 64738
"""

import socket
import ssl
import struct
import sys
import time
import threading
import queue
import os

# Configuration
DEFAULT_SERVER = "127.0.0.1"
DEFAULT_PORT = 64738
PASSWORD = "mysecret"
USERNAME = "DebugClient"

# Message types
MSG_VERSION = 0
MSG_UDPTUNNEL = 1
MSG_AUTHENTICATE = 2
MSG_PING = 3
MSG_SERVERSYNC = 5
MSG_CHANNELSTATE = 7
MSG_USERSTATE = 9
MSG_CRYPTSETUP = 15
MSG_CODECVERSION = 21


class Colors:
    HEADER = "\033[95m"
    BLUE = "\033[94m"
    CYAN = "\033[96m"
    GREEN = "\033[92m"
    WARNING = "\033[93m"
    FAIL = "\033[91m"
    ENDC = "\033[0m"
    BOLD = "\033[1m"


def log(msg, color=""):
    """Print colored log message"""
    print(f"{color}{msg}{Colors.ENDC}")


def encode_varint(value):
    """Encode integer as protobuf varint"""
    if value < 0:
        value = value & 0xFFFFFFFFFFFFFFFF
    result = []
    while value > 127:
        result.append((value & 0x7F) | 0x80)
        value >>= 7
    result.append(value)
    return bytes(result)


def decode_varint(data, pos=0):
    """Decode protobuf varint"""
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


def make_string(field_num, text):
    """Create protobuf string field"""
    tag = (field_num << 3) | 2
    encoded = text.encode("utf-8")
    return bytes([tag]) + encode_varint(len(encoded)) + encoded


def make_varint(field_num, value):
    """Create protobuf varint field"""
    tag = (field_num << 3) | 0
    return bytes([tag]) + encode_varint(value)


def parse_protobuf(data):
    """Parse protobuf message into fields"""
    fields = {}
    pos = 0

    while pos < len(data):
        if pos >= len(data):
            break

        tag = data[pos]
        pos += 1
        field_num = tag >> 3
        wire_type = tag & 0x07

        try:
            if wire_type == 0:  # Varint
                value, pos = decode_varint(data, pos)
                fields[field_num] = value
            elif wire_type == 2:  # Length-delimited
                length, pos = decode_varint(data, pos)
                if pos + length <= len(data):
                    fields[field_num] = data[pos : pos + length]
                    pos += length
                else:
                    break
            else:
                break
        except:
            break

    return fields


def format_bytes(data, max_len=32):
    """Format bytes for display"""
    if len(data) > max_len:
        return f"{data[:max_len].hex()}... ({len(data)} bytes)"
    return data.hex()


class MumbleDebugClient:
    """Debug client that connects and analyzes the PhoneMic server"""

    def __init__(self, host, port):
        self.host = host
        self.port = port
        self.sock = None
        self.ssl_sock = None
        self.session_id = None
        self.connected = False
        self.message_count = 0
        self.audio_packets = 0
        self.start_time = None

    def connect(self):
        """Connect to server"""
        log(f"\n🔍 Connecting to {self.host}:{self.port}...", Colors.CYAN)

        try:
            self.sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
            self.sock.settimeout(10.0)
            self.sock.connect((self.host, self.port))
            log("✅ TCP connected", Colors.GREEN)

            # SSL wrap
            context = ssl.create_default_context()
            context.check_hostname = False
            context.verify_mode = ssl.CERT_NONE

            self.ssl_sock = context.wrap_socket(self.sock, server_hostname=self.host)
            log(f"🔒 TLS connected (version: {self.ssl_sock.version()})", Colors.GREEN)
            log(f"   Cipher: {self.ssl_sock.cipher()[0]}")

            return True

        except Exception as e:
            log(f"❌ Connection failed: {e}", Colors.FAIL)
            return False

    def recv_message(self):
        """Receive a Mumble message"""
        try:
            # Read header (6 bytes)
            header = b""
            while len(header) < 6:
                chunk = self.ssl_sock.recv(6 - len(header))
                if not chunk:
                    return None, None
                header += chunk

            msg_type = struct.unpack(">H", header[:2])[0]
            msg_len = struct.unpack(">I", header[2:6])[0]

            # Read payload
            payload = b""
            while len(payload) < msg_len:
                chunk = self.ssl_sock.recv(msg_len - len(payload))
                if not chunk:
                    return None, None
                payload += chunk

            return msg_type, payload

        except socket.timeout:
            return None, None
        except Exception as e:
            log(f"   ⚠️  Receive error: {e}", Colors.WARNING)
            return None, None

    def send_message(self, msg_type, payload):
        """Send a Mumble message"""
        header = struct.pack(">H", msg_type) + struct.pack(">I", len(payload))
        self.ssl_sock.sendall(header + payload)

    def handle_version(self, payload):
        """Parse Version message"""
        fields = parse_protobuf(payload)
        version = fields.get(1, 0)
        release = fields.get(2, b"").decode("utf-8", errors="ignore")
        os_name = fields.get(3, b"").decode("utf-8", errors="ignore")
        os_version = fields.get(4, b"").decode("utf-8", errors="ignore")

        major = (version >> 16) & 0xFF
        minor = (version >> 8) & 0xFF
        patch = version & 0xFF

        log(f"\n📦 Server Version: {major}.{minor}.{patch}", Colors.CYAN)
        log(f"   Release: {release}")
        log(f"   OS: {os_name} ({os_version})")

    def handle_server_sync(self, payload):
        """Parse ServerSync message"""
        fields = parse_protobuf(payload)
        self.session_id = fields.get(1, 0)
        max_bandwidth = fields.get(2, 0)
        welcome = fields.get(3, b"").decode("utf-8", errors="ignore")

        log(f"\n🔄 Server Sync:", Colors.CYAN)
        log(f"   Session ID: {self.session_id}")
        log(f"   Max Bandwidth: {max_bandwidth} bps")
        log(f"   Welcome: {welcome}")

    def handle_codec_version(self, payload):
        """Parse CodecVersion message"""
        fields = parse_protobuf(payload)
        alpha = fields.get(1, 0)
        beta = fields.get(2, 0)
        prefer_alpha = bool(fields.get(3, 0))
        opus = bool(fields.get(4, 0))

        log(f"\n🎵 Codec Version:", Colors.CYAN)
        log(f"   Opus support: {opus}")
        log(f"   Celt Alpha: {alpha}")
        log(f"   Celt Beta: {beta}")
        log(f"   Prefer Alpha: {prefer_alpha}")

    def handle_channel_state(self, payload):
        """Parse ChannelState message"""
        fields = parse_protobuf(payload)
        channel_id = fields.get(1, 0)
        name = fields.get(3, b"").decode("utf-8", errors="ignore")

        log(f"\n📢 Channel State:", Colors.CYAN)
        log(f"   ID: {channel_id}")
        log(f"   Name: {name}")

    def handle_user_state(self, payload):
        """Parse UserState message"""
        fields = parse_protobuf(payload)
        session = fields.get(1, 0)
        name = fields.get(3, b"").decode("utf-8", errors="ignore")
        channel_id = fields.get(5, 0)

        log(f"\n👤 User State:", Colors.CYAN)
        log(f"   Session: {session}")
        log(f"   Name: {name}")
        log(f"   Channel: {channel_id}")

    def handle_udp_tunnel(self, payload):
        """Handle UDPTunnel (audio data over TCP)"""
        self.audio_packets += 1

        # Print every 50th packet to avoid spam
        if self.audio_packets % 50 == 0:
            elapsed = time.time() - self.start_time if self.start_time else 0
            rate = self.audio_packets / elapsed if elapsed > 0 else 0
            log(
                f"   🎵 Audio packets: {self.audio_packets} (rate: {rate:.1f}/s, size: {len(payload)} bytes)",
                Colors.BLUE,
            )

    def send_ping(self):
        """Send a ping to keep connection alive"""
        # Empty ping
        self.send_message(MSG_PING, b"")

    def authenticate(self):
        """Send authentication"""
        log("\n📤 Sending authentication...", Colors.CYAN)

        payload = make_string(1, USERNAME)  # username
        payload += make_string(2, PASSWORD)  # password
        payload += make_varint(5, 1)  # opus = true

        self.send_message(MSG_AUTHENTICATE, payload)
        log(f"   Username: {USERNAME}")
        log(f"   Password: {'*' * len(PASSWORD)}")
        log(f"   Opus: enabled")

    def run_test(self, duration=30):
        """Run the full test"""
        log("\n" + "=" * 60, Colors.HEADER)
        log("PhoneMic Server Debug & Test Tool", Colors.HEADER + Colors.BOLD)
        log("=" * 60, Colors.HEADER)

        if not self.connect():
            return False

        self.start_time = time.time()

        # Main loop
        try:
            while True:
                elapsed = time.time() - self.start_time
                if elapsed > duration:
                    log(f"\n⏱️  Test duration ({duration}s) reached", Colors.WARNING)
                    break

                msg_type, payload = self.recv_message()

                if msg_type is None:
                    # Send periodic ping
                    if int(elapsed) % 5 == 0:
                        self.send_ping()
                    time.sleep(0.1)
                    continue

                self.message_count += 1

                # Handle message
                if msg_type == MSG_VERSION:
                    self.handle_version(payload)
                    # Send auth after receiving version
                    self.authenticate()

                elif msg_type == MSG_SERVERSYNC:
                    self.handle_server_sync(payload)
                    self.connected = True
                    log("\n✅ Authentication successful!", Colors.GREEN)
                    log("   Waiting for audio data...\n")

                elif msg_type == MSG_CODECVERSION:
                    self.handle_codec_version(payload)

                elif msg_type == MSG_CHANNELSTATE:
                    self.handle_channel_state(payload)

                elif msg_type == MSG_USERSTATE:
                    self.handle_user_state(payload)

                elif msg_type == MSG_UDPTUNNEL:
                    self.handle_udp_tunnel(payload)

                elif msg_type == MSG_PING:
                    # Echo ping back
                    self.send_message(MSG_PING, payload)

                else:
                    # Unknown message
                    if self.message_count <= 10:
                        log(
                            f"   Message type {msg_type}: {len(payload)} bytes",
                            Colors.WARNING,
                        )

        except KeyboardInterrupt:
            log("\n\n🛑 Interrupted by user", Colors.WARNING)

        # Summary
        elapsed = time.time() - self.start_time
        log("\n" + "=" * 60, Colors.HEADER)
        log("Test Summary", Colors.HEADER + Colors.BOLD)
        log("=" * 60, Colors.HEADER)
        log(f"Duration: {elapsed:.1f} seconds")
        log(f"Total messages: {self.message_count}")
        log(f"Audio packets: {self.audio_packets}")
        log(f"Average rate: {self.audio_packets / elapsed:.1f} packets/sec")

        if self.audio_packets > 0:
            log(f"\n✅ Audio data flowing correctly!", Colors.GREEN)
        else:
            log(f"\n⚠️  No audio data received", Colors.WARNING)

        if self.connected:
            log(f"✅ Connection stable", Colors.GREEN)
        else:
            log(f"❌ Connection failed", Colors.FAIL)

        self.cleanup()
        return self.connected

    def cleanup(self):
        """Clean up connection"""
        try:
            if self.ssl_sock:
                self.ssl_sock.close()
        except:
            pass


def main():
    """Main entry point"""
    host = sys.argv[1] if len(sys.argv) > 1 else DEFAULT_SERVER
    port = int(sys.argv[2]) if len(sys.argv) > 2 else DEFAULT_PORT

    client = MumbleDebugClient(host, port)
    success = client.run_test(duration=30)

    sys.exit(0 if success else 1)


if __name__ == "__main__":
    main()
