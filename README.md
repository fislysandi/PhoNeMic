# PhoneMic 📱🎤

Use your Android or iOS phone as a wireless microphone for your Linux PC via the Mumble protocol.

A Python implementation inspired by [broo](https://github.com/siddhpant/broo), but simplified and automated.

## Why PhoneMic?

- ✅ **No Android app development needed** - Works with existing Mumble clients
- ✅ **Low latency** (~20-100ms depending on connection)
- ✅ **High quality** - Opus codec with configurable bitrate
- ✅ **No root required** on phone
- ✅ **USB tethering support** - For minimal latency
- ✅ **Works on Android 16** - Unlike custom Kivy apps that crash

## How It Works

1. Sets up a local Mumble server (murmur) on your PC
2. Creates a virtual microphone using PipeWire/PulseAudio
3. Routes Mumble audio to the virtual mic
4. You connect via **Mumla** (Android) or **Mumble** (iOS) app
5. Select "PhoneMic" as your microphone in any app!

## Requirements

- Linux with PipeWire or PulseAudio
- Android: [Mumla app](https://f-droid.org/packages/se.lublin.mumla/) (F-Droid) or Mumble (Play Store)
- iOS: [Mumble app](https://apps.apple.com/us/app/mumble/id443472808) (App Store)
- Dependencies:
  - `mumble-server` (murmur)
  - `avahi-daemon` (optional, for auto-discovery)
  - Python 3.8+

### Install Dependencies (Arch Linux)

```bash
sudo pacman -S mumble avahi python
```

### Install Dependencies (Ubuntu/Debian)

```bash
sudo apt install mumble-server mumble avahi-daemon python3
```

## Quick Start

```bash
# Clone the repository
git clone <repository-url>
cd simple-phone-mic

# Run PhoneMic
./phonemic.py

# Follow the on-screen instructions to connect your phone!
```

## Usage

### Start PhoneMic

```bash
./phonemic.py
# or
./phonemic.py start
```

### Check Status

```bash
./phonemic.py status
```

### Stop PhoneMic

```bash
./phonemic.py stop
```

### Custom Port

```bash
./phonemic.py --port 5000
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

Once connected, select **"PhoneMic"** or **"PhoneMic Virtual Microphone"** as your input device in:

- Discord
- Zoom
- OBS Studio
- Google Meet
- Any other app!

## Low Latency Mode (USB Tethering)

For the lowest possible latency:

1. Connect phone to PC via USB
2. Enable **USB Tethering** on your phone
3. Run PhoneMic
4. Connect via the USB network IP (usually 192.168.42.x)

This bypasses WiFi latency completely!

## Troubleshooting

### "Murmur not found"

Install mumble-server:
```bash
# Arch
sudo pacman -S mumble

# Ubuntu
sudo apt install mumble-server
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
```

### High latency

- Use USB tethering
- Keep phone close to router
- Close other apps on phone
- Lower WiFi congestion (use 5GHz band)

## Comparison with Other Methods

| Method | Latency | Setup | Android 16 | Root Needed |
|--------|---------|-------|------------|-------------|
| **PhoneMic** | Low | Easy | ✅ Yes | No |
| WO Mic | Medium | Easy | ✅ Yes | No |
| AudioRelay | Low | Easy | ✅ Yes | No |
| Custom Kivy App | Low | Hard | ❌ No | No |
| ADB Audio | Very Low | Hard | ✅ Yes | Sometimes |

## Technical Details

- **Protocol**: Mumble (Murmur server)
- **Codec**: Opus
- **Audio System**: PipeWire/PulseAudio virtual source
- **Default Port**: 64738
- **Authentication**: Password-based
- **Max Users**: 10 (configurable)

## Credits

Inspired by [broo](https://github.com/siddhpant/broo) by Siddh Raman Pant.

## License

AGPL-3.0
