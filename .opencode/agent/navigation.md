# Agent Directory

## Main Orchestrator
- [PhoneMic Orchestrator](phonemic-orchestrator.md) - Main routing and coordination agent

## Subagents

### network-server-manager
**Specializes in**: Mumble (Murmur) server setup, configuration, and management
- Start/stop/status server operations
- Port configuration and firewall guidance
- Server configuration file management
- Network interface binding

### audio-router
**Specializes in**: Audio routing via PipeWire/PulseAudio
- Virtual microphone creation
- Audio stream routing
- Device selection and configuration
- Audio quality settings

### connection-handler
**Specializes in**: Phone connection management
- Display connection information (IP, port, password)
- Monitor connection status
- Handle multiple client connections
- Connection security

### system-setup
**Specializes in**: System preparation and dependency installation
- Install mumble-server/murmur
- Install Python dependencies
- Configure audio subsystem
- Validate system readiness

### troubleshooting-assistant
**Specializes in**: Diagnostics and problem resolution
- Connection issue diagnosis
- Audio problem analysis
- Latency optimization suggestions
- Log analysis and error interpretation

## Agent Selection Guide

**Starting a new setup?** → system-setup → network-server-manager → audio-router

**Server won't start?** → network-server-manager

**No audio in apps?** → audio-router

**Can't connect phone?** → connection-handler → troubleshooting-assistant

**High latency?** → troubleshooting-assistant

**Everything broken?** → phonemic-orchestrator (coordinates all)
