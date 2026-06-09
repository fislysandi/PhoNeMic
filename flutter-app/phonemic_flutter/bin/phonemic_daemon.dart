#!/usr/bin/env dart
///
/// Phonemic Daemon — Linux side: receives audio/video from Android phone
/// and routes it to PipeWire virtual microphone + v4l2loopback virtual camera.
///
/// Usage:
///   dart run bin/phonemic_daemon.dart daemon [--host 127.0.0.1] [--port 17880]
///   dart run bin/phonemic_daemon.dart status
///   dart run bin/phonemic_daemon.dart connect --transport wifi --peer 192.168.1.42
///   dart run bin/phonemic_daemon.dart discover-peers --transport wifi
///

import 'package:phonemic_flutter/daemon/cli.dart';

Future<void> main(List<String> args) async {
  final exitCode = await PhonemicCli.run(args);
  if (exitCode != 0) {
    exit(exitCode);
  }
}
