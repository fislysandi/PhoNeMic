import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import '../models/result.dart';

/// Manages PipeWire virtual microphone lifecycle on Linux.
///
/// Uses `pactl` / `pw-cli` shell commands for virtual device setup
/// and `pw-cat` or direct pipe for audio writing.
class PipeWireManager {
  Process? _writerProcess;
  String? _moduleId;
  String? _audioBackend;

  /// Probe available audio backends and return status.
  Map<String, dynamic> probeBackends() {
    final hasPwCli = _commandExists('pw-cli');
    final hasPactl = _commandExists('pactl');
    final hasPwCat = _commandExists('pw-cat');

    return {
      'pw-cli': hasPwCli,
      'pactl': hasPactl,
      'pw-cat': hasPwCat,
      'preferred': hasPwCat ? 'pw-cat' : (hasPactl ? 'pactl' : 'none'),
    };
  }

  /// Create a virtual microphone sink via PipeWire/PulseAudio.
  Future<PhonemicResult> ensureVirtualMic() async {
    if (_moduleId != null) {
      return PhonemicResult.ok({'module-id': _moduleId});
    }

    // Try pw-cli first (native PipeWire)
    if (_commandExists('pw-cli')) {
      final result = await _createPwVirtualMic();
      if (result.ok) return result;
    }

    // Fall back to pactl (PulseAudio compat layer)
    if (_commandExists('pactl')) {
      final result = await _createPactlVirtualMic();
      if (result.ok) return result;
    }

    return PhonemicResult.fail(
      'pipewire',
      'No audio backend available',
      hint: 'Install pipewire-pulse or pulseaudio-utils',
    );
  }

  Future<PhonemicResult> _createPwVirtualMic() async {
    try {
      // Create a null sink with monitor channel
      final create = await Process.run('pw-cli', [
        'create-node',
        'adapter',
        '{',
        'factory.name=support.null-audio-sink',
        'node.name=phonemic-virtual-mic',
        'node.description=Phonemic Virtual Microphone',
        'media.class=Audio/Source/Virtual',
        '}',
      ]);

      if (create.exitCode != 0) {
        return PhonemicResult.fail(
          'pipewire',
          'Failed to create PipeWire virtual node',
          hint: create.stderr.toString().trim(),
        );
      }

      // Extract object id from output
      final output = create.stdout.toString();
      final idMatch = RegExp(r'id\s+(\d+)').firstMatch(output);
      _moduleId = idMatch?.group(1);
      _audioBackend = 'pw-cli';

      return PhonemicResult.ok({
        'module-id': _moduleId,
        'audio-backend': _audioBackend,
      });
    } catch (e) {
      return PhonemicResult.fail(
        'pipewire',
        'PipeWire virtual mic creation failed',
        hint: e.toString(),
      );
    }
  }

  Future<PhonemicResult> _createPactlVirtualMic() async {
    try {
      final result = await Process.run('pactl', [
        'load-module',
        'module-null-sink',
        'sink_name=phonemic_virtual_mic',
        'sink_properties=device.description=PhonemicVirtualMic',
      ]);

      if (result.exitCode != 0) {
        return PhonemicResult.fail(
          'pipewire',
          'Failed to create PulseAudio null sink',
          hint: result.stderr.toString().trim(),
        );
      }

      _moduleId = result.stdout.toString().trim();
      _audioBackend = 'pactl';

      // Also load loopback module to route monitor to source
      await Process.run('pactl', [
        'load-module',
        'module-loopback',
        'source=phonemic_virtual_mic.monitor',
      ]);

      return PhonemicResult.ok({
        'module-id': _moduleId,
        'audio-backend': _audioBackend,
      });
    } catch (e) {
      return PhonemicResult.fail(
        'pipewire',
        'PulseAudio null sink creation failed',
        hint: e.toString(),
      );
    }
  }

