# Latency Requirements

## Target Latency

PhoneMic aims for **20-100ms end-to-end latency** from phone microphone to PC application.

## Latency Budget

| Component | Target | Maximum |
|-----------|--------|---------|
| Phone capture | 10ms | 20ms |
| Opus encoding | 5ms | 10ms |
| Network (USB) | 5ms | 10ms |
| Network (WiFi) | 20ms | 50ms |
| Server processing | 5ms | 10ms |
| Opus decoding | 2ms | 5ms |
| Audio system | 10ms | 20ms |
| **Total (USB)** | **37ms** | **75ms** |
| **Total (WiFi)** | **52ms** | **115ms** |

## Measurement

### Test Latency:
```bash
# Method 1: Clap test
# - Enable mic in an app with visual feedback (e.g., OBS audio meter)
# - Clap near phone
# - Measure time until meter responds

# Method 2: Audio loopback
# - Connect phone
# - Play test tone on PC speakers
# - Phone picks it up, sends back
# - Measure round-trip
```

## Optimization Strategies

### 1. Use USB Tethering (Best)
- Latency: 5-10ms
- Most reliable
- No WiFi congestion

### 2. Optimize WiFi
- Use 5GHz band
- Keep phone close to router
- Minimize other WiFi traffic
- Disable WiFi power saving on phone

### 3. Audio System Tuning
- Use PipeWire (lower latency than PulseAudio)
- Reduce buffer sizes
- Priority scheduling

### 4. Server Optimization
- Minimal processing (no encryption if local)
- Immediate audio routing
- No unnecessary buffering

## Buffer Sizes

### Recommended Settings:
```python
# Opus frame size (affects latency vs quality)
FRAME_SIZE = 960  # 20ms at 48kHz

# Audio system buffers
BUFFER_SIZE = 1024  # Low latency
```

### PipeWire Settings:
```bash
# Check current latency
pw-top

# Reduce if needed (advanced)
pw-metadata -n settings 0 clock.force-quantum 256
```

## Acceptance Criteria

- ✅ USB tethering: < 50ms
- ✅ WiFi (ideal): < 80ms
- ✅ WiFi (acceptable): < 120ms
- ❌ WiFi (poor): > 150ms

## Troubleshooting High Latency

### Check Network:
```bash
# Ping test to phone (if USB tethering)
ping 192.168.42.10
# Should be < 5ms

# WiFi signal strength
iwconfig
```

### Check Audio:
```bash
# Check PipeWire latency
pw-top

# Check PulseAudio latency
pactl list sinks | grep -A 5 "Latency"
```

### Optimize:
1. Use USB tethering if possible
2. Switch to 5GHz WiFi
3. Close other network apps
4. Move closer to router
5. Restart audio system
