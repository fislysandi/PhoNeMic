/// Standard result type for daemon API responses.
class PhonemicResult {
  final bool ok;
  final PhonemicError? error;
  final Map<String, dynamic> data;

  PhonemicResult({
    required this.ok,
    this.error,
    this.data = const {},
  });

  factory PhonemicResult.fromJson(Map<String, dynamic> json) {
    return PhonemicResult(
      ok: json['ok'] == true,
      error: json['error'] != null
          ? PhonemicError.fromJson(json['error'] as Map<String, dynamic>)
          : null,
      data: Map<String, dynamic>.from(json),
    );
  }

  factory PhonemicResult.ok([Map<String, dynamic>? data]) {
    return PhonemicResult(ok: true, data: data ?? {});
  }

  factory PhonemicResult.fail(String type, String message, {String? hint}) {
    return PhonemicResult(
      ok: false,
      error: PhonemicError(type: type, message: message, hint: hint),
    );
  }

  Map<String, dynamic> toJson() {
    final map = <String, dynamic>{'ok': ok};
    if (error != null) {
      map['error'] = error!.toJson();
    }
    map.addAll(data);
    return map;
  }
}

/// Structured error information.
class PhonemicError {
  final String type;
  final String message;
  final String? hint;

  PhonemicError({
    required this.type,
    required this.message,
    this.hint,
  });

  factory PhonemicError.fromJson(Map<String, dynamic> json) {
    return PhonemicError(
      type: json['type']?.toString() ?? 'unknown',
      message: json['message']?.toString() ?? 'Unknown error',
      hint: json['hint']?.toString(),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'type': type,
      'message': message,
      if (hint != null) 'hint': sanitizeHint(hint!),
    };
  }

  /// Removes potentially sensitive information from error hints.
  static String? sanitizeHint(String? hint) {
    if (hint == null || hint.trim().isEmpty) return null;

    var text = hint.trim();
    // Replace paths
    text = text.replaceAll(
      RegExp(r'(?i)(?:^|\s)(/home|/Users|/tmp|/var/tmp|/private/tmp)/[^\s]+'),
      ' <path>',
    );
    text = text.replaceAll(
      RegExp(r'(?i)\.(?:config|cache|local)/[^\s]*'),
      '<path>',
    );
    // Replace IPs
    text = text.replaceAll(
      RegExp(r'\b(?:\d{1,3}\.){3}\d{1,3}(?::\d{2,5})?\b'),
      '<host>',
    );
    // Replace hostnames
    text = text.replaceAll(
      RegExp(r'(?i)\b(?:localhost|[a-z0-9-]+\.local)\b'),
      '<host>',
    );
    // Replace MACs
    text = text.replaceAll(
      RegExp(r'(?i)\b([0-9A-F]{2}:){5}[0-9A-F]{2}\b'),
      '<device>',
    );
    // Replace PIDs
    text = text.replaceAll(
      RegExp(r'\bpid=\d+\b'),
      'pid=<redacted>',
    );

    return text.trim();
  }
}

/// Peer discovery result.
class PeerDiscoveryResult {
  final bool ok;
  final String? transport;
  final List<String> peers;
  final String? source;
  final PhonemicError? error;

  PeerDiscoveryResult({
    required this.ok,
    this.transport,
    this.peers = const [],
    this.source,
    this.error,
  });
}
