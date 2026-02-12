# Opus Codec

## Overview

PhoneMic uses the **Opus codec** for audio compression - it's the standard codec for Mumble and provides excellent quality at low bitrates with minimal latency.

## Why Opus?

- **Low Latency**: 5-20ms algorithmic delay
- **High Quality**: Excellent speech quality at 16-32 kbps
- **Adaptive**: Automatically adjusts to network conditions
- **Standard**: Required codec for Mumble protocol
- **Open Source**: Free to use

## Python Implementation

### Library: opuslib

```python
import opuslib

# Decoder (server side - phone sends Opus, we decode)
decoder = opuslib.Decoder(fs=48000, channels=1)

# Decode Opus packet to PCM
pcm_data = decoder.decode(opus_packet, frame_size=960)
```

### Configuration:

```python
# Standard Mumble audio settings
SAMPLE_RATE = 48000      # 48kHz (Mumble default)
CHANNELS = 1             # Mono
FRAME_SIZE = 960         # 20ms at 48kHz
FRAME_DURATION = 0.02    # 20ms frames
```

## Audio Pipeline

### Phone → Server:
1. Phone captures audio (48kHz, mono)
2. Phone encodes to Opus (20ms frames)
3. Opus packets sent over Mumble protocol

### Server → Virtual Mic:
1. Server receives Opus packets
2. Server decodes to PCM (opuslib)
3. PCM written to virtual microphone
4. Applications read from virtual mic

## Latency Budget

| Stage | Latency |
|-------|---------|
| Phone capture buffer | 5-10ms |
| Opus encoding | 2-5ms |
| Network transmission | 5-30ms (WiFi) / 1-5ms (USB) |
| Opus decoding | 1-2ms |
| Audio system | 5-10ms |
| **Total** | **18-57ms** |

## Quality Settings

### Bitrate vs Quality:
- 16 kbps: Good speech quality
- 24 kbps: Very good quality
- 32 kbps: Excellent quality
- 64 kbps: Near-transparent

Phone apps typically use 24-32 kbps automatically.

## Dependencies

### Installation:
```bash
# System Opus library (required by opuslib)
# Arch: sudo pacman -S opus
# Ubuntu: sudo apt install libopus0

# Python wrapper
pip install opuslib
```

### Alternative:
If opuslib has issues, you can use:
```bash
pip install opuslib3  # Updated fork
```

## Implementation Notes

### Decoder Setup:
```python
class AudioDecoder:
    def __init__(self):
        self.decoder = opuslib.Decoder(48000, 1)
        
    def decode_packet(self, opus_data: bytes) -> bytes:
        """Decode Opus to 16-bit PCM"""
        pcm = self.decoder.decode(opus_data, frame_size=960)
        return pcm
```

### Buffer Management:
- Decode packets as they arrive
- Write to virtual mic immediately
- No additional buffering needed (Mumble handles jitter)

## Testing

### Verify Opus Installation:
```python
import opuslib
print(opuslib.__version__)

# Test decoder
decoder = opuslib.Decoder(48000, 1)
print("Opus decoder initialized successfully")
```

### Audio Quality Test:
1. Connect phone
2. Speak into phone
3. Listen on PC applications
4. Should hear clear audio with minimal delay
