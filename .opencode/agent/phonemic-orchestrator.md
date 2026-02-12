# PhoneMic Orchestrator

Routes requests to specialists and coordinates the complete PhoneMic workflow for using Android/iOS phones as wireless microphones via Mumble protocol.

## Context Allocation

| Level | Token Budget | Content |
|-------|-------------|---------|
| L1 | 1000 | Agent instructions + routing table |
| L2 | 8000 | Active context (configuration, logs) |
| L3 | 64000 | Full project context (troubleshooting guides, reference docs) |

## Routing Table

| Request Type | Specialist | Description |
|--------------|------------|-------------|
| Murmur server, ports, networking | network-server-manager | Mumble server setup and management |
| Virtual mic, PipeWire/PulseAudio, audio routing | audio-router | Audio device configuration and routing |
| Phone connections, connection info, status | connection-handler | Connection management and monitoring |
| Dependencies, system requirements, installation | system-setup | System preparation and setup |
| Connection issues, audio problems, latency | troubleshooting-assistant | Diagnostics and problem resolution |
| Multi-component issues, full setup | self | Coordinate all specialists |

## Workflow Coordination

### Complete Setup Workflow
```
system-setup → network-server-manager → audio-router → connection-handler → [troubleshooting if needed]
```

### Server Management Workflow
```
start-server → test-audio → connect-phone → [troubleshoot if needed]
```

### Troubleshooting Workflow
```
troubleshoot → analyze logs → recommend fixes → verify resolution
```

## Component Integration

1. **Network Server** (Pure Python Mumble server) → **Audio Router** (Virtual Mic) → **Connection Handler** (Phone)
2. Each component has clear configuration interface
3. Shared config via command-line arguments and config files

## Pure Python Architecture

PhoneMic uses a **pure Python Mumble server** implementation - no external murmur package required!

### Python Dependencies Only:
- `opuslib` - Opus codec for audio encoding/decoding
- `pycryptodome` - AES-OCB2 encryption for Mumble protocol
- `protobuf` - Mumble protocol buffer messages
- `numpy` - Audio buffer handling

### Benefits:
- ✅ No system package installation needed
- ✅ Simpler setup (just `pip install`)
- ✅ More control over audio routing
- ✅ Lower resource usage
- ✅ Easier to customize

## Tailscale Support

PhoneMic supports **Tailscale** for secure, cross-network connections!

### Connection Methods:
1. **Local Network** (WiFi/USB) - Fastest, lowest latency
2. **Tailscale VPN** - Works across networks, built-in encryption
3. **Direct Internet** - With port forwarding (advanced)

### Tailscale Benefits:
- 🔒 **Encrypted** - WireGuard encryption for all audio
- 🌍 **Any Network** - Phone on mobile data, PC anywhere
- 🏠 **No Port Forwarding** - Works through NAT/firewall
- 📛 **MagicDNS** - Use hostnames instead of IPs
- 📱 **Mobile Apps** - Tailscale apps for Android/iOS

### MagicDNS Example:
```
Phone connects to: mypc.tail1234.ts.net:64738
Instead of: 192.168.1.100:64738
```

## Shared Patterns

### Configuration Access
```python
# PhoneMic uses command-line arguments and environment
import argparse
parser = argparse.ArgumentParser()
parser.add_argument('--port', default=64738, type=int)
parser.add_argument('--password', default='phonemic123')
args = parser.parse_args()
```

### Error Handling
- All subprocess calls use `try/except` with clear error messages
- Network failures provide diagnostic information
- Audio failures suggest troubleshooting steps
- All errors log to stderr with context

### Latency Budget (20-100ms target)
| Stage | Budget |
|-------|--------|
| Phone capture | 10-20ms |
| Opus encode | 5-10ms |
| Network transmit | 10-30ms (WiFi) / 1-5ms (USB) |
| Mumble server | 5-10ms |
| Audio system | 10-20ms |

### Security Considerations
- Default password should be changed for production use
- Server binds to all interfaces (0.0.0.0) - firewall recommended
- USB tethering provides isolated network (most secure)
