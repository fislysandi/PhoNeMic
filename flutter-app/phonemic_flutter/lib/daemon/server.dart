import 'dart:convert';
import 'dart:io';

import '../models/config.dart';
import '../models/connection.dart';
import '../models/result.dart';
import 'discovery.dart';
import 'pipewire_manager.dart';

/// Phonemic daemon — HTTP server that replaces the Clojure daemon.
///
/// Manages audio streaming from Android phone to PipeWire virtual microphone
/// on Linux. Handles peer discovery, connection lifecycle, and camera support.
class PhonemicDaemonServer {
  HttpServer? _server;
  late SessionState _state;
  late AudioRuntime _runtime;
  late PipeWireManager _pipewire;
  String? _authToken;
  String? _lockPath;
  RandomAccessFile? _lockFile;

  PhonemicDaemonServer({
    String? authToken,
  }) : _authToken = authToken?.trim().isNotEmpty == true ? authToken!.trim() : null {
    _state = SessionState();
    _runtime = AudioRuntime();
    _pipewire = PipeWireManager();
  }

  /// Start the daemon HTTP server.
  Future<PhonemicResult> start({
    String host = '127.0.0.1',
    int port = 17880,
  }) async {
    // Try to acquire daemon lock
    final lockResult = _acquireLock(host, port);
    if (!lockResult.ok) return lockResult;

    try {
      _server = await HttpServer.bind(host, port);

      // Load saved config
      _loadConfig();

      // Detect speaker mode
      final speakerMode = await PipeWireManager.detectSpeakerMode();
      _runtime.speakerMode = speakerMode;

      // Register shutdown hook
      ProcessSignal.sigint.watch().listen((_) => _shutdown());
      ProcessSignal.sigterm.watch().listen((_) => _shutdown());

      _server!.listen((request) => _handleRequest(request));

      return PhonemicResult.ok(_statusJson());
    } catch (e) {
      _releaseLock();
      return PhonemicResult.fail(
        'server',
        'Failed to start daemon',
        hint: e.toString(),
      );
    }
  }

  /// Port the server is listening on.
  int? get port => _server?.port;

  /// Handle an incoming HTTP request.
  void _handleRequest(HttpRequest request) {
    final path = request.uri.path;
    final method = request.method;

    // CORS headers
    request.response.headers.set('Access-Control-Allow-Origin', '*');
    request.response.headers.set(
      'Access-Control-Allow-Methods',
      'GET, POST, OPTIONS',
    );
    request.response.headers.set(
      'Access-Control-Allow-Headers',
      'Content-Type, Authorization, X-Phonemic-Token',
    );

    if (method == 'OPTIONS') {
      request.response.statusCode = 204;
      request.response.close();
      return;
    }

    // Auth check
    final authResult = _checkAuth(request);
    if (!authResult.ok) {
      _sendJson(request, authResult.statusCode, authResult.payload!);
      return;
    }

    // Parse body for POST requests
    _readBody(request).then((body) {
      try {
        final result = _route(method, path, body);
        _sendJson(request, result.statusCode, result.payload);
      } catch (e) {
        _sendJson(
          request,
          500,
          PhonemicResult.fail('internal', 'Internal daemon error', hint: e.toString()).toJson(),
        );
      }
    });
  }

  /// Route a request to the appropriate handler.
  _RouteResult _route(String method, String path, Map<String, dynamic> body) {
    final route = '$method $path';

    switch (route) {
      case 'GET /status':
        return _routeStatus();

      case 'POST /connect':
        return _routeConnect(body);
      case 'POST /disconnect':
        return _routeDisconnect();

      case 'POST /start-stream':
        return _routeStartStream();
      case 'POST /stop-stream':
        return _routeStopStream();

      case 'POST /audio/setup':
        return _routeAudioSetup();
      case 'POST /audio/teardown':
        return _routeAudioTeardown();
      case 'POST /audio/push':
        return _routeAudioPush(body);
      case 'POST /audio/config':
        return _routeAudioConfig(body);
      case 'POST /audio/precaution':
        return _routeAudioPrecaution(body);

      case 'POST /peers/discover':
        return _routePeersDiscover(body);

      default:
        return _RouteResult(404, PhonemicResult.fail('route', 'Not found').toJson());
    }
  }

  _RouteResult _routeStatus() {
    return _RouteResult(200, _statusJson());
  }

  _RouteResult _routeConnect(Map<String, dynamic> body) {
    final transportStr = body['transport']?.toString() ?? 'wifi';
    final requestedPeer = body['peer']?.toString();
    final transport = TransportType.fromString(transportStr);

    _state = _state.copyWith(selectedTransport: transport, clearError: true);
    _saveConfig();

    return _RouteResult(200, _state.toJson());
  }

  _RouteResult _routeDisconnect() {
    _state = _state.copyWith(connected: false, streaming: false, peer: null);
    _pipewire.stopAudioWriter();
    _pipewire.teardownVirtualMic();
    return _RouteResult(200, _state.toJson());
  }

