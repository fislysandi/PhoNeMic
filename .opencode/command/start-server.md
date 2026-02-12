---
description: "Start Mumble server and create virtual microphone"
command: "/start-server"
---

# Start Server Command

Start the complete PhoneMic server stack: Mumble server (murmur) and virtual microphone.

## Syntax

```
/start-server [--port 64738] [--password phonemic123] [--mic-name PhoneMic]
```

## Parameters

| Parameter | Default | Description |
|-----------|---------|-------------|
| `--port` | 64738 | Port for Mumble server |
| `--password` | phonemic123 | Password for phone authentication |
| `--mic-name` | PhoneMic | Name for virtual microphone |

## Workflow

1. **System Setup** - Verify dependencies are installed
2. **Network Server** - Start Mumble server on specified port
3. **Audio Router** - Create virtual microphone device
4. **Connection Handler** - Display connection information

## Examples

### Basic Usage
```
/start-server
```
Starts server with defaults: port 64738, password phonemic123

### Custom Port
```
/start-server --port 5000
```
Starts server on port 5000

### Custom Password
```
/start-server --password mysecret123
```
Starts server with custom password

## Expected Output

```
✅ System dependencies verified
✅ Mumble server started on port 64738
✅ Virtual microphone 'PhoneMic' created

📱 Connection Information:
   WiFi: 192.168.1.100:64738
   USB: 192.168.42.10:64738 (recommended)
   Password: phonemic123

🎤 Virtual Microphone:
   PipeWire: PhoneMic_Source
   PulseAudio: PhoneMic Virtual Microphone

📋 Next Steps:
   1. Connect your phone (see /connect-phone)
   2. Select 'PhoneMic' as microphone in your apps
   3. Test audio with /test-audio
```

## Troubleshooting

**"Port already in use"**
- Choose a different port: `/start-server --port 5000`
- Or stop existing service: `sudo systemctl stop murmur`

**"Permission denied"**
- Run with sudo: `sudo ./phonemic.py start`
- Or add user to audio group: `sudo usermod -a -G audio $USER`

**"Firewall blocking connections"**
- Open port: `sudo ufw allow 64738/tcp`
- **Better solution**: Install Tailscale for encrypted tunnel that bypasses firewall!
  ```bash
  curl -fsSL https://tailscale.com/install.sh | sh
  sudo tailscale up
  # Then connect using MagicDNS hostname
  ```

## Related Commands

- `/connect-phone` - Show connection information (includes Tailscale options)
- `/test-audio` - Test audio routing
- `/troubleshoot` - Diagnose issues
- `/optimize-latency` - Improve performance

## Tailscale Integration

PhoneMic works great with Tailscale for secure remote access:

**Benefits:**
- 🔒 Encrypted connections (WireGuard)
- 🌍 Works across networks (phone on mobile data)
- 🏠 No firewall configuration needed
- 📛 MagicDNS - use hostnames instead of IPs

**Setup:**
1. Install Tailscale on PC: `curl -fsSL https://tailscale.com/install.sh | sh`
2. Install Tailscale app on phone
3. Sign in with same account on both
4. Use `/connect-phone` to see your MagicDNS hostname
5. Connect from anywhere!
