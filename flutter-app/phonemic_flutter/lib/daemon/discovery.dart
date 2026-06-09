import 'dart:io';

import '../models/config.dart';
import '../models/result.dart';

/// Peer discovery for all supported transports (Wi-Fi, ADB, Bluetooth).
class PeerDiscovery {
  /// Discover peers for a given transport type.
  static Future<PeerDiscoveryResult> discover(TransportType transport) async {
    switch (transport) {
      case TransportType.wifi:
        return _discoverWifiPeers();
      case TransportType.usb:
        return _discoverUsbPeers();
      case TransportType.adb:
        return _discoverAdbPeers();
      case TransportType.bluetooth:
        return _discoverBluetoothPeers();
    }
  }

  /// Ensure a transport connection is possible for the given peer.
  static Future<PhonemicResult> ensureConnectable(
    TransportType transport,
    String? peer,
  ) async {
    switch (transport) {
      case TransportType.usb:
        return _ensureUsbConnectable(peer);
      case TransportType.adb:
        return _ensureAdbConnectable(peer);
      case TransportType.bluetooth:
        return _ensureBluetoothConnectable(peer);
      case TransportType.wifi:
        return PhonemicResult.ok({'peer': peer});
    }
  }

  /// Discover Wi-Fi peers via `ip neigh show`.
  static Future<PeerDiscoveryResult> _discoverWifiPeers() async {
    try {
      final result = await Process.run('ip', ['neigh', 'show']);
      if (result.exitCode != 0) {
        return PeerDiscoveryResult(
          ok: false,
          error: PhonemicError(
            type: 'network',
            message: 'Failed to discover Wi-Fi peers',
            hint: 'Check local network access',
          ),
        );
      }

      final peers = _parseIpNeighPeers(result.stdout.toString());
      return PeerDiscoveryResult(
        ok: true,
        transport: 'wifi',
        peers: peers,
        source: 'ip-neigh',
      );
    } catch (e) {
      return PeerDiscoveryResult(
        ok: false,
        error: PhonemicError(
          type: 'network',
          message: 'Wi-Fi discovery failed',
          hint: e.toString(),
        ),
      );
    }
  }

  /// Discover USB peers via `adb devices`.
  static Future<PeerDiscoveryResult> _discoverUsbPeers() async {
    final result = await _discoverAdbDevices();
    if (!result.ok) return result;

    // USB peers are ADB devices without a port (host:port means network)
    final usbPeers = result.peers.where((p) => !p.contains(':')).toList();
    return PeerDiscoveryResult(
      ok: true,
      transport: 'usb',
      peers: usbPeers,
      source: 'adb-devices',
    );
  }

  /// Discover ADB peers.
  static Future<PeerDiscoveryResult> _discoverAdbPeers() async {
    return _discoverAdbDevices();
  }

  /// Run `adb devices -l` and parse output.
  static Future<PeerDiscoveryResult> _discoverAdbDevices() async {
    try {
      final result = await Process.run('adb', ['devices', '-l']);
      if (result.exitCode != 0) {
        return PeerDiscoveryResult(
          ok: false,
          error: PhonemicError(
            type: 'network',
            message: 'Failed to discover ADB devices',
            hint: 'Install adb and confirm device access',
          ),
        );
      }

      final peers = _parseAdbDevices(result.stdout.toString());
      return PeerDiscoveryResult(
        ok: true,
        peers: peers,
        source: 'adb-devices',
      );
    } catch (e) {
      return PeerDiscoveryResult(
        ok: false,
        error: PhonemicError(
          type: 'network',
          message: 'ADB discovery failed',
          hint: e.toString(),
        ),
      );
    }
  }