  _RouteResult _routeStartStream() {
    if (!_state.connected) {
      return _RouteResult(
        400,
        PhonemicResult.fail('state', 'Connect first').toJson(),
      );
    }

    _state = _state.copyWith(streaming: true, clearError: true);

    // Ensure virtual mic exists
    final micResult = _pipewire.ensureVirtualMic();
    if (!micResult.ok) {
      _state = _state.copyWith(
        streaming: false,
        error: micResult.error,
      );
      return _RouteResult(500, _state.toJson());
    }

    return _RouteResult(200, _state.toJson());
  }

  _RouteResult _routeStopStream() {
    _state = _state.copyWith(streaming: false);
    _pipewire.stopAudioWriter();
    _pipewire.teardownVirtualMic();
    return _RouteResult(200, _state.toJson());
  }

  _RouteResult _routeAudioSetup() {
    final result = _pipewire.ensureVirtualMic();
    if (!result.ok) {
      return _RouteResult(500, result.toJson());
    }
    return _RouteResult(200, _statusJson());
  }

  _RouteResult _routeAudioTeardown() {
    _pipewire.stopAudioWriter();
    final result = _pipewire.teardownVirtualMic();
    return _RouteResult(200, result.toJson());
  }

  _RouteResult _routeAudioPush(Map<String, dynamic> body) {
    final chunkBase64 = body['pcm16le']?.toString();
    if (chunkBase64 == null || chunkBase64.isEmpty) {
      return _RouteResult(
        400,
        PhonemicResult.fail('validation', 'Missing pcm16le payload').toJson(),
      );
    }

    if (chunkBase64.length > 1_000_000) {
      return _RouteResult(
        413,
        PhonemicResult.fail('validation', 'Audio payload too large').toJson(),
      );
    }

    try {
      final bytes = PipeWireManager.decodeBase64(chunkBase64);
      if (bytes.length.isOdd) {
        return _RouteResult(
          400,
          PhonemicResult.fail('validation', 'Odd-length PCM payload').toJson(),
        );
      }

      final result = _pipewire.pushAudioBytes(bytes);
      if (!result.ok) {
        return _RouteResult(409, result.toJson());
      }
      return _RouteResult(200, result.toJson());
    } catch (e) {
      return _RouteResult(
        400,
        PhonemicResult.fail('validation', 'Invalid base64 audio chunk').toJson(),
      );
    }
  }

  _RouteResult _routeAudioConfig(Map<String, dynamic> body) {
    if (body.containsKey('gain')) {
      final gain = (body['gain'] as num).toDouble();
      if (gain.isNaN || gain.isInfinite) {
        return _RouteResult(
          400,
          PhonemicResult.fail('validation', 'Invalid gain').toJson(),
        );
      }
      _runtime.gain = PipeWireManager.clampGain(gain);
    }

    if (body.containsKey('target-buffer-ms')) {
      final ms = (body['target-buffer-ms'] as num).toInt();
      _runtime.targetBufferMs = PipeWireManager.clampTargetBufferMs(ms);
    }

    _saveConfig();
    return _RouteResult(200, _statusJson());
  }

  _RouteResult _routeAudioPrecaution(Map<String, dynamic> body) {
    final mode = body['speaker-mode']?.toString();
    if (mode != null && ['headphones', 'speakers', 'unknown'].contains(mode)) {
      _runtime.speakerMode = mode;
      _runtime.allowLoopRisk = body['allow-loop-risk'] == true;
      _saveConfig();
      return _RouteResult(200, _statusJson());
    }
    return _RouteResult(
      400,
      PhonemicResult.fail('validation', 'Invalid speaker-mode').toJson(),
    );
  }

  _RouteResult _routePeersDiscover(Map<String, dynamic> body) {
    final transportStr = body['transport']?.toString() ?? 'wifi';
    final transport = TransportType.fromString(transportStr);

    PeerDiscovery.discover(transport).then((result) {
      // This is async but we handle it sync for now
      // In production, use proper async route handling
    });

    // For now, return empty — the Flutter bridge calls discover separately
    return _RouteResult(
      200,
      {'ok': true, 'transport': transportStr, 'peers': <String>[], 'source': 'daemon'},
    );
  }

  // --- Auth ---

  _AuthResult _checkAuth(HttpRequest request) {
    final remoteAddress = request.connectionInfo?.remoteAddress;
    final isLoopback = remoteAddress == null ||
        remoteAddress.isLoopback ||
        remoteAddress.address == '127.0.0.1' ||
        remoteAddress.address == '::1';

    if (_authToken != null) {
      final authHeader = request.headers.value('Authorization');
      final tokenHeader = request.headers.value('X-Phonemic-Token');
      final provided = authHeader?.startsWith('Bearer ') == true
          ? authHeader!.substring(7).trim()
          : tokenHeader?.trim();

      if (provided == _authToken) {
        return _AuthResult(true);
      }
      return _AuthResult(
        false,
        401,
        PhonemicResult.fail(
          'auth',
          'Invalid or missing daemon token',
          hint: 'Send Authorization: Bearer <token>',
        ).toJson(),
      );
    }

    if (!isLoopback) {
      return _AuthResult(
        false,
        403,
        PhonemicResult.fail(
          'auth',
          'Remote daemon access disabled',
          hint: 'Set PHONEMIC_DAEMON_TOKEN for remote access',
        ).toJson(),
      );
    }

    return _AuthResult(true);
  }

