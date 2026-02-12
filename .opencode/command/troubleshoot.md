---
description: "Diagnose and fix PhoneMic issues"
command: "/troubleshoot"
---

# Troubleshoot Command

Automatic diagnosis and repair of PhoneMic issues.

## Syntax

```
/troubleshoot [issue_type]
```

## Parameters

| Parameter | Description |
|-----------|-------------|
| `connection` | Phone can't connect |
| `audio` | No audio or poor quality |
| `latency` | High delay/lag |
| `general` | General issues (auto-detect) |

## Automatic Checks

The troubleshooter will check:
1. ✅ Python dependencies installed
2. ✅ Server process running
3. ✅ Port accessible (not blocked by firewall)
4. ✅ Virtual microphone created
5. ✅ Audio system working
6. ✅ Phone connection status
7. ✅ Audio levels and quality

## Output Example

```
🔍 PhoneMic Troubleshooter

Running diagnostics...

[✓] Python dependencies     - opuslib, pycryptodome, protobuf, numpy
[✓] Server process          - Running on PID 12345
[✓] Port accessibility      - Port 64738 is open
[✓] Virtual microphone      - PhoneMic created
[✓] Audio system            - PipeWire active
[?] Phone connection        - Checking...
[✓] Audio flow              - Signal detected

✅ All systems operational!

No issues found. If you're still having problems:
- Try restarting PhoneMic: /start-server
- Check phone app settings
- Use USB tethering for best results
```

## Common Issues & Fixes

### Connection Issues:
```
❌ Issue: Firewall blocking port 64738
🔧 Fix: Run "sudo ufw allow 64738/tcp"
💡 Tip: Use Tailscale to bypass firewall entirely!
   Install Tailscale on both devices for encrypted tunnel
```

### Remote Connection Issues:
```
❌ Issue: Can't connect from different network
🔧 Fix: Use Tailscale VPN!
   1. Install Tailscale on PC: curl -fsSL https://tailscale.com/install.sh | sh
   2. Install Tailscale app on phone
   3. Sign in with same account on both
   4. Connect via MagicDNS: mypc.tail1234.ts.net:64738
```

### Audio Issues:
```
❌ Issue: Virtual microphone not created
🔧 Fix: Check audio system with "pactl info"
       Restart with: /start-server
```

### Latency Issues:
```
❌ Issue: High latency on WiFi
🔧 Fix: Use USB tethering for 5x lower latency
       Connect phone via USB and enable tethering
       
❌ Issue: Tailscale latency too high
🔧 Fix: Check if using direct connection or relay
       Run: tailscale status
       Direct = Good, DERP relay = Slower but still works
```

## Interactive Mode

If issue can't be auto-fixed:
```
❌ Issue detected: [description]

Possible causes:
  1. [Cause 1]
  2. [Cause 2]
  3. [Cause 3]

Which would you like to try?
> [Prompt for user input]
```

## Related Commands

- `/start-server` - Restart server
- `/test-audio` - Test audio specifically
- `/optimize-latency` - Performance tuning
