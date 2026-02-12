# PhoneMic Context Map

## Overview

Context files for PhoneMic - Pure Python Mumble server for wireless phone microphones.

## Directory Structure

```
context/phonemic/
├── concepts/          # Core domain knowledge
├── guides/            # How-to guides
├── standards/         # Quality requirements
└── templates/         # Reusable patterns
```

## Concepts

### [Mumble Protocol](concepts/mumble-protocol.md)
Pure Python implementation - no external murmur package needed!
- Protocol overview
- Python libraries (opuslib, pycryptodome, protobuf)
- Message format
- Audio flow

### [Opus Codec](concepts/opus-codec.md)
Audio compression for low-latency streaming
- Opus configuration
- Latency budget
- Quality settings
- Decoder implementation

### [Audio Systems](concepts/audio-systems.md)
PipeWire and PulseAudio virtual microphone creation
- PipeWire (recommended)
- PulseAudio (legacy)
- Device detection
- Writing audio to virtual mic

### [Tailscale VPN](concepts/tailscale-vpn.md)
Secure cross-network connections with MagicDNS
- Zero-config VPN setup
- MagicDNS hostnames
- Cross-network connections
- WireGuard encryption

## Guides

### [Setup Workflow](guides/setup-workflow.md)
Complete installation and setup guide
- Python dependencies
- Audio system setup
- Verification steps

## Standards

### [Latency Requirements](standards/latency-requirements.md)
Performance targets and optimization
- 20-100ms target
- Latency budget breakdown
- Measurement methods
- Optimization strategies

### [Audio Quality](standards/audio-quality.md)
Quality criteria and testing
- Speech quality standards
- Testing procedures
- Common issues
- Acceptance criteria

## Templates

Configuration templates and code examples for common tasks.

## Pure Python Benefits

✅ **No external murmur package** - Just Python libraries  
✅ **Simpler setup** - pip install only  
✅ **More control** - Direct audio pipeline access  
✅ **Lower resource usage** - Lightweight implementation  
✅ **Easier customization** - Modify behavior easily  

## Quick Reference

### Dependencies:
```bash
pip install opuslib pycryptodome protobuf numpy
```

### Key Files:
- `phonemic_server.py` - Pure Python Mumble server
- Virtual mic - PipeWire/PulseAudio
- Phone apps - Mumla (Android), Mumble (iOS)