  /// Start the audio writer process (pw-cat or pipe).
  Future<PhonemicResult> startAudioWriter() async {
    if (_writerProcess != null) {
      return PhonemicResult.ok({'backend': _audioBackend});
    }

    if (_commandExists('pw-cat')) {
      try {
        _writerProcess = await Process.start('pw-cat', [
          '--playback',
          '--target=phonemic-virtual-mic',
          '--format=s16le',
          '--rate=48000',
          '--channels=1',
          '/dev/stdin',
        ]);

        _audioBackend = 'pw-cat';
        return PhonemicResult.ok({'backend': 'pw-cat'});
      } catch (e) {
        return PhonemicResult.fail(
          'pipewire',
          'Failed to start pw-cat writer',
          hint: e.toString(),
        );
      }
    }

    // Direct PipeWire stream write via FFI would go here
    return PhonemicResult.fail(
      'pipewire',
      'No audio writer backend available',
      hint: 'Install pipewire-pulse or wireplumber',
    );
  }

  /// Push PCM16LE audio bytes to the running writer.
  Future<PhonemicResult> pushAudioBytes(Uint8List bytes) async {
    if (_writerProcess == null || _writerProcess!.stdin.hasTerminal) {
      // Try starting writer on first push
      final startResult = await startAudioWriter();
      if (!startResult.ok) return startResult;
    }

    try {
      _writerProcess!.stdin.add(bytes);
      return PhonemicResult.ok({'written': bytes.length});
    } catch (e) {
      // Writer may have died — try recovery
      _writerProcess = null;
      return PhonemicResult.fail(
        'pipewire',
        'Audio writer write failed',
        hint: e.toString(),
      );
    }
  }

  /// Stop the audio writer and teardown virtual mic.
  Future<PhonemicResult> stopAudioWriter() async {
    try {
      await _writerProcess?.stdin.close();
      await _writerProcess?.kill();
      _writerProcess = null;
      return PhonemicResult.ok();
    } catch (e) {
      return PhonemicResult.fail(
        'pipewire',
        'Failed to stop audio writer',
        hint: e.toString(),
      );
    }
  }

  /// Teardown the virtual microphone.
  Future<PhonemicResult> teardownVirtualMic() async {
    await stopAudioWriter();

    if (_moduleId != null) {
      try {
        if (_audioBackend == 'pactl') {
          await Process.run('pactl', ['unload-module', _moduleId!]);
        }
        _moduleId = null;
      } catch (e) {
        // Non-fatal
      }
    }

    return PhonemicResult.ok();
  }

  /// Decode a base64 PCM16LE chunk to bytes.
  static Uint8List decodeBase64(String base64) {
    return base64Decode(base64);
  }

  /// Clamp gain to valid range [0.0, 4.0].
  static double clampGain(double gain) {
    return gain.clamp(0.0, 4.0);
  }

  /// Clamp target buffer ms to valid range [0, 250].
  static int clampTargetBufferMs(int ms) {
    return ms.clamp(0, 250);
  }

  /// Detect current speaker mode from PipeWire sink metadata.
  static Future<String> detectSpeakerMode() async {
    try {
      final result = await Process.run('pactl', [
        'list',
        'sinks',
        'short',
      ]);
      if (result.exitCode == 0) {
        final output = result.stdout.toString();
        // Simple heuristic: check if any sink is described as headphones
        if (output.toLowerCase().contains('headphone')) {
          return 'headphones';
        }
      }
    } catch (_) {}
    return 'unknown';
  }

  /// Get daemon status.
  Map<String, dynamic> status() {
    return {
      'audio-backend': _audioBackend,
      'module-id': _moduleId,
      'writer-active': _writerProcess != null,
      'probe': probeBackends(),
    };
  }

  void dispose() {
    teardownVirtualMic();
  }

  bool _commandExists(String cmd) {
    try {
      final result = Process.runSync('which', [cmd]);
      return result.exitCode == 0;
    } catch (_) {
      return false;
    }
  }
}
