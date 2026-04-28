import 'package:flutter/material.dart';

void main() {
  runApp(const PhonemicApp());
}

class PhonemicApp extends StatelessWidget {
  const PhonemicApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Phonemic',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        brightness: Brightness.dark,
        colorScheme: ColorScheme.fromSeed(
          seedColor: Colors.pink,
          brightness: Brightness.dark,
        ),
        useMaterial3: true,
        scaffoldBackgroundColor: const Color(0xFF1E1E2E),
        cardTheme: const CardThemeData(
          color: Color(0xFF2D2D3F),
          elevation: 4,
        ),
        appBarTheme: const AppBarTheme(
          backgroundColor: Color(0xFF1E1E2E),
          elevation: 0,
        ),
        inputDecorationTheme: InputDecorationTheme(
          filled: true,
          fillColor: const Color(0xFF2D2D3F),
          border: OutlineInputBorder(
            borderRadius: BorderRadius.circular(12),
            borderSide: BorderSide.none,
          ),
          enabledBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(12),
            borderSide: BorderSide.none,
          ),
          focusedBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(12),
            borderSide: const BorderSide(color: Colors.pink, width: 2),
          ),
        ),
      ),
      home: const HomeScreen(),
    );
  }
}

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  String _selectedTransport = 'wifi';
  String _peerAddress = '';
  List<Map<String, String>> _availablePeers = [];
  bool _isConnected = false;
  bool _isStreaming = false;
  bool _isDiscovering = false;
  String _statusMessage = 'Ready';

  final List<Map<String, String>> _transports = [
    {'id': 'wifi', 'name': 'Wi-Fi', 'icon': 'wifi'},
    {'id': 'usb', 'name': 'USB', 'icon': 'usb'},
    {'id': 'adb', 'name': 'ADB', 'icon': 'adb'},
    {'id': 'bluetooth', 'name': 'Bluetooth', 'icon': 'bluetooth'},
  ];

  void _discoverPeers() {
    setState(() {
      _isDiscovering = true;
      _statusMessage = 'Discovering peers...';
    });

    // Simulate peer discovery
    Future.delayed(const Duration(seconds: 2), () {
      setState(() {
        _availablePeers = [
          {'name': 'Pixel 7', 'address': '192.168.1.42:17880'},
          {'name': 'Samsung S24', 'address': '192.168.1.43:17880'},
          {'name': 'OnePlus 12', 'address': '192.168.1.44:17880'},
        ];
        _isDiscovering = false;
        _statusMessage = 'Found ${_availablePeers.length} peers';
      });
    });
  }

  void _connect() {
    if (_peerAddress.isEmpty) {
      setState(() => _statusMessage = 'Enter a peer address');
      return;
    }
    setState(() {
      _isConnected = true;
      _statusMessage = 'Connected to $_peerAddress';
    });
  }

  void _disconnect() {
    setState(() {
      _isConnected = false;
      _isStreaming = false;
      _statusMessage = 'Disconnected';
    });
  }

  void _toggleStream() {
    setState(() {
      _isStreaming = !_isStreaming;
      _statusMessage = _isStreaming ? 'Streaming audio!' : 'Stopped streaming';
    });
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
            // Status Card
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

            // Transport Selection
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

            // Peer Address Input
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

            // Connect/Disconnect Button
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
            const SizedBox(height: 24),

            // Discover Peers Button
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

            // Available Peers List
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
                  title: Text(peer['name']!),
                  subtitle: Text(peer['address']!),
                  trailing: const Icon(Icons.arrow_forward_ios, size: 16),
                  onTap: () {
                    setState(() {
                      _peerAddress = peer['address']!;
                    });
                  },
                ),
              )),
            ],

            // Streaming Toggle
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
                          Text(
                            'Audio Streaming',
                            style: TextStyle(fontWeight: FontWeight.bold),
                          ),
                          Text(
                            'Send microphone audio to Linux',
                            style: TextStyle(color: Colors.grey, fontSize: 12),
                          ),
                        ],
                      ),
                      Switch(
                        value: _isStreaming,
                        onChanged: (bool value) => _toggleStream(),
                        activeColor: Colors.pink,
                      ),
                    ],
                  ),
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }
}