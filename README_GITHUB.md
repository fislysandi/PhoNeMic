# PhoNeMic - Pure Python Wireless Microphone Server

<div align="center">

![Project Status](https://img.shields.io/badge/Status-DEVELOPMENT-yellow?style=for-the-badge)
![Python](https://img.shields.io/badge/Python-3.8+-blue?style=for-the-badge)
![License](https://img.shields.io/badge/License-AGPL--3.0-green?style=for-the-badge)

**⚠️ IMPORTANT: This is a DEVELOPMENT PROJECT. NOT PRODUCTION READY. ⚠️**

</div>

## What is PhoNeMic?

PhoNeMic (PhoneMic) is a **pure Python implementation** of a Mumble server that turns your Android or iOS smartphone into a wireless microphone for your Linux PC. It creates a virtual microphone device that you can select in any audio application (Discord, Zoom, OBS, etc.).

### Key Features

- ✅ **Pure Python** - No external mumble-server/murmur required
- ✅ **No custom phone app** - Works with existing Mumble clients
- ✅ **Low latency** - ~20-100ms depending on connection type
- ✅ **High quality** - Opus codec with 48kHz audio
- ✅ **USB tethering** - For minimal latency (~20-30ms)
- ✅ **Tailscale support** - Connect from anywhere
- ✅ **Fast setup** - Uses [uv](https://github.com/astral-sh/uv) for dependency management

---

## ⚠️ Development Status Warning

```
╔════════════════════════════════════════════════════════════════════╗
║                    🚧 DEVELOPMENT PROJECT 🚧                      ║
║                                                                    ║
║  This software is a DEVELOPMENT/TESTING PROJECT.                   ║
║                                                                    ║
║  ⚠️ NOT PRODUCTION READY ⚠️                                       ║
║                                                                    ║
║  Current Status:                                                   ║
║  • Core functionality: WORKING (basic use cases)                  ║
║  • Testing: LIMITED (needs more coverage)                          ║
║  • Stability: MONITOR (may have edge cases)                       ║
║  • Security: NOT AUDITED                                          ║
║                                                                    ║
║  Suitable for:                                                     ║
║  ✅ Personal development and testing                              ║
║  ✅ Home office use with good network                             ║
║  ✅ Learning and experimentation                                  ║
║                                                                    ║
║  NOT suitable for:                                                 ║
║  ❌ Production environments                                        ║
║  ❌ Mission-critical applications                                 ║
║  ❌ High-security requirements                                     ║
║  ❌ Multiple simultaneous users                                    ║
╚════════════════════════════════════════════════════════════════════╝
```

---

## How It Works

```
┌─────────────┐     TCP/UDP      ┌─────────────┐     ┌─────────────┐
│   Phone     │ ───────────────▶ │  PhoNeMic    │ ───▶ │  Virtual    │
│ (Mumla/     │    Mumble        │  Server      │      │  Mic        │
│  Mumble)    │                  │  (Python)    │      │  Device     │
└─────────────┘                  └─────────────┘      └──────┬──────┘
                                                               │
                                                               ▼
                                                      ┌─────────────┐
                                                      │  Your App   │
                                                      │(Discord/etc)│
                                                      └─────────────┘
```

1. Starts a pure Python Mumble server on your PC
2. Creates a virtual microphone using PipeWire/PulseAudio
3. Receives Opus-encoded audio from your phone via Mumble protocol
4. Decodes and routes audio to the virtual microphone device
5. You connect via **Mumla** (Android) or **Mumble** (iOS)
6. Select "PhoneMic Virtual Microphone" in your target application!

---

## What's Working ✅

### Core Functionality
- [x] Pure Python Mumble server implementation
- [x] TLS handshake for secure connections
- [x] Password-based authentication
- [x] Complete Mumble protocol handshake
- [x] OCB-AES128 encrypted audio decryption
- [x] Opus codec decoding (48kHz, mono)
- [x] Virtual microphone creation via pactl
- [x] Automatic cleanup on exit (SIGINT, SIGTERM, atexit)
- [x] Orphan virtual mic cleanup

### System Integration
- [x] Command-line interface (start/stop/status)
- [x] Tailscale VPN detection and integration
- [x] Local network IP detection
- [x] uv-based fast dependency installation
- [x] Debug mode for speaker output testing

### Audio Quality
- [x] Frame size validation (960 samples)
- [x] Buffer underrun prevention
- [x] Audio distortion fixes
- [x] Device discovery improvements

---

## What's Being Fixed/In Development ⚙️

### In Progress
- [ ] Extended integration testing across conditions
- [ ] Multiple user connection testing
- [ ] Network latency optimization
- [ ] Error handling robustness improvements

### Planned Improvements
- [ ] Multiple simultaneous user support
- [ ] Configuration file support
- [ ] Audio quality metrics and logging
- [ ] Web monitoring interface
- [ ] Comprehensive documentation

---

## Known Limitations ⚠️

1. **Linux Only** - Requires PipeWire or PulseAudio
2. **Single User Focus** - Designed for one phone connection
3. **Limited Testing** - Not tested on all hardware/configurations
4. **Network Dependent** - Quality varies with network conditions
5. **No Production Security** - Not audited for production use
6. **Existing App Required** - Needs Mumla/Mumble client on phone

---

## Requirements

- Linux with PipeWire or PulseAudio
- Python 3.8+
- [uv](https://github.com/astral-sh/uv) package manager
- Phone apps:
  - **Android:** [Mumla](https://f-droid.org/packages/se.lublin.mumla/) (recommended) or Mumble
  - **iOS:** [Mumble](https://apps.apple.com/us/app/mumble/443472808)

---

## Quick Start

### 1. Install uv (if needed)

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

### 2. Clone and Setup

```bash
git clone https://github.com/yourusername/PhoNeMic.git
cd PhoNeMic

# Create virtual environment and install dependencies
uv venv
source .venv/bin/activate
uv pip install -r requirements.txt
```

### 3. Run PhoNeMic

```bash
./phonemic.py start
```

### 4. Connect Your Phone

1. Install **Mumla** (Android) or **Mumble** (iOS)
2. Add a server:
   - **Address:** Your PC's IP (shown in terminal)
   - **Port:** 64738
   - **Password:** phonemic123
   - **Username:** phone (or any name)
3. Connect!

### 5. Use the Microphone

In any application (Discord, Zoom, OBS, etc.), select:
- **"PhoneMic Virtual Microphone"** (PipeWire)
- **"PhoneMic"** (PulseAudio)

---

## Low Latency Mode (USB Tethering)

For the absolute lowest latency (~20-30ms):

1. Connect phone to PC via USB
2. Enable **USB Tethering** on your phone
3. Run PhoNeMic
4. Connect using the USB network IP (usually 192.168.42.x)

This bypasses WiFi latency completely!

---

## Tailscale Support (From Anywhere)

PhoNeMic automatically detects Tailscale:

```bash
# Install Tailscale: https://tailscale.com/download
# Connect both devices:
tailscale up

# Run PhoNeMic
./phonemic.py start

# Connect your phone using the Tailscale IP or MagicDNS hostname
```

---

## Command Line Options

```bash
./phonemic.py start              # Start with defaults
./phonemic.py start --port 5000  # Custom port
./phonemic.py start --debug     # Debug mode (output to speakers)
./phonemic.py status            # Check status
./phonemic.py stop              # Stop server
```

---

## Architecture

```
PhoNeMic/
├── phonemic.py              # CLI and virtual mic management
├── phonemic_server.py       # Pure Python Mumble server
├── requirements.txt         # Python dependencies
├── pyproject.toml          # Package configuration
└── README.md               # This file
```

### Audio Pipeline

```
Phone → Opus encode → OCB-AES128 encrypt → UDP
Server → UDP receive → OCB-AES128 decrypt → Opus decode → PCM → Virtual Mic
```

### Protocol Stack

- **Control:** TLS-encrypted TCP (Mumble protocol)
- **Audio:** OCB-AES128-encrypted UDP
- **Codec:** Opus (48kHz, mono)
- **Audio System:** PipeWire/PulseAudio virtual source

---

## Troubleshooting

### "No audio in applications"

Make sure to select the correct input device:
- PipeWire: **"PhoneMic Virtual Microphone"**
- PulseAudio: **"PhoneMic"**

### High Latency

- Use USB tethering
- Keep phone close to router
- Close other apps on phone
- Use 5GHz WiFi band
- Check Tailscale ping if using VPN

### Connection Refused

Check firewall:
```bash
sudo ufw allow 64738/tcp
sudo ufw allow 64738/udp
```

### Audio Quality Issues

- Ensure stable network connection
- Use USB tethering for best quality
- Check PipeWire/PulseAudio settings
- Lower Opus complexity in Mumble app settings

---

## Development

### Setup Development Environment

```bash
uv venv
source .venv/bin/activate
uv pip install -r requirements.txt

# Run in debug mode
./phonemic.py start --debug
```

### Testing

1. Run server: `./phonemic.py start --debug`
2. Connect with phone client
3. Check audio quality
4. Test cleanup: Ctrl+C

### Contributing

Contributions welcome! Areas needing work:
- Multiple user support
- Error handling improvements
- Documentation
- Testing on different configurations

---

## Dependencies

| Package | Purpose |
|---------|---------|
| `opuslib` | Opus codec encoding/decoding |
| `pycryptodome` | AES encryption primitives |
| `cryptography` | TLS certificates, OCB-AES3 |
| `protobuf` | Mumble protocol messages |
| `sounddevice` | Audio output |
| `numpy` | Audio buffer handling |

---

## Credits

Inspired by [broo](https://github.com/siddhpant/broo) by Siddh Raman Pant.

---

## License

AGPL-3.0 - See LICENSE file for details.

---

## Disclaimer

```
THIS SOFTWARE IS PROVIDED "AS IS" WITHOUT WARRANTY OF ANY KIND.
USE AT YOUR OWN RISK. THIS IS A DEVELOPMENT PROJECT, NOT A
PRODUCTION-READY SOLUTION. THE AUTHORS ARE NOT RESPONSIBLE FOR
ANY ISSUES, DATA LOSS, OR OTHER PROBLEMS ARISING FROM THE USE
OF THIS SOFTWARE.
```

---

## Project Status Summary

| Aspect | Status |
|--------|--------|
| Core Server | ✅ Working |
| Audio Pipeline | ✅ Working |
| Virtual Mic | ✅ Working |
| Cleanup System | ✅ Working |
| Multiple Users | ❌ Not tested |
| Production Security | ❌ Not audited |
| Cross-platform | ❌ Linux only |
| Error Handling | ⚠️ Needs work |
| Documentation | ⚠️ Incomplete |
| Testing Coverage | ⚠️ Limited |

---

**Last Updated:** February 2026  
**Version:** 1.0 (Development)  
**Status:** ACTIVE DEVELOPMENT - NOT PRODUCTION READY

<div align="center">

[![GitHub stars](https://img.shields.io/github/stars/yourusername/PhoNeMic?style=social)](https://github.com/yourusername/PhoNeMic)
[![GitHub issues](https://img.shields.io/github/issues/yourusername/PhoNeMic)](https://github.com/yourusername/PhoNeMic/issues)

</div>
