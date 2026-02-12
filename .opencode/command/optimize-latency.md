---
description: "Optimize PhoneMic for lowest latency"
command: "/optimize-latency"
---

# Optimize Latency Command

Analyze and optimize PhoneMic for minimal audio delay.

## Syntax

```
/optimize-latency [--auto-fix]
```

## Parameters

| Parameter | Description |
|-----------|-------------|
| `--auto-fix` | Automatically apply recommended optimizations |

## Analysis Output

```
⚡ PhoneMic Latency Optimization

Current Latency Analysis:
┌─────────────────┬──────────┬──────────┐
│ Component       │ Current  │ Target   │
├─────────────────┼──────────┼──────────┤
│ Phone capture   │ 15ms     │ 10ms     │
│ Opus encode     │ 5ms      │ 5ms      │
│ Network (WiFi)  │ 45ms     │ 20ms     │ ⚠️ HIGH
│ Server process  │ 3ms      │ 5ms      │ ✓
│ Opus decode     │ 2ms      │ 2ms      │ ✓
│ Audio system    │ 12ms     │ 10ms     │
├─────────────────┼──────────┼──────────┤
│ TOTAL           │ 82ms     │ 52ms     │
└─────────────────┴──────────┴──────────┘

💡 Recommendations (highest impact first):

1. ⭐ USE USB TETHERING (Impact: -30ms)
   Connect phone via USB and enable tethering
   Expected latency: 52ms → 22ms

2. Switch to 5GHz WiFi (Impact: -15ms)
   Current: 2.4GHz
   Less congestion, lower latency

3. Optimize PipeWire (Impact: -5ms)
   Reduce buffer size
   Command: pw-metadata -n settings 0 clock.force-quantum 256

4. Close network apps (Impact: -10ms)
   Streaming, downloads, etc.
   Reduce network congestion

Apply automatic fixes? [y/N]: 
```

## Optimization Strategies

### 1. Use USB Tethering (Best)
**Impact**: Reduces latency by 30-50ms
**How**:
1. Connect phone to PC via USB
2. Enable "USB Tethering" in phone settings
3. Connect to USB IP (usually 192.168.42.x)
4. Use `/connect-phone` to get USB IP

### 2. Use Tailscale (Best for Remote)
**Impact**: Consistent latency across networks (20-40ms)
**How**:
1. Install Tailscale on PC: `curl -fsSL https://tailscale.com/install.sh | sh`
2. Install Tailscale app on phone
3. Sign in with same account
4. Connect via MagicDNS hostname
5. Works from anywhere with mobile data!

**Benefits:**
- 🔒 Encrypted (WireGuard)
- 🌍 Works across networks
- 🏠 No firewall/port forwarding needed
- 📛 Use hostname instead of IP

### 3. 5GHz WiFi
**Impact**: Reduces latency by 10-20ms
**How**:
- Connect to 5GHz network instead of 2.4GHz
- Less congested, faster response

### 4. Audio System Tuning
**Impact**: Reduces latency by 5-10ms

**PipeWire:**
```bash
# Reduce buffer size
pw-metadata -n settings 0 clock.force-quantum 256

# Check current latency
pw-top
```

**PulseAudio:**
```bash
# Check latency
pactl list sinks | grep Latency
```

### 5. Network Optimization
**Impact**: Reduces latency by 5-15ms
- Close streaming apps (YouTube, Netflix)
- Pause downloads
- Disconnect other devices
- Move closer to router

## Expected Results

| Configuration | Latency | Quality |
|--------------|---------|---------|
| WiFi (default) | 80-120ms | Good |
| WiFi (optimized) | 50-80ms | Good |
| USB Tethering | 20-50ms | Excellent |
| USB (optimized) | 15-30ms | Excellent |

## Related Commands

- `/test-audio` - Check current latency
- `/troubleshoot` - If optimizations don't work
- `/connect-phone` - Get connection info

## Tips

- USB tethering is always best for latency
- 5GHz WiFi is better than 2.4GHz
- Keep phone charged (power saving increases latency)
- Close unnecessary apps on phone