  // --- Helpers ---

  Map<String, dynamic> _statusJson() {
    return {
      'ok': true,
      'session': _state.toJson(),
      'runtime': _runtime.toJson(),
      'pipewire': _pipewire.status(),
      'access': {
        'token-required?': _authToken != null,
        'loopback-only?': _authToken == null,
      },
    };
  }

  void _saveConfig() {
    try {
      final configDir = Directory('${Platform.environment['HOME'] ?? '/tmp'}/.config/phonemic');
      if (!configDir.existsSync()) {
        configDir.createSync(recursive: true);
      }
      final configFile = File('${configDir.path}/config.json');
      configFile.writeAsStringSync(jsonEncode({
        'session': {
          'selected-transport': _state.selectedTransport.name,
          'peer': _state.peer,
        },
        'audio': {
          'gain': _runtime.gain,
          'target-buffer-ms': _runtime.targetBufferMs,
        },
        'precaution': {
          'speaker-mode': _runtime.speakerMode,
          'allow-loop-risk': _runtime.allowLoopRisk,
        },
      }));
    } catch (_) {
      // Non-fatal
    }
  }

  void _loadConfig() {
    try {
      final configFile = File(
        '${Platform.environment['HOME'] ?? '/tmp'}/.config/phonemic/config.json',
      );
      if (configFile.existsSync()) {
        final data = jsonDecode(configFile.readAsStringSync()) as Map<String, dynamic>;
        final session = data['session'] as Map<String, dynamic>?;
        final audio = data['audio'] as Map<String, dynamic>?;
        final precaution = data['precaution'] as Map<String, dynamic>?;

        if (session != null) {
          _state = _state.copyWith(
            selectedTransport: session['selected-transport'] != null
                ? TransportType.fromString(session['selected-transport'].toString())
                : null,
            peer: session['peer']?.toString(),
          );
        }
        if (audio != null) {
          _runtime.gain = (audio['gain'] as num?)?.toDouble() ?? 1.0;
          _runtime.targetBufferMs = (audio['target-buffer-ms'] as num?)?.toInt() ?? 0;
        }
        if (precaution != null) {
          _runtime.speakerMode = precaution['speaker-mode']?.toString() ?? 'unknown';
          _runtime.allowLoopRisk = precaution['allow-loop-risk'] == true;
        }
      }
    } catch (_) {
      // Non-fatal
    }
  }

  _AuthResult _acquireLock(String host, int port) {
    try {
      final lockDir = Directory('${Platform.environment['HOME'] ?? '/tmp'}/.config/phonemic');
      if (!lockDir.existsSync()) {
        lockDir.createSync(recursive: true);
      }
      _lockPath = '${lockDir.path}/daemon.lock';
      _lockFile = File(_lockPath!).openSync(mode: FileMode.write);

      // Try to acquire exclusive lock
      _lockFile!.lockSync(FileLock.exclusive, 0, 0);
      _lockFile!.writeStringSync('pid=${pid} host=$host port=$port\n');

      return _AuthResult(true);
    } catch (e) {
      return _AuthResult(
        false,
        0,
        PhonemicResult.fail('state', 'Daemon already running').toJson(),
      );
    }
  }

  void _releaseLock() {
    try {
      _lockFile?.unlockSync();
      _lockFile?.closeSync();
      if (_lockPath != null) {
        File(_lockPath!).deleteSync();
      }
    } catch (_) {}
  }

  void _shutdown() {
    _pipewire.dispose();
    _releaseLock();
    _server?.close(force: true);
  }

  static Future<Map<String, dynamic>> _readBody(HttpRequest request) async {
    if (request.method == 'GET') return {};
    try {
      final bytes = await request.fold<List<int>>([], (prev, chunk) => prev..addAll(chunk));
      if (bytes.isEmpty) return {};
      final body = utf8.decode(bytes);
      if (body.trim().isEmpty) return {};
      return jsonDecode(body) as Map<String, dynamic>;
    } catch (_) {
      return {};
    }
  }

  void _sendJson(HttpRequest request, int status, Map<String, dynamic> payload) {
    request.response.statusCode = status;
    request.response.headers.contentType = ContentType.json;
    final json = jsonEncode(payload);
    request.response.write(json);
    request.response.close();
  }
}

class _RouteResult {
  final int statusCode;
  final Map<String, dynamic> payload;
  _RouteResult(this.statusCode, this.payload);
}

class _AuthResult {
  final bool ok;
  final int statusCode;
  final Map<String, dynamic>? payload;
  _AuthResult(this.ok, [this.statusCode = 0, this.payload]);
}
