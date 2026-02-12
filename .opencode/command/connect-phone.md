---
description: "Show connection information for phone"
command: "/connect-phone"
---

# Connect Phone Command

Display connection information for Android/iOS Mumble clients.

## Syntax

```
/connect-phone
```

## What It Shows

- Server IP addresses (WiFi and USB tethering)
- Port number
- Password
- Step-by-step connection instructions

## Output Example

```
📱 Phone Connection Information

🌐 Connection Options:
   
   ⭐ USB Tethering (Recommended for lowest latency)
      Address: 192.168.42.10:64738
      Latency: ~10ms
      
   🔒 Tailscale (Best for remote/mobile data)
      Address: mypc.tail1234.ts.net:64738
      IP: 100.64.0.1:64738
      Latency: ~25ms
      Status: ✅ Connected
      
   📶 Local WiFi
      Address: 192.168.1.100:64738
      Latency: ~30ms

🔐 Credentials:
   Port:      64738
   Password:  phonemic123
   Username:  phone (or any name)

📱 Android Setup (Mumla):

   Option A - USB (Lowest Latency):
   1. Install "Mumla" from F-Droid or Play Store
   2. Connect phone via USB, enable USB tethering
   3. In Mumla: Address: 192.168.42.10, Port: 64738
   4. Password: phonemic123, Username: phone
   5. Tap Connect
   
   Option B - Tailscale (Works Anywhere):
   1. Install "Tailscale" from Play Store
   2. Sign in with same account as PC
   3. Install "Mumla" from F-Droid or Play Store
   4. In Mumla: Address: mypc.tail1234.ts.net, Port: 64738
   5. Password: phonemic123, Username: phone
   6. Tap Connect

🍎 iOS Setup (Mumble):

   Option A - USB (Lowest Latency):
   1. Connect phone via USB, enable USB tethering
   2. In Mumble: Address: 192.168.42.10:64738
   3. Password: phonemic123, Username: phone
   4. Tap Connect
   
   Option B - Tailscale (Works Anywhere):
   1. Install "Tailscale" from App Store
   2. Sign in with same account as PC
   3. In Mumble: Address: mypc.tail1234.ts.net:64738
   4. Password: phonemic123, Username: phone
   5. Tap Connect

💡 Tips:
   • USB tethering = Lowest latency, best quality
   • Tailscale = Use from anywhere, fully encrypted
   • Install Tailscale for secure remote access!
```

## Prerequisites

- Server must be running (`/start-server`)
- Phone and PC on same network (or USB tethering)

## Troubleshooting

**"Server not running"**
- Start server first: `/start-server`

**"Cannot connect"**
- Check firewall: `sudo ufw allow 64738/tcp`
- Verify IP address is correct
- Try USB tethering for more reliable connection

## Related Commands

- `/start-server` - Start the server
- `/test-audio` - Test after connecting
- `/troubleshoot` - If connection fails
