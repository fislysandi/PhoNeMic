# PhoneMic 📱🎤

Use your Android or iOS phone as a wireless microphone for your Linux PC via the Mumble protocol.

A pure Python implementation inspired by [broo](https://github.com/siddhpant/broo), but simplified, automated, and with **no external mumble-server required!**

## Why PhoneMic?

- ✅ **Pure Python** - No external mumble-server/murmur needed
- ✅ **No Android app development** - Works with existing Mumble clients
- ✅ **Low latency** (~20-100ms depending on connection)
- ✅ **High quality** - Opus codec with configurable bitrate
- ✅ **No root required** on phone
- ✅ **USB tethering support** - For minimal latency
- ✅ **Tailscale support** - Connect from anywhere in the world
- ✅ **Fast setup** - Uses [uv](https://github.com/astral-sh/uv) for lightning-fast dependency management

## How It Works

```
Phone (Mumla/Mumble App) → TCP/UDP → Python Server → Opus Decode → Virtual Mic → Applications
```

1. Starts a pure Python Mumble server on your PC
2. Creates a virtual microphone using PipeWire/PulseAudio
3. Receives and decodes Opus audio from your phone
4. Routes decoded PCM audio to the virtual mic
5. You connect via **Mumla** (Android) or **Mumble** (iOS) app
6. Select "PhoneMic" as your microphone in any application!

## Requirements

- Linux with PipeWire or PulseAudio
- Python 3.8+
- [uv](https://github.com/astral-sh/uv) (fast Python package manager)
- Phone apps:
  - Android: [Mumla](https://f-droid.org/packages/se.lublin.mumla/) (F-Droid) or Mumble (Play Store)
  - iOS: [Mumble](https://apps.apple.com/us/app/mumble/443472808) (App Store)

## Quick Start with uv

### 1. Install uv (if not already)

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

Or see: https://docs.astral.sh/uv/getting-started/installation/

### 2. Clone and Setup

```bash
git clone <repository-url>
cd phonemic

# Create virtual environment and install dependencies
uv venv
source .venv/bin/activate
uv pip install -r requirements.txt
```

**Why uv?** It's 10-100x faster than pip with better dependency resolution!

### 3. Run PhoneMic

```bash
./phonemic.py start
```

Follow the on-screen instructions to connect your phone!

## Alternative: Using pyproject.toml

If you prefer the modern Python workflow:

```bash
# Sync all dependencies (reads pyproject.toml)
uv sync

# Run
./phonemic.py start
```

## Usage

### Start PhoneMic

```bash
./phonemic.py start
# or just
./phonemic.py
```

### Check Status

```bash
./phonemic.py status
```

### Stop PhoneMic

```bash
./phonemic.py stop
```

### Custom Configuration

```bash
./phonemic.py --port 5000 --password mysecret
./phonemic.py start --host 127.0.0.1
```

## Phone Setup

### Android (Mumla App)

1. Install **Mumla** from F-Droid or Google Play
2. Open Mumla
3. Add server:
   - **Address**: Your PC's IP (shown in PhoneMic output)
   - **Port**: 64738 (or custom)
   - **Password**: phonemic123 (or custom)
   - **Username**: phone (or any name)
4. Connect!

### iOS (Mumble App)

1. Install **Mumble** from App Store
2. Add server with same settings as above
3. Connect!

## Using the Microphone

Once connected, select **"PhoneMic Virtual Microphone"** as your input device in:

- Discord
- Zoom
- OBS Studio
- Google Meet
- Any other app!

## Tailscale Support (Connect from Anywhere)

PhoneMic automatically detects and displays Tailscale connection info:

```bash
# Install Tailscale
# https://tailscale.com/download

# Connect both devices to Tailscale
tailscale up

# Run PhoneMic
./phonemic.py start

# Connect your phone using the Tailscale IP or MagicDNS hostname
```

## Low Latency Mode (USB Tethering)

For the lowest possible latency (~20-30ms):

1. Connect phone to PC via USB
2. Enable **USB Tethering** on your phone
3. Run PhoneMic
4. Connect via the USB network IP (usually 192.168.42.x)

This bypasses WiFi latency completely!

## File Structure

```
phonemic/
├── phonemic.py              # CLI management script
├── phonemic_server.py       # Pure Python Mumble server
├── requirements.txt         # Python dependencies
├── pyproject.toml          # Modern Python config
├── .gitignore              # Git ignore file
└── README.md               # This file
```

## Updating Dependencies

```bash
# Update all packages
uv pip install -r requirements.txt --upgrade

# Or sync with pyproject.toml
uv sync
```

## Troubleshooting

### "uv: command not found"

Install uv:
```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
# Restart your shell or run:
export PATH="$HOME/.cargo/bin:$PATH"
```

### Missing Python packages

The script will auto-install them with uv. If that fails:
```bash
uv pip install -r requirements.txt
```

### "No audio in apps"

Make sure to select the correct input:
- PipeWire: "PhoneMic Virtual Microphone"
- PulseAudio: "PhoneMic"

### Connection refused

Check your firewall:
```bash
# Allow port 64738
sudo ufw allow 64738/tcp
sudo ufw allow 64738/udp
```

### High latency

- Use USB tethering
- Keep phone close to router
- Close other apps on phone
- Lower WiFi congestion (use 5GHz band)
- Check Tailscale latency if using VPN

### Audio quality issues

- Ensure stable network connection
- Use USB tethering for best quality
- Check PipeWire/PulseAudio settings
- Lower Opus complexity in Mumble app

## Comparison with Other Methods

| Method | Latency | Setup | Android 16 | Pure Python | Root |
|--------|---------|-------|------------|-------------|------|
| **PhoneMic** | Low | Easy | ✅ | ✅ | No |
| WO Mic | Medium | Easy | ✅ | ❌ | No |
| AudioRelay | Low | Easy | ✅ | ❌ | No |
| Custom Kivy App | Low | Hard | ❌ | ✅ | No |
| ADB Audio | Very Low | Hard | ✅ | ❌ | Sometimes |

## Technical Details

- **Protocol**: Mumble (implemented in pure Python)
- **Codec**: Opus (decoded to 48kHz PCM)
- **Audio System**: PipeWire/PulseAudio virtual source
- **Default Port**: 64738 (TCP + UDP)
- **Authentication**: Password-based
- **Max Users**: Configurable (default: 10)
- **Sample Rate**: 48kHz
- **Frame Size**: 960 samples (10ms)

## Architecture

```
┌─────────────────┐     TCP/UDP      ┌──────────────────┐
│   Phone App     │ ───────────────→ │  PhoneMic Server │
│ (Mumla/Mumble)  │   Mumble Proto   │  (Pure Python)   │
└─────────────────┘                  └────────┬─────────┘
                                              │
                                         Opus Decode
                                              │
                                              ▼
                                     ┌──────────────────┐
                                     │  Virtual Mic     │
                                     │ (PipeWire/PA)    │
                                     └────────┬─────────┘
                                              │
                                              ▼
                                     ┌──────────────────┐
                                     │  Applications    │
                                     │ (Discord/Zoom)   │
                                     └──────────────────┘
```

## Credits

Inspired by [broo](https://github.com/siddhpant/broo) by Siddh Raman Pant.

## License

AGPL-3.0

## Contributing

Contributions welcome! This is a pure Python implementation that should remain simple and focused.

## Development

```bash
# Setup dev environment
uv venv
source .venv/bin/activate
uv pip install -r requirements.txt

# Run tests (if any)
# uv run pytest

# Type checking (optional)
# uv pip install mypy
# uv run mypy phonemic.py
```
