#!/usr/bin/env python3
"""Debug script to trace Mumble protocol messages"""

import socket
import ssl
import struct
import sys

# Connect to server
host = "127.0.0.1"
port = 64738

print(f"🔍 Connecting to {host}:{port}...")

sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
sock.settimeout(10.0)

try:
    sock.connect((host, port))
    print("✅ TCP connected")

    # Wrap with SSL
    context = ssl.create_default_context()
    context.check_hostname = False
    context.verify_mode = ssl.CERT_NONE

    ssl_sock = context.wrap_socket(sock, server_hostname=host)
    print("🔒 SSL connected")
    print(f"   SSL version: {ssl_sock.version()}")
    print(f"   Cipher: {ssl_sock.cipher()[0]}")

    # Read Version message from server
    print("\n📥 Waiting for Version message...")
    header = ssl_sock.recv(6)
    if len(header) < 6:
        print("❌ Failed to read header")
        sys.exit(1)

    msg_type = struct.unpack(">H", header[:2])[0]
    msg_len = struct.unpack(">I", header[2:6])[0]

    print(f"   Type: {msg_type} (Version={0})")
    print(f"   Length: {msg_len}")

    payload = ssl_sock.recv(msg_len)
    print(f"   Payload ({len(payload)} bytes): {payload.hex()}")

    # Send Authenticate
    print("\n📤 Sending Authenticate...")
    username = "testuser"
    password = "mysecret"

    # Build protobuf message
    def encode_varint(value):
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

    auth_payload = make_string(1, username)  # username
    auth_payload += make_string(2, password)  # password
    auth_payload += make_varint(5, 1)  # opus = true

    header = struct.pack(">H", 2) + struct.pack(
        ">I", len(auth_payload)
    )  # Authenticate = 2
    ssl_sock.sendall(header + auth_payload)
    print(f"   Sent {len(auth_payload)} bytes")

    # Read responses
    print("\n📥 Reading server responses...")
    for i in range(10):  # Read up to 10 messages
        try:
            ssl_sock.settimeout(5.0)
            header = ssl_sock.recv(6)
            if len(header) < 6:
                print("   Connection closed")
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
            }
            msg_name = msg_names.get(msg_type, f"Unknown({msg_type})")

            print(f"\n   Message {i + 1}: {msg_name}")
            print(f"   Type: {msg_type}, Length: {msg_len}")

            payload = ssl_sock.recv(msg_len)
            print(f"   Payload ({len(payload)} bytes): {payload[:50].hex()}...")

            if msg_type == 5:  # ServerSync
                print("   ✅ Server sync received - auth successful!")

        except socket.timeout:
            print("   Timeout - no more messages")
            break
        except Exception as e:
            print(f"   Error: {e}")
            break

    print("\n✅ Debug complete")

except Exception as e:
    print(f"\n❌ Error: {e}")
    import traceback

    traceback.print_exc()
finally:
    try:
        sock.close()
    except:
        pass
