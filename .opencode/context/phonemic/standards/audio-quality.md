# Audio Quality Standards

## Quality Targets

### Speech Quality:
- **Excellent**: Clear, natural speech
- **No artifacts**: No dropouts, crackling, or distortion
- **Consistent**: Stable quality throughout call

### Technical Specifications:
- **Sample Rate**: 48kHz (Mumble standard)
- **Channels**: Mono (1 channel)
- **Codec**: Opus (adaptive bitrate)
- **Bitrate**: 16-32 kbps (automatic)

## Testing Criteria

### 1. Clarity Test
```
Test: Speak normally into phone
Expected: Clear speech on PC, every word intelligible
Pass: No need to repeat, natural conversation possible
```

### 2. Noise Test
```
Test: Speak with background noise
Expected: Voice clear above noise, minimal noise amplification
Pass: Usable in moderate noise environment
```

### 3. Latency Test
```
Test: Clap near phone, observe response
Expected: Immediate response (< 100ms)
Pass: No noticeable delay in conversation
```

### 4. Stability Test
```
Test: Continuous use for 30 minutes
Expected: No dropouts, consistent quality
Pass: Stable throughout test period
```

## Quality Metrics

### Signal-to-Noise Ratio (SNR):
- **Target**: > 30dB
- **Minimum**: > 20dB

### Frequency Response:
- **Range**: 100Hz - 8kHz (voice range)
- **Flatness**: ±3dB within range

### Dynamic Range:
- **Target**: > 40dB
- **Compression**: Minimal, natural

## Opus Configuration

### Decoder Settings:
```python
# Standard Mumble settings
decoder = opuslib.Decoder(
    fs=48000,      # 48kHz sample rate
    channels=1     # Mono
)

# Frame size (20ms)
FRAME_SIZE = 960  # 48000 * 0.02
```

### Quality Tuning:
```python
# If quality issues occur:
# 1. Check for packet loss
# 2. Verify Opus decoder initialized correctly
# 3. Check audio system sample rate matches
```

## Common Quality Issues

### Choppy Audio:
**Causes:**
- Network packet loss
- Buffer underruns
- WiFi interference

**Solutions:**
- Use USB tethering
- Increase jitter buffer (trade latency for stability)
- Check WiFi signal strength

### Robot Voice / Metallic Sound:
**Causes:**
- Opus decoder errors
- Corrupted packets
- Wrong sample rate

**Solutions:**
- Restart server
- Check decoder initialization
- Verify 48kHz throughout pipeline

### Echo / Feedback:
**Causes:**
- Speaker output feeding back to mic
- Audio routing loop

**Solutions:**
- Use headphones
- Check virtual mic routing
- Enable echo cancellation in app

### Low Volume:
**Causes:**
- Phone mic gain too low
- Audio system volume
- Application gain settings

**Solutions:**
- Increase phone mic sensitivity
- Check PipeWire/PulseAudio volume
- Adjust application input gain

## Acceptance Criteria

- ✅ Clear speech without artifacts
- ✅ Stable quality over time
- ✅ < 5% packet loss
- ✅ Usable for video calls/meetings
- ❌ Frequent dropouts or distortion
- ❌ Robot voice or artifacts
- ❌ Echo or feedback

## Optimization Checklist

- [ ] Phone mic sensitivity appropriate
- [ ] Virtual mic volume at 100%
- [ ] Application input gain set correctly
- [ ] No other apps using microphone
- [ ] USB tethering preferred over WiFi
- [ ] Decoder sample rate matches (48kHz)
