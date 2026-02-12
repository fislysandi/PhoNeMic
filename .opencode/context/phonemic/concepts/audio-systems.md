# Audio Systems

## Overview

PhoneMic creates a **virtual microphone** on your Linux system using either **PipeWire** (modern, recommended) or **PulseAudio** (legacy, widely supported).

## PipeWire (Recommended)

### Why PipeWire?
- **Lower Latency**: Better performance than PulseAudio
- **Modern**: Default on most new Linux distributions
- **Compatible**: Can emulate PulseAudio for older apps
- **Pro Audio**: Designed for professional audio workflows

### Virtual Mic Creation:

```python
# Using pw-cli (PipeWire CLI)
import subprocess

def create_virtual_mic_pipewire(name="PhoneMic"):
    """Create virtual microphone using PipeWire"""
    
    # Create null sink (virtual output device)
    subprocess.run([
        "pw-cli", "create-node", "adapter", "null",
        "node.name", f"{name}_Sink",
        "media.class", "Audio/Sink",
        "audio.rate", "48000"
    ])
    
    # The monitor of this sink becomes our virtual mic
    # Apps can use: {name}_Sink.monitor
```

### Device Names:
- **PipeWire**: `PhoneMic_Sink.monitor`
- **Applications show**: "PhoneMic Virtual Microphone"

## PulseAudio (Legacy)

### When to Use:
- Older Linux distributions (pre-2020)
- If PipeWire is not available
- For compatibility with older applications

### Virtual Mic Creation:

```python
# Using pactl (PulseAudio Control)
import subprocess

def create_virtual_mic_pulseaudio(name="PhoneMic"):
    """Create virtual microphone using PulseAudio"""
    
    # Create null sink
    subprocess.run([
        "pactl", "load-module", "module-null-sink",
        f"sink_name={name}",
        f"sink_properties=device.description='{name} Virtual Microphone'",
        "rate=48000"
    ])
    
    # The monitor source is the virtual mic
    # Apps can use: {name}.monitor
```

### Device Names:
- **PulseAudio**: `PhoneMic.monitor`
- **Applications show**: "PhoneMic Virtual Microphone"

## Audio Detection

### Auto-Detect Available System:

```python
import subprocess

def detect_audio_system():
    """Detect which audio system is available"""
    
    # Check for PipeWire
    try:
        result = subprocess.run(
            ["pipewire", "--version"],
            capture_output=True,
            text=True
        )
        if result.returncode == 0:
            return "pipewire"
    except FileNotFoundError:
        pass
    
    # Check for PulseAudio
    try:
        result = subprocess.run(
            ["pulseaudio", "--check"],
            capture_output=True
        )
        # pulseaudio --check returns 0 if running
        return "pulseaudio"
    except FileNotFoundError:
        pass
    
    return None
```

## Writing Audio to Virtual Mic

### Raw PCM to Virtual Device:

```python
import sounddevice as sd
import numpy as np

def write_to_virtual_mic(pcm_data: bytes, sample_rate=48000):
    """Write raw PCM audio to virtual microphone"""
    
    # Convert bytes to numpy array (16-bit PCM)
    audio_array = np.frombuffer(pcm_data, dtype=np.int16)
    
    # Play to virtual device
    sd.play(audio_array, samplerate=sample_rate, 
            device="PhoneMic Virtual Microphone")
```

### Using arecord/aplay:

```bash
# Alternative: pipe audio directly
# Write PCM to virtual mic:
echo "$pcm_data" | aplay -D "PhoneMic" -f S16_LE -r 48000 -c 1
```

## System Requirements

### PipeWire:
```bash
# Arch Linux
sudo pacman -S pipewire pipewire-pulse

# Ubuntu 22.04+
sudo apt install pipewire pipewire-pulse

# Start service
systemctl --user start pipewire
```

### PulseAudio:
```bash
# Already installed on most systems
# Just ensure it's running:
pulseaudio --start
```

## Common Issues

### "Device not found"
- Virtual mic not created yet - run audio setup
- Wrong device name - check with `pactl list sources` or `pw-cli ls Node`

### "Permission denied"
- User not in audio group: `sudo usermod -a -G audio $USER`
- Log out and back in for group change to take effect

### "High latency"
- Use PipeWire instead of PulseAudio
- Check buffer settings: `pactl list sinks | grep -A 5 "Name: PhoneMic"`
- Lower buffer sizes if possible

## Testing

### List Audio Devices:
```bash
# PipeWire
pw-cli ls Node | grep -A 5 "Name:.*PhoneMic"

# PulseAudio
pactl list sources | grep -A 5 "Name:.*PhoneMic"
```

### Test Audio Flow:
```bash
# Generate test tone to virtual mic
speaker-test -D "PhoneMic" -c 1 -t sine -f 1000

# Monitor with another app (e.g., pavucontrol)
```
