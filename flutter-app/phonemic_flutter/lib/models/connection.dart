import 'config.dart';
import 'result.dart';

/// Tracks the current daemon session state.
class SessionState {
  final TransportType selectedTransport;
  final bool connected;
  final bool streaming;
  final String? peer;
  final PhonemicError? error;

  const SessionState({
    this.selectedTransport = TransportType.wifi,
    this.connected = false,
    this.streaming = false,
    this.peer,
    this.error,
  });

  SessionState copyWith({
    TransportType? selectedTransport,
    bool? connected,
    bool? streaming,
    String? peer,
    PhonemicError? error,
    bool clearError = false,
  }) {
    return SessionState(
      selectedTransport: selectedTransport ?? this.selectedTransport,
      connected: connected ?? this.connected,
      streaming: streaming ?? this.streaming,
      peer: peer ?? this.peer,
      error: clearError ? null : (error ?? this.error),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'selected-transport': selectedTransport.name,
      'connected?': connected,
      'streaming?': streaming,
      'peer': peer,
      if (error != null) 'error': error!.toJson(),
    };
  }

  factory SessionState.fromJson(Map<String, dynamic> json) {
    return SessionState(
      selectedTransport: json['selected-transport'] != null
          ? TransportType.fromString(json['selected-transport'].toString())
          : TransportType.wifi,
      connected: json['connected?'] == true,
      streaming: json['streaming?'] == true,
      peer: json['peer']?.toString(),
      error: json['error'] != null
          ? PhonemicError.fromJson(json['error'] as Map<String, dynamic>)
          : null,
    );
  }
}

/// Audio configuration / runtime state.
class AudioRuntime {
  double gain;
  int targetBufferMs;
  String speakerMode;
  bool allowLoopRisk;
  String? writerBackend;

  AudioRuntime({
    this.gain = 1.0,
    this.targetBufferMs = 0,
    this.speakerMode = 'unknown',
    this.allowLoopRisk = false,
    this.writerBackend,
  });

  Map<String, dynamic> toJson() {
    return {
      'gain': gain,
      'target-buffer-ms': targetBufferMs,
      'speaker-mode': speakerMode,
      'allow-loop-risk': allowLoopRisk,
      'writer-backend': writerBackend,
    };
  }
}