  /// Discover Bluetooth peers via `bluetoothctl`.
  static Future<PeerDiscoveryResult> _discoverBluetoothPeers() async {
    if (!await _bluetoothAvailable()) {
      return PeerDiscoveryResult(
        ok: false,
        error: PhonemicError(
          type: 'bluetooth',
          message: 'Bluetooth not available',
          hint: 'Install bluez and ensure Bluetooth is enabled',
        ),
      );
    }

    try {
      // Get paired devices
      final paired = await Process.run('bluetoothctl', ['devices', 'paired']);
      if (paired.exitCode != 0) {
        return PeerDiscoveryResult(
          ok: false,
          error: PhonemicError(
            type: 'bluetooth',
            message: 'Failed to list Bluetooth devices',
          ),
        );
      }

      // Also get all known devices
      final all = await Process.run('bluetoothctl', ['devices']);
      final allPeers = _parseBluetoothDevices(all.stdout.toString());
      final pairedPeers = _parseBluetoothDevices(paired.stdout.toString());

      // Merge, preferring names
      final merged = <String, String>{};
      for (final p in pairedPeers) {
        final parts = p.split(' ');
        if (parts.length >= 2) {
          merged[parts[0]] = parts.sublist(1).join(' ');
        }
      }
      for (final p in allPeers) {
        final parts = p.split(' ');
        if (parts.length >= 2 && !merged.containsKey(parts[0])) {
          merged[parts[0]] = parts.sublist(1).join(' ');
        }
      }

      final peers = merged.entries
          .map((e) => e.value.isNotEmpty ? e.value : e.key)
          .toList();

      if (peers.isEmpty) {
        return PeerDiscoveryResult(
          ok: false,
          error: PhonemicError(
            type: 'bluetooth',
            message: 'No Bluetooth devices found',
            hint: 'Pair devices using bluetoothctl or system settings',
          ),
        );
      }

      return PeerDiscoveryResult(
        ok: true,
        transport: 'bluetooth',
        peers: peers,
        source: 'bluetoothctl',
      );
    } catch (e) {
      return PeerDiscoveryResult(
        ok: false,
        error: PhonemicError(
          type: 'bluetooth',
          message: 'Bluetooth discovery failed',
          hint: e.toString(),
        ),
      );
    }
  }

  /// Ensure USB transport is connectable.
  static Future<PhonemicResult> _ensureUsbConnectable(String? peer) async {
    final devices = await _discoverAdbDevices();
    if (!devices.ok) {
      return PhonemicResult.fail(
        'network',
        devices.error!.message,
        hint: devices.error!.hint,
      );
    }

    final usbPeers = devices.peers.where((p) => !p.contains(':')).toList();
    if (usbPeers.isEmpty) {
      return PhonemicResult.fail(
        'network',
        'No USB Android device detected',
        hint: 'Connect phone over USB and enable USB debugging',
      );
    }

    return PhonemicResult.ok({
      'peer': peer?.trim().isNotEmpty == true ? peer!.trim() : usbPeers.first,
    });
  }

  /// Ensure ADB transport is connectable.
  static Future<PhonemicResult> _ensureAdbConnectable(String? peer) async {
    final value = peer?.trim();
    final devices = await _discoverAdbDevices();

    if (value != null && value.contains(':')) {
      // host:port — try connecting
      try {
        final result = await Process.run('adb', ['connect', value]);
        final text = result.stdout.toString().toLowerCase();
        if (result.exitCode == 0 &&
            (text.contains('connected to') || text.contains('already connected'))) {
          return PhonemicResult.ok({'peer': value});
        }
        return PhonemicResult.fail(
          'network',
          'ADB connect failed',
          hint: 'Verify the device endpoint is reachable',
        );
      } catch (e) {
        return PhonemicResult.fail('network', 'ADB connect failed', hint: e.toString());
      }
    }

    if (!devices.ok) {
      return PhonemicResult.fail('network', devices.error!.message);
    }

    if (value != null && devices.peers.contains(value)) {
      return PhonemicResult.ok({'peer': value});
    }

    if (value == null && devices.peers.isNotEmpty) {
      return PhonemicResult.ok({'peer': devices.peers.first});
    }

    return PhonemicResult.fail(
      'network',
      'ADB device not available',
      hint: 'Run adb devices and choose a connected serial',
    );
  }

