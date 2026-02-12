# Setup Workflow

## Quick Start

PhoneMic setup is simple - just Python dependencies and audio system!

## Installation Steps

### 1. Install Python Dependencies

```bash
# Create virtual environment (recommended)
python -m venv venv
source venv/bin/activate

# Install required packages
pip install opuslib pycryptodome protobuf numpy sounddevice
```

### 2. Verify Audio System

```bash
# Check if PipeWire is running
pipewire --version

# Or check PulseAudio
pulseaudio --check && echo "PulseAudio running"
```

### 3. Start PhoneMic

```bash
# Start server and virtual mic
./phonemic.py start

# Or use the commands:
/start-server
```

### 4. Connect Phone

1. Install Mumla (Android) or Mumble (iOS)
2. Add server with IP shown in terminal
3. Connect and start using!

## Complete Setup Workflow

### For Fresh Systems:

```
┌─────────────────────────────────────────┐
│  1. Check Python (3.8+)                 │
│     python --version                    │
└──────────────────┬──────────────────────┘
                   │
┌──────────────────▼──────────────────────┐
│  2. Install Python packages             │
│     pip install opuslib pycryptodome    │
│                 protobuf numpy          │
└──────────────────┬──────────────────────┘
                   │
┌──────────────────▼──────────────────────┐
│  3. Check audio system                  │
│     pipewire --version                  │
└──────────────────┬──────────────────────┘
                   │
┌──────────────────▼──────────────────────┐
│  4. Start PhoneMic                      │
│     ./phonemic.py start                 │
└──────────────────┬──────────────────────┘
                   │
┌──────────────────▼──────────────────────┐
│  5. Connect phone                       │
│     Use Mumla/Mumble apps               │
└─────────────────────────────────────────┘
```

## Troubleshooting Setup Issues

### "ModuleNotFoundError: No module named 'opuslib'"
```bash
pip install opuslib
# If that fails, try:
pip install opuslib3
```

### "No audio system detected"
```bash
# Install PipeWire (recommended)
# Arch:
sudo pacman -S pipewire pipewire-pulse
systemctl --user enable --now pipewire

# Ubuntu 22.04+:
sudo apt install pipewire
```

### "Permission denied for audio"
```bash
# Add user to audio group
sudo usermod -a -G audio $USER
# Log out and back in!
```

## Post-Setup Verification

### Check Server:
```bash
# Server should be listening on port 64738
netstat -tlnp | grep 64738
```

### Check Virtual Mic:
```bash
# Should show PhoneMic device
pactl list sources | grep -A 2 "Name:.*PhoneMic"
```

### Test Connection:
```bash
# Try connecting from phone
# Then test with:
/test-audio
```

## Distribution-Specific Notes

### Arch Linux:
- All packages available in official repos
- PipeWire is default on new installs

### Ubuntu/Debian:
- Python 3.8+ usually pre-installed
- PipeWire available on 22.04+
- Older versions use PulseAudio

### Fedora:
- PipeWire is default
- All Python packages available

## Next Steps After Setup

1. **Test Audio**: `/test-audio` - Verify audio routing works
2. **Optimize Latency**: `/optimize-latency` - Get best performance
3. **Connect Phone**: `/connect-phone` - Show connection info
4. **Use in Apps**: Select "PhoneMic" as microphone in Discord/Zoom/etc
