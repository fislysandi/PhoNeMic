import 'dart:async';
import 'dart:convert';
import 'dart:io';

import '../models/config.dart';
import 'discovery.dart';
import 'server.dart';

/// CLI entry point for the Phonemic daemon.
///
/// Usage:
///   dart bin/phonemic_daemon.dart daemon [--host 127.0.0.1] [--port 17880]
///   dart bin/phonemic_daemon.dart status [--host ... --port ...]
///   dart bin/phonemic_daemon.dart connect --transport wifi [--peer ...]
///   dart bin/phonemic_daemon.dart disconnect
///   dart bin/phonemic_daemon.dart start-stream
///   dart bin/phonemic_daemon.dart stop-stream
///   dart bin/phonemic_daemon.dart audio-setup
///   dart bin/phonemic_daemon.dart audio-config [--gain 1.0 --target-buffer-ms 0]
///   dart bin/phonemic_daemon.dart audio-push --file /tmp/chunk.pcm
///   dart bin/phonemic_daemon.dart discover-peers --transport wifi
class PhonemicCli {
  static Future<int> run(List<String> args) async {
    if (args.isEmpty) {
      _usage();
      return 1;
    }

    final command = args.first;
    final opts = _parseOptions(args.skip(1).toList());
    final host = opts['--host'] ?? PhonemicConfig.defaultHost;
    final port = int.tryParse(opts['--port'] ?? '${PhonemicConfig.defaultPort}') ??
        PhonemicConfig.defaultPort;

    switch (command) {
      case 'daemon':
        return _runDaemon(host, port);
      case 'status':
        return _sendRequest('GET', '/status', null, host, port);
      case 'connect':
        return _sendRequest(
          'POST',
          '/connect',
          {
            'transport': opts['--transport'] ?? 'wifi',
            'peer': opts['--peer'] ?? '',
          },
          host,
          port,
        );
      case 'disconnect':
        return _sendRequest('POST', '/disconnect', {}, host, port);
      case 'start-stream':
        return _sendRequest('POST', '/start-stream', {}, host, port);
      case 'stop-stream':
        return _sendRequest('POST', '/stop-stream', {}, host, port);
      case 'audio-setup':
        return _sendRequest('POST', '/audio/setup', {}, host, port);
      case 'audio-teardown':
        return _sendRequest('POST', '/audio/teardown', {}, host, port);
      case 'audio-config': {
        final body = <String, dynamic>{};
        if (opts.containsKey('--gain')) {
          body['gain'] = double.tryParse(opts['--gain']!) ?? 1.0;
        }
        if (opts.containsKey('--target-buffer-ms')) {
          body['target-buffer-ms'] = int.tryParse(opts['--target-buffer-ms']!) ?? 0;
        }
        return _sendRequest('POST', '/audio/config', body, host, port);
      }
      case 'audio-push': {
        final filePath = opts['--file'];
        if (filePath == null) {
          print(jsonEncode({
            'ok': false,
            'error': {
              'type': 'validation',
              'message': 'Missing --file',
              'hint': 'Pass a raw PCM16LE chunk file path',
            },
          }));
          return 1;
        }
        try {
          final bytes = File(filePath).readAsBytesSync();
          final base64 = base64Encode(bytes);
          return _sendRequest(
            'POST',
            '/audio/push',
            {'pcm16le': base64},
            host,
            port,
          );
        } catch (e) {
          print(jsonEncode({
            'ok': false,
            'error': {
              'type': 'validation',
              'message': 'Failed to read audio file',
              'hint': e.toString(),
            },
          }));
          return 1;
        }
      }
      case 'audio-precaution': {
        return _sendRequest('POST', '/audio/precaution', {
          'speaker-mode': opts['--speaker-mode'] ?? 'unknown',
          'allow-loop-risk': opts['--allow-loop-risk'] == 'true',
        }, host, port);
      }
      case 'discover-peers': {
        final transportStr = opts['--transport'] ?? 'wifi';
        final transport = TransportType.fromString(transportStr);
        final result = await PeerDiscovery.discover(transport);
        print(jsonEncode({
          'ok': result.ok,
          'transport': result.transport,
          'peers': result.peers,
          'source': result.source,
          if (result.error != null) 'error': result.error!.toJson(),
        }));
        return result.ok ? 0 : 1;
      }
      default:
        _usage();
        return 1;
    }
  }

  static Future<int> _runDaemon(String host, int port) async {
    final authToken = Platform.environment['PHONEMIC_DAEMON_TOKEN'] ??
        Platform.environment['PHONEMIC_TOKEN'];

    final daemon = PhonemicDaemonServer(authToken: authToken);
    final result = await daemon.start(host: host, port: port);

    if (!result.ok) {
      print(jsonEncode(result.toJson()));
      return 1;
    }

    print('phonemic daemon running on $host:${daemon.port}');
    print(jsonEncode(result.toJson()));

    // Block forever
    await Completer<Never>().future;
    return 0;
  }

  static Future<int> _sendRequest(
    String method,
    String path,
    Map<String, dynamic>? body,
    String host,
    int port,
  ) async {
    try {
      final client = HttpClient();
      final uri = Uri.parse('http://$host:$port$path');
      final request = await (method == 'GET'
          ? client.getUrl(uri)
          : client.postUrl(uri)
            ..headers.contentType = ContentType.json
            ..write(body != null ? jsonEncode(body) : ''));

      // Auth token
      final authToken = Platform.environment['PHONEMIC_DAEMON_TOKEN'] ??
          Platform.environment['PHONEMIC_TOKEN'];
      if (authToken != null && authToken.trim().isNotEmpty) {
        request.headers.set('Authorization', 'Bearer $authToken');
      }

      final response = await request.close();
      final responseBody = await response.transform(utf8.decoder).join();
      print(responseBody);
      return response.statusCode < 400 ? 0 : 1;
    } catch (e) {
      print(jsonEncode({
        'ok': false,
        'error': {
          'type': 'network',
          'message': 'Daemon request failed',
          'hint': e.toString(),
        },
      }));
      return 1;
    }
  }

  static Map<String, String> _parseOptions(List<String> args) {
    final opts = <String, String>{};
    for (var i = 0; i < args.length - 1; i += 2) {
      if (args[i].startsWith('--')) {
        opts[args[i]] = args[i + 1];
      }
    }
    return opts;
  }

  static void _usage() {
    print('Usage:');
    print('  dart bin/phonemic_daemon.dart daemon [--host 127.0.0.1 --port 17880]');
    print('  dart bin/phonemic_daemon.dart status [--host ... --port ...]');
    print('  dart bin/phonemic_daemon.dart connect --transport wifi [--peer ...]');
    print('  dart bin/phonemic_daemon.dart disconnect');
    print('  dart bin/phonemic_daemon.dart start-stream');
    print('  dart bin/phonemic_daemon.dart stop-stream');
    print('  dart bin/phonemic_daemon.dart audio-setup');
    print('  dart bin/phonemic_daemon.dart audio-teardown');
    print('  dart bin/phonemic_daemon.dart audio-config [--gain 1.0 --target-buffer-ms 0]');
    print('  dart bin/phonemic_daemon.dart audio-push --file /tmp/chunk.pcm');
    print('  dart bin/phonemic_daemon.dart audio-precaution --speaker-mode headphones');
    print('  dart bin/phonemic_daemon.dart discover-peers --transport wifi');
  }
}
