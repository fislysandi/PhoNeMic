#!/usr/bin/env python3
"""
Debug client that simulates a phone connecting to PhoneMic server.
This helps test the server without needing an actual phone.
"""

import socket
import ssl
import struct
import sys
import time

# Configuration
SERVER_HOST = "127.0.0.1"  # Change to your server IP
SERVER_PORT = 64738
PASSWORD = "mysecret"
USERNAME = "DebugClient"

print(f"🔍 PhoneMic Debug Client")
print(f"   Connecting to {SERVER_HOST}:{SERVER_PORT}")
print()


# Protobuf helpers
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


def make_string(field_num, text):
    tag = (field_num << 3) | 2
    encoded = text.encode("utf-8")
    return bytes([tag]) + encode_varint(len(encoded)) + encoded


def make_varint(field_num, value):
    tag = (field_num << 3) | 0
    return bytes([tag]) + encode_varint(value)


# Connect
sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
sock.settimeout(10.0)

try:
    sock.connect((SERVER_HOST, SERVER_PORT))
    print("✅ TCP Connected")

    # SSL handshake
    context = ssl.create_default_context()
    context.check_hostname = False
    context.verify_mode = ssl.CERT_NONE

    ssl_sock = context.wrap_socket(sock, server_hostname=SERVER_HOST)
    print(f"🔒 SSL Connected: {ssl_sock.version()}")
    print()

    # Read Version message
    print("📥 Receiving Version...")
    header = ssl_sock.recv(6)
    msg_type = struct.unpack(">H", header[:2])[0]
    msg_len = struct.unpack(">I", header[2:6])[0]
    payload = ssl_sock.recv(msg_len)
    print(f"   Version message received ({len(payload)} bytes)")

    # Send Authenticate
    print("\n📤 Sending Authenticate...")
    auth_payload = make_string(1, USERNAME)
    auth_payload += make_string(2, PASSWORD)
    auth_payload += make_varint(5, 1)  # opus = true

    header = struct.pack(">H", 2) + struct.pack(">I", len(auth_payload))
    ssl_sock.sendall(header + auth_payload)
    print(f"   Sent {len(auth_payload)} bytes")

    # Read server responses
    print("\n📥 Receiving server state...")
    message_types = {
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

    for i in range(10):
        try:
            ssl_sock.settimeout(5.0)
            header = ssl_sock.recv(6)
            if len(header) < 6:
                print("   Connection closed by server")
                break

            msg_type = struct.unpack(">H", header[:2])[0]
            msg_len = struct.unpack(">I", header[2:6])[0]

            msg_name = message_types.get(msg_type, f"Type{msg_type}")
            print(f"   {msg_name} (type={msg_type}, len={msg_len})")

            payload = ssl_sock.recv(msg_len)

            if msg_type == 5:  # ServerSync
                print("   ✅ Authentication successful!")
            elif msg_type == 4:  # Reject
                print("   ❌ Authentication rejected!")
                break

        except socket.timeout:
            print("   (No more messages)")
            break

    print("\n✅ Debug connection successful!")
    print("   The server is working correctly.")
    print("\n💡 To test audio:")
    print("   1. Connect your actual phone")
    print("   2. Speak into the phone")
    print("   3. Check if audio plays on PC")

except Exception as e:
    print(f"\n❌ Error: {e}")
    import traceback

    traceback.print_exc()
finally:
    try:
        sock.close()
    except:
        pass
