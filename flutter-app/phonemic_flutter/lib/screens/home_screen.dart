import 'package:flutter/material.dart';
import '../bridge/phonemic_bridge.dart';
import '../widgets/camera_preview.dart';
import 'settings_screen.dart';

/// Main home screen — transport selection, connect, stream, camera.
class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  late PhonemicBridge _bridge;
  String _selectedTransport = 'wifi';
  String _peerAddress = '';
  List<String> _availablePeers = [];
  bool _isConnected = false;
  bool _isStreaming = false;
  bool _isDiscovering = false;
  String _statusMessage = 'Ready';

  // Camera state
  bool _cameraActive = false;
  bool _cameraStreaming = false;
  String? _cameraDeviceName;

  // Settings
  int _sampleRate = 48000;
  int _bufferSize = 512;
  bool _autoConnect = false;
  bool _startMinimized = false;
  bool _showNotifications = true;
  String _daemonUrl = 'localhost:17880';

  final List<Map<String, String>> _transports = [
    {'id': 'wifi', 'name': 'Wi-Fi', 'icon': 'wifi'},
    {'id': 'usb', 'name': 'USB', 'icon': 'usb'},
    {'id': 'adb', 'name': 'ADB', 'icon': 'adb'},
    {'id': 'bluetooth', 'name': 'Bluetooth', 'icon': 'bluetooth'},
  ];

  @override
  void initState() {
    super.initState();
    _bridge = PhonemicBridge(baseUrl: 'http://$_daemonUrl');
    _loadDaemonStatus();
  }

  Future<void> _loadDaemonStatus() async {
    final status = await _bridge.daemonStatus();
    if (mounted && status['ok'] == true) {
      final session = status['session'] as Map<String, dynamic>?;
      setState(() {
        _isConnected = session?['connected?'] == true;
        _isStreaming = session?['streaming?'] == true;
      });
    }
  }

  void _updateBridgeUrl(String url) {
    _bridge.dispose();
    _bridge = PhonemicBridge(baseUrl: 'http://$url');
  }

  Future<void> _discoverPeers() async {
    setState(() {
      _isDiscovering = true;
      _statusMessage = 'Discovering $_selectedTransport peers...';
    });

    final result = await _bridge.discoverPeers(transport: _selectedTransport);

    if (!mounted) return;

    setState(() {
      _isDiscovering = false;
      if (result.ok) {
        _availablePeers = result.peers;
        _statusMessage = 'Found ${result.peers.length} peer(s)';
      } else {
        _statusMessage = result.error?.message ?? 'Discovery failed';
        _availablePeers = [];
      }
    });
  }

  Future<void> _connect() async {
    if (_peerAddress.isEmpty) {
      setState(() => _statusMessage = 'Enter a peer address');
      return;
    }

    setState(() => _statusMessage = 'Connecting to $_peerAddress...');

    final result = await _bridge.connect(
      transport: _selectedTransport,
      peer: _peerAddress,
    );

    if (!mounted) return;

    if (result['ok'] == true) {
      final session = result['session'] as Map<String, dynamic>?;
      setState(() {
        _isConnected = session?['connected?'] == true;
        _statusMessage = 'Connected to $_peerAddress';
      });
    } else {
      final error = result['error'] as Map<String, dynamic>?;
      setState(() {
        _isConnected = false;
        _statusMessage = error?['message'] ?? 'Connection failed';
      });
    }
  }

  Future<void> _disconnect() async {
    setState(() => _statusMessage = 'Disconnecting...');

    final result = await _bridge.disconnect();

    if (!mounted) return;

    if (result['ok'] == true) {
      setState(() {
        _isConnected = false;
        _isStreaming = false;
        _statusMessage = 'Disconnected';
      });
    } else {
      final error = result['error'] as Map<String, dynamic>?;
      setState(() => _statusMessage = error?['message'] ?? 'Disconnect failed');
    }
  }

  Future<void> _toggleStream() async {
    if (_isStreaming) {
      await _stopStream();
    } else {
      await _startStream();
    }
  }

  Future<void> _startStream() async {
    setState(() => _statusMessage = 'Starting stream...');

    final setupResult = await _bridge.audioSetup();
    if (!mounted) return;

    if (setupResult['ok'] != true) {
      final error = setupResult['error'] as Map<String, dynamic>?;
      setState(() => _statusMessage = error?['message'] ?? 'Audio setup failed');
      return;
    }

    final result = await _bridge.startStream();

    if (!mounted) return;

    if (result['ok'] == true) {
      setState(() {
        _isStreaming = true;
        _statusMessage = 'Streaming audio!';
      });
    } else {
      final error = result['error'] as Map<String, dynamic>?;
      setState(() {
        _isStreaming = false;
        _statusMessage = error?['message'] ?? 'Start stream failed';
      });
    }
  }

  Future<void> _stopStream() async {
    setState(() => _statusMessage = 'Stopping stream...');

    final result = await _bridge.stopStream();

    if (!mounted) return;

    if (result['ok'] == true) {
      setState(() {
        _isStreaming = false;
        _statusMessage = 'Stopped streaming';
      });
    } else {
      final error = result['error'] as Map<String, dynamic>?;
      setState(() => _statusMessage = error?['message'] ?? 'Stop stream failed');
    }
  }

  void _toggleCamera() {
    setState(() {
      _cameraActive = !_cameraActive;
      if (_cameraActive) {
        _cameraStreaming = _isConnected;
        _cameraDeviceName = 'Phone Camera';
        _statusMessage = 'Camera activated';
      } else {
        _cameraStreaming = false;
        _cameraDeviceName = null;
        _statusMessage = 'Camera deactivated';
      }
    });
  }

  Future<void> _openSettings() async {
    await Navigator.push(
      context,
      MaterialPageRoute(
        builder: (context) => SettingsScreen(
          sampleRate: _sampleRate,
          bufferSize: _bufferSize,
          autoConnect: _autoConnect,
          startMinimized: _startMinimized,
          showNotifications: _showNotifications,
          daemonUrl: _daemonUrl,
          cameraActive: _cameraActive,
          onSave: (sampleRate, bufferSize, autoConnect, startMinimized,
              showNotifications, daemonUrl, cameraActive) {
            setState(() {
              _sampleRate = sampleRate;
              _bufferSize = bufferSize;
              _autoConnect = autoConnect;
              _startMinimized = startMinimized;
              _showNotifications = showNotifications;
              _daemonUrl = daemonUrl;
              _cameraActive = cameraActive;
            });
            _updateBridgeUrl(daemonUrl);
          },
          onAudioConfig: () async {
            final result = await _bridge.audioConfig(
              gain: 1.0,
              targetBufferMs: _bufferSize,
            );
            if (!mounted) return;
            if (result['ok'] != true) {
              final error = result['error'] as Map<String, dynamic>?;
              if (mounted) {
                ScaffoldMessenger.of(context).showSnackBar(
                  SnackBar(
                    content: Text(error?['message'] ?? 'Audio config failed'),
                    backgroundColor: Colors.red,
                  ),
                );
              }
            }
          },
        ),
      ),
    );
  }

  @override
  void dispose() {
    _bridge.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Row(
          children: [
            Icon(Icons.mic, color: Colors.pink),
            const SizedBox(width: 8),
            const Text('Phonemic'),
          ],
        ),
        actions: [
          IconButton(
            icon: const Icon(Icons.refresh),
            onPressed: _loadDaemonStatus,
            tooltip: 'Refresh status',
          ),
          IconButton(
            icon: const Icon(Icons.settings),
            onPressed: _openSettings,
          ),
          if (_isStreaming)
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
              margin: const EdgeInsets.only(right: 16),
              decoration: BoxDecoration(
                color: Colors.green.withValues(alpha: 0.2),
                borderRadius: BorderRadius.circular(16),
              ),
              child: const Row(
                children: [
                  Icon(Icons.mic, color: Colors.green, size: 16),
                  SizedBox(width: 4),
                  Text('LIVE', style: TextStyle(color: Colors.green, fontSize: 12)),
                ],
              ),
            ),
        ],
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Status card
            Card(
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        Icon(
                          _isConnected ? Icons.check_circle : Icons.cancel,
                          color: _isConnected ? Colors.green : Colors.red,
                          size: 20,
                        ),
                        const SizedBox(width: 8),
                        Text(
                          _isConnected ? 'Connected' : 'Not Connected',
                          style: TextStyle(
                            color: _isConnected ? Colors.green : Colors.red,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 12),
                    Text(
                      _statusMessage,
                      style: TextStyle(color: Colors.grey[400]),
                    ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 24),

            // Transport selector
            const Text(
              'Transport',
              style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 12),
            Wrap(
              spacing: 8,
              children: _transports.map((transport) {
                final isSelected = _selectedTransport == transport['id'];
                return ChoiceChip(
                  label: Text(transport['name']!),
                  selected: isSelected,
                  selectedColor: Colors.pink.withValues(alpha: 0.3),
                  onSelected: (selected) {
                    setState(() => _selectedTransport = transport['id']!);
                  },
                );
              }).toList(),
            ),
            const SizedBox(height: 24),

            // Peer address
            const Text(
              'Peer Address',
              style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 12),
            TextField(
              decoration: const InputDecoration(
                hintText: '192.168.1.42:17880',
                prefixIcon: Icon(Icons.computer),
              ),
              onChanged: (value) => _peerAddress = value,
            ),
            const SizedBox(height: 24),

            // Connect / Disconnect buttons
            SizedBox(
              width: double.infinity,
              child: _isConnected
                  ? OutlinedButton.icon(
                      onPressed: _disconnect,
                      icon: const Icon(Icons.link_off),
                      label: const Text('Disconnect'),
                      style: OutlinedButton.styleFrom(
                        foregroundColor: Colors.red,
                        side: const BorderSide(color: Colors.red),
                        padding: const EdgeInsets.symmetric(vertical: 16),
                      ),
                    )
                  : FilledButton.icon(
                      onPressed: _connect,
                      icon: const Icon(Icons.link),
                      label: const Text('Connect'),
                      style: FilledButton.styleFrom(
                        backgroundColor: Colors.pink,
                        padding: const EdgeInsets.symmetric(vertical: 16),
                      ),
                    ),
            ),
            const SizedBox(height: 12),

            // Discover peers
            SizedBox(
              width: double.infinity,
              child: OutlinedButton.icon(
                onPressed: _isDiscovering ? null : _discoverPeers,
                icon: _isDiscovering
                    ? const SizedBox(
                        width: 16,
                        height: 16,
                        child: CircularProgressIndicator(strokeWidth: 2),
                      )
                    : const Icon(Icons.search),
                label: Text(_isDiscovering ? 'Searching...' : 'Discover Peers'),
                style: OutlinedButton.styleFrom(
                  padding: const EdgeInsets.symmetric(vertical: 16),
                ),
              ),
            ),

            // Available peers list
            if (_availablePeers.isNotEmpty) ...[
              const SizedBox(height: 24),
              const Text(
                'Available Peers',
                style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
              ),
              const SizedBox(height: 12),
              ..._availablePeers.map((peer) => Card(
                    margin: const EdgeInsets.only(bottom: 8),
                    child: ListTile(
                      leading: const Icon(Icons.phone_android, color: Colors.pink),
                      title: Text(peer),
                      trailing: const Icon(Icons.arrow_forward_ios, size: 16),
                      onTap: () {
                        setState(() => _peerAddress = peer);
                      },
                    ),
                  )),
            ],

            // Audio streaming toggle
            if (_isConnected) ...[
              const SizedBox(height: 24),
              Card(
                child: Padding(
                  padding: const EdgeInsets.all(16),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      const Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text('Audio Streaming',
                              style: TextStyle(fontWeight: FontWeight.bold)),
                          Text('Send microphone audio to Linux',
                              style: TextStyle(color: Colors.grey, fontSize: 12)),
                        ],
                      ),
                      Switch(
                        value: _isStreaming,
                        onChanged: (bool value) => _toggleStream(),
                        activeThumbColor: Colors.pink,
                      ),
                    ],
                  ),
                ),
              ),
            ],

            // Camera preview (always visible)
            const SizedBox(height: 24),
            CameraPreviewCard(
              isActive: _cameraActive,
              isStreaming: _cameraStreaming,
              deviceName: _cameraDeviceName,
              onToggle: _toggleCamera,
            ),
          ],
        ),
      ),
    );
  }
}
