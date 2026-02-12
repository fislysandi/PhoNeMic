# PhoneMic Project State Summary

**Last Updated:** 2024-02-12 (Current session)
**Status:** Functional with known issues

## Project Overview
PhoneMic is a pure Python Mumble server that turns Android/iOS phones into wireless microphones for Linux PCs. Uses Mumble protocol with Opus codec for low-latency audio streaming.

## Architecture
- **Server**: Pure Python Mumble server (`phonemic_server.py`)
- **Protocol**: Mumble protocol over TCP (control) + UDP (audio)
- **Audio**: Opus codec, 48kHz, mono, 20ms frames
- **Encryption**: TLS for control, OCB-AES128 for audio
- **Output**: Virtual microphone via PipeWire/PulseAudio

## Current Status

### ✅ Working Features
1. **Connection**: Server accepts connections, completes TLS handshake
2. **Authentication**: Users can authenticate with password
3. **Protocol**: Full Mumble protocol handshake implemented:
   - Version exchange
   - CryptSetup (OCB-AES128 keys)
   - CodecVersion (Opus)
   - ChannelState (Root channel)
   - PermissionQuery (full permissions)
   - UserState (user info)
   - ServerSync (session sync)
   - ServerConfig (server settings)
   - SuggestConfig (client suggestions)
4. **Audio**: Receives encrypted Opus audio, decrypts with OCB-AES128
5. **Virtual Mic**: Creates "PhoneMic_Virtual_Microphone" device
6. **Tailscale**: Supports Tailscale VPN connections
7. **Cleanup**: Properly removes virtual mic devices on shutdown
8. **Debug Mode**: `--debug` flag outputs to speakers for testing

### ⚠️ Known Issues
1. **Audio Device Name**: Device discovery works but may need tuning for specific systems
2. **Connection Stability**: Should be improved with PermissionQuery fix, monitor for issues
3. **Buffer Management**: Audio buffering may need optimization for different network conditions

## File Structure
```
phonemic/
├── phonemic.py              # Main CLI and virtual mic management
├── phonemic_server.py       # Pure Python Mumble server (~1300 lines)
├── phonemic_pure.py         # Alternative standalone version
├── requirements.txt         # Python dependencies
├── pyproject.toml          # Package configuration
├── run_server.sh           # Helper script for clean startup
├── debug_client.py         # Test client for debugging
├── debug_client_simple.py  # Simpler test client
└── .opencode/              # AI system configuration
```

## Key Components

### phonemic.py
- Server lifecycle management (start/stop/status)
- Virtual microphone setup/cleanup via pactl
- Tailscale integration for remote connections
- CLI with `--port`, `--password`, `--host`, `--debug` flags

### phonemic_server.py
- `PureMumbleServer` class - main server implementation
- Protocol message handlers for all Mumble message types
- OCB-AES128 decryption for audio
- Audio output to virtual mic or speakers (debug mode)

## Usage

### Basic Usage (Virtual Mic)
```bash
uv run python phonemic.py start --port 64738 --password mysecret
# Connect phone with Mumble/Mumla app
# Select "PhoneMic Virtual Microphone" in applications
```

### Debug Mode (Speakers)
```bash
uv run python phonemic.py start --port 64738 --password mysecret --debug
# Audio outputs to speakers for testing
```

### Test with Debug Client
```bash
uv run python debug_client.py
# Simulates phone connection without actual device
```

## Dependencies
- `opuslib` - Opus codec encoding/decoding
- `pycryptodome` - AES encryption (OCB mode not available, using ECB fallback)
- `cryptography` - TLS certificates and OCB-AES3 for audio decryption
- `protobuf` - Mumble protocol messages
- `sounddevice` - Audio output
- `numpy` - Audio buffer handling

## Protocol Implementation Details

### Message Order (After Authentication)
1. CryptSetup (OCB-AES128 keys)
2. CodecVersion (Opus enabled)
3. ChannelState (Root channel)
4. PermissionQuery (full permissions) ← CRITICAL
5. UserState (connecting user)
6. ServerSync (session established)
7. ServerConfig (server settings)
8. SuggestConfig (client suggestions)

### Audio Pipeline
1. Phone → Opus encode → OCB-AES128 encrypt → UDP
2. Server → UDP receive → OCB-AES128 decrypt → Opus decode → PCM
3. PCM → sounddevice → Virtual microphone

## Testing Checklist
- [ ] Server starts without errors
- [ ] Virtual mic created successfully
- [ ] Phone connects via Tailscale or local network
- [ ] Authentication succeeds
- [ ] Audio flows to virtual mic
- [ ] Audio quality is clear (not distorted)
- [ ] Connection stays stable over time
- [ ] Cleanup removes virtual mic on exit

## Recent Fixes Applied
1. ✅ Protobuf varint encoding for negative numbers
2. ✅ OCB-AES128 audio decryption
3. ✅ PermissionQuery message (fixes disconnects)
4. ✅ Audio device discovery (fixes device not found)
5. ✅ Virtual mic cleanup (prevents device accumulation)
6. ✅ Debug mode for testing
7. ✅ Buffer size alignment (fixes audio distortion)

## For Future Development

### Potential Improvements
1. **Audio Quality**: Implement proper jitter buffer
2. **Multiple Users**: Support for multiple simultaneous connections
3. **Configuration**: Config file support for settings
4. **GUI**: Simple web interface for configuration
5. **Metrics**: Audio quality metrics and logging
6. **Mobile App**: Custom phone app instead of Mumble

### Debugging Tips
1. Use `--debug` flag to output to speakers
2. Run `python -m sounddevice` to list audio devices
3. Check `pactl list sources` for virtual mic status
4. Enable verbose logging in phonemic_server.py
5. Use `debug_client.py` to test without phone

## Common Issues & Solutions

### Issue: "No output device matching 'PhoneMic'"
**Solution**: Device discovery implemented. Check `pactl list sources` for device names.

### Issue: Client disconnects immediately after auth
**Solution**: PermissionQuery message added. Should be fixed.

### Issue: Multiple virtual mic devices accumulate
**Solution**: Cleanup implemented. Runs on startup and shutdown.

### Issue: Audio sounds distorted/farting
**Solution**: Buffer size fixed to match frame size. OCB decryption implemented.

## Code Quality
- Type hints used throughout
- Error handling with try/except
- Graceful degradation when dependencies missing
- Modular design with separate protocol handlers

## Next Steps for New Agents
1. Review this summary
2. Check git log for recent changes: `git log --oneline -20`
3. Test server with `uv run python phonemic.py start --debug`
4. Monitor logs for any remaining issues
5. Check connection stability with phone client

---
**Project Goal**: Stable, low-latency wireless microphone using phone
**Current State**: Functional, recent stability fixes applied
**Priority**: Monitor connection stability, test audio quality