  /// Ensure Bluetooth transport is connectable.
  static Future<PhonemicResult> _ensureBluetoothConnectable(String? peer) async {
    final devices = await _discoverBluetoothPeers();
    if (!devices.ok) {
      return PhonemicResult.fail(
        'bluetooth',
        devices.error?.message ?? 'Bluetooth unavailable',
      );
    }

    final value = peer?.trim();
    if (value == null || value.isEmpty) {
      if (devices.peers.isNotEmpty) {
        return PhonemicResult.ok({'peer': devices.peers.first});
      }
      return PhonemicResult.fail(
        'bluetooth',
        'No Bluetooth device specified',
        hint: 'Provide device name or MAC address',
      );
    }

    // Try connecting
    try {
      final mac = _resolveBtMac(value, devices);
      if (mac == null) {
        return PhonemicResult.fail(
          'bluetooth',
          'Device not found',
          hint: 'Provide MAC address or pair device first',
        );
      }

      final result = await Process.run('bluetoothctl', ['connect', mac]);
      final output = result.stdout.toString().toLowerCase();
      if (result.exitCode == 0 ||
          output.contains('connection successful') ||
          output.contains('connected')) {
        return PhonemicResult.ok({'peer': value});
      }

      return PhonemicResult.fail(
        'bluetooth',
        'Bluetooth connection failed',
        hint: 'Check that the device is paired and in range',
      );
    } catch (e) {
      return PhonemicResult.fail('bluetooth', 'Connection failed', hint: e.toString());
    }
  }

  static String? _resolveBtMac(String value, PeerDiscoveryResult devices) {
    // Check if it's already a MAC
    if (RegExp(r'^([0-9A-Fa-f]{2}:){5}[0-9A-Fa-f]{2}$').hasMatch(value)) {
      return value;
    }
    // Try to find by name
    // (Bluetooth device names are stored in the peers list)
    return null;
  }

  static List<String> _parseIpNeighPeers(String output) {
    final peers = <String>{};
    for (final line in output.split('\n')) {
      final ipMatch =
          RegExp(r'\b(?:\d{1,3}\.){3}\d{1,3}\b').firstMatch(line);
      if (ipMatch != null &&
          !line.contains('FAILED') &&
          !line.contains('INCOMPLETE') &&
          ipMatch.group(0) != '127.0.0.1') {
        peers.add(ipMatch.group(0)!);
      }
    }
    return peers.toList()..sort();
  }

  static List<String> _parseAdbDevices(String output) {
    final lines = output.split('\n').skip(1);
    final devices = <String>[];
    for (final line in lines) {
      final trimmed = line.trim();
      if (trimmed.isEmpty) continue;
      final parts = trimmed.split(RegExp(r'\s+'));
      if (parts.length >= 2 && parts[1] == 'device') {
        devices.add(parts[0]);
      }
    }
    return devices;
  }

  static List<String> _parseBluetoothDevices(String output) {
    final devices = <String>[];
    for (final line in output.split('\n')) {
      final trimmed = line.trim();
      if (trimmed.isEmpty) continue;
      // Format: "Device AA:BB:CC:DD:EE:FF Device Name"
      final parts = trimmed.split(RegExp(r'\s+'));
      if (parts.length >= 2 &&
          RegExp(r'^([0-9A-Fa-f]{2}:){5}[0-9A-Fa-f]{2}$')
              .hasMatch(parts[0])) {
        devices.add(parts.sublist(1).join(' '));
      }
    }
    return devices;
  }

  static Future<bool> _bluetoothAvailable() async {
    try {
      final result = await Process.run('which', ['bluetoothctl']);
      return result.exitCode == 0;
    } catch (_) {
      return false;
    }
  }
}
