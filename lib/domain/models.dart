// Ported minimal domain models from CLJC to Dart
// Null-safety enabled. Focused on data shapes for UI layer.

// 1) Config
class Config {
  static const String appName = 'phonemic';
  static const int defaultSampleRate = 48000;
  static const List<String> supportedTransports = ['usb', 'adb', 'wifi', 'bluetooth'];
}

// 2) TransportType (enum)
enum TransportType { usb, adb, wifi, bluetooth }

// 3) Peer
class Peer {
  final String name;
  final String? address;
  final String transport; // TransportType string representation

  Peer({required this.name, this.address, required this.transport});

  factory Peer.fromJson(Map<String, dynamic> json) {
    return Peer(
      name: json['name'] as String,
      address: json['address'] as String?,
      transport: json['transport'] as String,
    );
  }

  Map<String, dynamic> toJson() => {
        'name': name,
        'address': address,
        'transport': transport,
      };
}

// 4) BridgeError
class BridgeError {
  final String type; // e.g. 'connection-failed', 'peer-unavailable', etc.
  final String message;
  final String? hint;

  BridgeError({required this.type, required this.message, this.hint});

  factory BridgeError.fromJson(Map<String, dynamic> json) {
    return BridgeError(
      type: json['type'] as String,
      message: json['message'] as String,
      hint: json['hint'] as String?,
    );
  }

  Map<String, dynamic> toJson() => {
        'type': type,
        'message': message,
        'hint': hint,
      };
}

// 5) BridgeResult<T>
class BridgeResult<T> {
  final bool ok;
  final T? data;
  final BridgeError? error;

  BridgeResult({required this.ok, this.data, this.error});

  // dataToJson is required to serialize generic data
  Map<String, dynamic> toJson(Map<String, dynamic> Function(T? data) dataToJson) => {
        'ok': ok,
        if (data != null) 'data': dataToJson(data),
        if (error != null) 'error': error!.toJson(),
      };

  factory BridgeResult.fromJson(Map<String, dynamic> json, T Function(Map<String, dynamic> json) fromJsonData) {
    T? data;
    if (json.containsKey('data') && json['data'] != null) {
      data = fromJsonData(json['data'] as Map<String, dynamic>);
    }
    BridgeError? error;
    if (json['error'] != null) {
      error = BridgeError.fromJson(json['error'] as Map<String, dynamic>);
    }
    return BridgeResult<T>(
      ok: json['ok'] as bool,
      data: data,
      error: error,
    );
  }
}

// 6) ConnectionState (session map equivalent)
class ConnectionState {
  TransportType? selectedTransport;
  bool connected;
  bool streaming;
  Peer? peer;
  BridgeError? error;
  String? daemonStatus; // 'running', 'stopped', etc.

  ConnectionState({this.selectedTransport,
    required this.connected,
    required this.streaming,
    this.peer,
    this.error,
    this.daemonStatus,
  });

  factory ConnectionState.initial() {
    return ConnectionState(
      connected: false,
      streaming: false,
      selectedTransport: null,
      peer: null,
      error: null,
      daemonStatus: null,
    );
  }

  ConnectionState copyWith({TransportType? selectedTransport, bool? connected, bool? streaming, Peer? peer, BridgeError? error, String? daemonStatus}) {
    return ConnectionState(
      selectedTransport: selectedTransport ?? this.selectedTransport,
      connected: connected ?? this.connected,
      streaming: streaming ?? this.streaming,
      peer: peer ?? this.peer,
      error: error ?? this.error,
      daemonStatus: daemonStatus ?? this.daemonStatus,
    );
  }

  Map<String, dynamic> toJson() => {
        'selectedTransport': selectedTransport?.toString().split('.').last,
        'connected': connected,
        'streaming': streaming,
        'peer': peer?.toJson(),
        'error': error?.toJson(),
        'daemonStatus': daemonStatus,
      };

  factory ConnectionState.fromJson(Map<String, dynamic> json) {
    TransportType? transportFromString(String? s) {
      if (s == null) return null;
      switch (s) {
        case 'usb': return TransportType.usb;
        case 'adb': return TransportType.adb;
        case 'wifi': return TransportType.wifi;
        case 'bluetooth': return TransportType.bluetooth;
        default: return null;
      }
    }
    return ConnectionState(
      selectedTransport: transportFromString(json['selectedTransport'] as String?),
      connected: json['connected'] as bool,
      streaming: json['streaming'] as bool,
      peer: json['peer'] != null ? Peer.fromJson(json['peer'] as Map<String, dynamic>) : null,
      error: json['error'] != null ? BridgeError.fromJson(json['error'] as Map<String, dynamic>) : null,
      daemonStatus: json['daemonStatus'] as String?,
    );
  }
}
