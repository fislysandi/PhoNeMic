# OpenCode Configuration - PhoneMic

Root navigation for the PhoneMic OpenCode system.

## System Components

### Agents
- [Agent Directory](agent/navigation.md) - All agent definitions
- [Orchestrator](agent/phonemic-orchestrator.md) - Main routing agent
- [Subagents](agent/subagents/) - Specialized agents

### Context
- [Context Directory](context/phonemic/navigation.md) - Project context and knowledge

### Commands
- [Commands Directory](command/navigation.md) - Available slash commands

## Quick Reference

### Common Commands
1. **Start Server**: `/start-server` - Start Mumble server and virtual microphone
2. **Connect Phone**: `/connect-phone` - Show connection information
3. **Test Audio**: `/test-audio` - Test audio routing
4. **Troubleshoot**: `/troubleshoot` - Diagnose connection issues
5. **Optimize**: `/optimize-latency` - Suggest latency improvements

### Key Context
- [Mumble Protocol](context/phonemic/concepts/mumble-protocol.md)
- [Opus Codec](context/phonemic/concepts/opus-codec.md)
- [Audio Systems](context/phonemic/concepts/audio-systems.md)
- [Tailscale VPN](context/phonemic/concepts/tailscale-vpn.md) - Cross-network connections
- [Setup Workflow](context/phonemic/guides/setup-workflow.md)

### Project Specs
- **Target Latency**: 20-100ms end-to-end
- **Audio Codec**: Opus (variable bitrate)
- **Protocol**: Mumble (Pure Python server)
- **Audio System**: PipeWire/PulseAudio virtual source
- **Default Port**: 64738
- **Authentication**: Password-based
- **Implementation**: Pure Python (no external murmur package!)

## Architecture

PhoneMic uses a **pure Python** client-server architecture:
- **Server**: Custom Python Mumble server (`phonemic_server.py`)
- **Client**: Existing Mumble/Mumla apps on Android/iOS
- **Bridge**: Virtual microphone via PipeWire/PulseAudio

### Pure Python Benefits:
- ✅ No system package installation (mumble-server not needed)
- ✅ Just Python libraries: opuslib, pycryptodome, protobuf, numpy
- ✅ Simpler setup and deployment
- ✅ More control over audio routing
- ✅ Lower resource usage

No custom app development needed - works with existing Mumble clients!
