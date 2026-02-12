---
description: "Test audio routing from phone to virtual mic"
command: "/test-audio"
---

# Test Audio Command

Test the complete audio pipeline from phone to virtual microphone.

## Syntax

```
/test-audio [--duration 10]
```

## Parameters

| Parameter | Default | Description |
|-----------|---------|-------------|
| `--duration` | 10 | Test duration in seconds |

## How It Works

1. Monitors audio levels on virtual microphone
2. Shows real-time audio activity
3. Detects if audio is flowing properly
4. Reports any issues

## Output Example

```
🎤 Audio Test

Status: Testing...

Virtual Microphone: PhoneMic
Audio System: PipeWire
Sample Rate: 48000 Hz

Real-time Levels:
[████████░░] -12dB  ▲
[██████░░░░] -18dB  ▼
[█████████░] -10dB  ▲
[███████░░░] -15dB  ▼

✅ Audio is flowing!
   - Signal detected
   - Good levels
   - No dropouts

📋 Test Summary:
   Duration: 10 seconds
   Signal present: Yes
   Quality: Good
   Latency estimate: ~25ms

💡 Next Steps:
   - Open your application (Discord, Zoom, etc.)
   - Select "PhoneMic" as microphone
   - Start using your phone as wireless mic!
```

## Testing Steps

1. **Run test**: `/test-audio`
2. **Speak into phone**: Say "Testing 1 2 3"
3. **Watch levels**: You should see activity bars
4. **Check results**: Should show "✅ Audio is flowing"

## Troubleshooting

**"❌ No audio detected"**
- Is phone connected? Check with `/connect-phone`
- Is phone transmitting? Check Mumble app is not muted
- Is virtual mic created? Run `/start-server` again

**"⚠️ Low audio levels"**
- Increase phone microphone sensitivity
- Speak closer to phone
- Check PhoneMic volume in audio settings

**"⚠️ Dropouts detected"**
- Switch to USB tethering (more reliable)
- Move closer to WiFi router
- Check for interference

## Related Commands

- `/start-server` - Create virtual mic
- `/connect-phone` - Verify connection
- `/optimize-latency` - Improve performance
- `/troubleshoot` - Full diagnostics
