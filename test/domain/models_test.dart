import 'package:flutter_test/flutter_test.dart';
import 'package:phonemic/domain/models.dart';

void main() {
  group('Config', () {
    test('constants are set as expected', () {
      expect(Config.appName, 'phonemic');
      expect(Config.defaultSampleRate, 48000);
      expect(Config.supportedTransports, equals(['usb', 'adb', 'wifi', 'bluetooth']));
    });
  });

  group('Peer', () {
    test('toJson/fromJson round trip', () {
      final peer = Peer(name: 'Alice', address: '192.168.1.2', transport: 'wifi');
      final json = peer.toJson();
      final recovered = Peer.fromJson(json);
      expect(recovered.name, 'Alice');
      expect(recovered.address, '192.168.1.2');
      expect(recovered.transport, 'wifi');
    });
  });

  group('BridgeError', () {
    test('toJson/fromJson round trip', () {
      final err = BridgeError(type: 'connection-failed', message: 'Failed to connect', hint: 'Check USB');
      final json = err.toJson();
      final recovered = BridgeError.fromJson(json);
      expect(recovered.type, 'connection-failed');
      expect(recovered.message, 'Failed to connect');
      expect(recovered.hint, 'Check USB');
    });
  });

  group('BridgeResult', () {
    test('serialize/deserialize with data (Peer)', () {
      final peer = Peer(name: 'Bob', address: null, transport: 'usb');
      final result = BridgeResult<Peer>(ok: true, data: peer);
      final json = result.toJson((p) => p?.toJson() ?? {});
      final recovered = BridgeResult<Peer>.fromJson(json, (Map<String, dynamic> j) => Peer.fromJson(j));
      expect(recovered.ok, true);
      expect(recovered.data?.name, 'Bob');
      expect(recovered.data?.transport, 'usb');
    });

    test('serialize/deserialize with error', () {
      final err = BridgeError(type: 'validation', message: 'Invalid', hint: 'Hint');
      final result = BridgeResult<Peer>(ok: false, error: err);
      final json = result.toJson((p) => p?.toJson() ?? {});
      final recovered = BridgeResult<Peer>.fromJson(json, (Map<String, dynamic> j) => Peer.fromJson(j));
      expect(recovered.ok, false);
      expect(recovered.error?.type, 'validation');
      expect(recovered.error?.message, 'Invalid');
      expect(recovered.error?.hint, 'Hint');
    });
  });

  group('ConnectionState', () {
    test('initial state', () {
      final init = ConnectionState.initial();
      expect(init.connected, false);
      expect(init.streaming, false);
      expect(init.selectedTransport, isNull);
      expect(init.peer, isNull);
      expect(init.error, isNull);
      expect(init.daemonStatus, isNull);
    });

    test('copyWith updates fields correctly', () {
      final init = ConnectionState.initial();
      final updated = init.copyWith(
        connected: true,
        streaming: true,
        daemonStatus: 'running',
      );
      expect(updated.connected, true);
      expect(updated.streaming, true);
      expect(updated.daemonStatus, 'running');
    });
  });
}
