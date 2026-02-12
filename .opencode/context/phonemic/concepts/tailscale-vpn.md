# Tailscale Integration

## Overview

PhoneMic supports **Tailscale** for secure, cross-network connections with automatic encryption and MagicDNS.

## What is Tailscale?

Tailscale is a **Zero Config VPN** that creates a secure mesh network between your devices using WireGuard encryption.

### Key Features:
- 🔒 **Automatic Encryption** - WireGuard for all connections
- 🌍 **Cross-Network** - Works across WiFi, mobile data, anywhere
- 📛 **MagicDNS** - Use hostnames instead of IP addresses
- 🏠 **No Port Forwarding** - Works through NAT/firewall automatically
- 📱 **Mobile Apps** - Available for Android and iOS
- 🆓 **Free Tier** - Up to 20 devices for personal use

## Why Use Tailscale with PhoneMic?

### Scenario 1: Remote Access
```
PC at home (PhoneMic server)
    ↓ (Tailscale encrypted tunnel)
Phone on mobile data (4G/5G)
    
Result: Use your phone as mic from anywhere!
```

### Scenario 2: Easy Connection
```
Instead of: 192.168.1.100 (changes, hard to remember)
Use: mypc.tail1234.ts.net (always works, easy to remember)
```

### Scenario 3: Security
```
All audio traffic encrypted with WireGuard
No open ports on your firewall
No port forwarding needed
```

## Installation

### On PC (Linux):
```bash
# Install Tailscale
curl -fsSL https://tailscale.com/install.sh | sh

# Start Tailscale
sudo tailscale up

# Authenticate (opens browser)
# Follow instructions to sign in
```

### On Phone (Android/iOS):
1. Install Tailscale app from Play Store/App Store
2. Sign in with same account as PC
3. Enable "Use Tailscale subnets" if needed

## MagicDNS

### What is MagicDNS?
MagicDNS automatically assigns hostnames to your devices:

```
mypc.tail1234.ts.net  → 100.64.0.1 (PC)
myphone.tail1234.ts.net → 100.64.0.2 (Phone)
```

### Enable MagicDNS:
```bash
# On PC
sudo tailscale up --accept-dns

# Or in Tailscale admin console:
# DNS → MagicDNS → Enable
```

## Connection Methods

### Method 1: USB Tethering (Lowest Latency)
```
Best for: When phone is physically connected to PC
Latency: 5-15ms
Security: Local only, no encryption needed
```

### Method 2: Tailscale (Best for Remote)
```
Best for: Phone on different network (mobile data)
Latency: 15-40ms (still excellent!)
Security: WireGuard encrypted
Setup: Just install Tailscale on both devices
```

### Method 3: Local WiFi (No Tailscale)
```
Best for: Same network, no VPN needed
Latency: 20-50ms
Security: Local network only
Limitation: Only works on same WiFi
```

## PhoneMic Configuration

### Server Binding:
```python
# In phonemic_server.py
# Bind to all interfaces (includes Tailscale)
server.bind(('0.0.0.0', 64738))

# Or bind to Tailscale only
server.bind(('100.64.0.1', 64738))
```

### Connection Examples:

**With Tailscale (MagicDNS):**
```
Address: mypc.tail1234.ts.net
Port: 64738
Password: phonemic123
```

**With Tailscale (IP):**
```
Address: 100.64.0.1
Port: 64738
Password: phonemic123
```

**Without Tailscale (USB):**
```
Address: 192.168.42.10
Port: 64738
Password: phonemic123
```

## Latency Comparison

| Connection | Latency | Use Case |
|-----------|---------|----------|
| USB Tethering | 5-15ms | Best performance, local only |
| Tailscale (local) | 15-30ms | Encrypted, still fast |
| Tailscale (remote) | 30-60ms | Cross-network, secure |
| WiFi (no Tailscale) | 20-50ms | Simple, local only |
| Direct Internet | 50-200ms | Requires port forwarding |

## Security Benefits

### Without Tailscale:
- Audio transmitted over local network (unencrypted by default)
- Firewall may block connections
- Need to manage port forwarding for remote access

### With Tailscale:
- ✅ All audio encrypted with WireGuard (ChaCha20-Poly1305)
- ✅ No firewall configuration needed (encrypted tunnel)
- ✅ No port forwarding required
- ✅ Works from any network securely
- ✅ Device authentication required

## Troubleshooting

### "Cannot resolve MagicDNS name"
```bash
# Check if MagicDNS is enabled
sudo tailscale status

# Should show hostname
# 100.64.0.1  mypc.tail1234.ts.net  linux  -

# If not, re-authenticate with DNS:
sudo tailscale up --accept-dns
```

### "Connection refused on Tailscale IP"
```bash
# Check if PhoneMic is binding to all interfaces
# Server should bind to 0.0.0.0 (all interfaces)
# NOT just 127.0.0.1 (localhost only)

# Verify Tailscale connection:
ping 100.64.0.1  # Should work from phone
```

### "High latency on Tailscale"
- Check which Tailscale DERP relay is being used
- Use `tailscale status` to see connection path
- Direct connection is faster than relay

## Best Practices

1. **Use USB when possible** - Lowest latency, simplest setup
2. **Use Tailscale for remote** - Secure, works from anywhere
3. **Enable MagicDNS** - Easier than remembering IPs
4. **Keep Tailscale connected** - On both phone and PC
5. **Monitor latency** - Use `/optimize-latency` command

## Free Tier Limits

Tailscale free personal plan:
- ✅ Up to 20 devices
- ✅ Unlimited bandwidth
- ✅ All features included
- ✅ Community support

Perfect for PhoneMic use!

## Alternative: Headscale

For self-hosted Tailscale-compatible server:
- https://github.com/juanfont/headscale
- Host your own control server
- Same WireGuard technology
- Full control over your network
