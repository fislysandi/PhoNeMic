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

  void _discoverPeers() {
    setState(() {
      _isDiscovering = true;
      _statusMessage = 'Discovering peers...';
    });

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

  void _openSettings() {
    Navigator.push(
      context,
      MaterialPageRoute(builder: (context) => SettingsScreen(
        sampleRate: _sampleRate,
        bufferSize: _bufferSize,
        autoConnect: _autoConnect,
        startMinimized: _startMinimized,
        showNotifications: _showNotifications,
        daemonUrl: _daemonUrl,
        onSave: (sampleRate, bufferSize, autoConnect, startMinimized, showNotifications, daemonUrl) {
          setState(() {
            _sampleRate = sampleRate;
            _bufferSize = bufferSize;
            _autoConnect = autoConnect;
            _startMinimized = startMinimized;
            _showNotifications = showNotifications;
            _daemonUrl = daemonUrl;
          });
        },
      )),
    );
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
            SizedBox(
              width: double.infinity,
              child: OutlinedButton.icon(
                onPressed: _isDiscovering ? null : _discoverPeers,
                icon: _isDiscovering
                    ? const SizedBox(width: 16, height: 16, child: CircularProgressIndicator(strokeWidth: 2))
                    : const Icon(Icons.search),
                label: Text(_isDiscovering ? 'Searching...' : 'Discover Peers'),
                style: OutlinedButton.styleFrom(
                  padding: const EdgeInsets.symmetric(vertical: 16),
                ),
              ),
            ),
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
                          Text('Audio Streaming', style: TextStyle(fontWeight: FontWeight.bold)),
                          Text('Send microphone audio to Linux', style: TextStyle(color: Colors.grey, fontSize: 12)),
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
          ],
        ),
      ),
    );
  }
}

class SettingsScreen extends StatefulWidget {
  final int sampleRate;
  final int bufferSize;
  final bool autoConnect;
  final bool startMinimized;
  final bool showNotifications;
  final String daemonUrl;
  final Function(int, int, bool, bool, bool, String) onSave;

  const SettingsScreen({
    super.key,
    required this.sampleRate,
    required this.bufferSize,
    required this.autoConnect,
    required this.startMinimized,
    required this.showNotifications,
    required this.daemonUrl,
    required this.onSave,
  });

  @override
  State<SettingsScreen> createState() => _SettingsScreenState();
}

class _SettingsScreenState extends State<SettingsScreen> {
  late int _sampleRate;
  late int _bufferSize;
  late bool _autoConnect;
  late bool _startMinimized;
  late bool _showNotifications;
  late String _daemonUrl;

  final List<int> _sampleRates = [8000, 16000, 44100, 48000, 96000];
  final List<int> _bufferSizes = [128, 256, 512, 1024, 2048];

  @override
  void initState() {
    super.initState();
    _sampleRate = widget.sampleRate;
    _bufferSize = widget.bufferSize;
    _autoConnect = widget.autoConnect;
    _startMinimized = widget.startMinimized;
    _showNotifications = widget.showNotifications;
    _daemonUrl = widget.daemonUrl;
  }

  void _save() {
    widget.onSave(_sampleRate, _bufferSize, _autoConnect, _startMinimized, _showNotifications, _daemonUrl);
    Navigator.pop(context);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Settings'),
        actions: [
          TextButton(
            onPressed: _save,
            child: const Text('Save', style: TextStyle(color: Colors.pink)),
          ),
        ],
      ),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          // Audio Settings
          _buildSectionHeader('Audio'),
          Card(
            child: Column(children: [
              ListTile(
                leading: const Icon(Icons.graphic_eq),
                title: const Text('Sample Rate'),
                subtitle: Text('$_sampleRate Hz'),
                trailing: const Icon(Icons.chevron_right),
                onTap: () => _showPicker('Sample Rate', _sampleRates.map((e) => '$e Hz').toList(), _sampleRate, (value) {
                  setState(() => _sampleRate = int.parse(value.replaceAll(' Hz', '')));
                }),
              ),
              const Divider(height: 1),
              ListTile(
                leading: const Icon(Icons.memory),
                title: const Text('Buffer Size'),
                subtitle: Text('$_bufferSize samples'),
                trailing: const Icon(Icons.chevron_right),
                onTap: () => _showPicker('Buffer Size', _bufferSizes.map((e) => '$e').toList(), _bufferSize, (value) {
                  setState(() => _bufferSize = int.parse(value));
                }),
              ),
            ]),
          ),
          const SizedBox(height: 16),

          // Connection Settings
          _buildSectionHeader('Connection'),
          Card(
            child: Column(children: [
              ListTile(
                leading: const Icon(Icons.link),
                title: const Text('Daemon URL'),
                subtitle: Text(_daemonUrl),
                onTap: () => _showTextInput('Daemon URL', _daemonUrl, (value) => setState(() => _daemonUrl = value)),
              ),
              const Divider(height: 1),
              SwitchListTile(
                secondary: const Icon(Icons.auto_fix_high),
                title: const Text('Auto Connect'),
                subtitle: const Text('Automatically connect on startup'),
                value: _autoConnect,
                onChanged: (value) => setState(() => _autoConnect = value),
              ),
            ]),
          ),
          const SizedBox(height: 16),

          // Startup Settings
          _buildSectionHeader('Startup'),
          Card(
            child: Column(children: [
              SwitchListTile(
                secondary: const Icon(Icons.minimize),
                title: const Text('Start Minimized'),
                subtitle: const Text('Start in system tray'),
                value: _startMinimized,
                onChanged: (value) => setState(() => _startMinimized = value),
              ),
              const Divider(height: 1),
              SwitchListTile(
                secondary: const Icon(Icons.notifications),
                title: const Text('Show Notifications'),
                subtitle: const Text('Display connection status notifications'),
                value: _showNotifications,
                onChanged: (value) => setState(() => _showNotifications = value),
              ),
            ]),
          ),
          const SizedBox(height: 16),

          // About
          _buildSectionHeader('About'),
          Card(
            child: Column(children: [
              const ListTile(
                leading: Icon(Icons.info),
                title: Text('Phonemic'),
                subtitle: Text('Version 1.0.0'),
              ),
              const Divider(height: 1),
              ListTile(
                leading: const Icon(Icons.code),
                title: const Text('Source Code'),
                subtitle: const Text('View on GitHub'),
                trailing: Icon(Icons.open_in_new, color: Colors.pink),
                onTap: () {},
              ),
            ]),
          ),
        ],
      ),
    );
  }

  Widget _buildSectionHeader(String title) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: Text(
        title,
        style: const TextStyle(fontSize: 14, fontWeight: FontWeight.bold, color: Colors.pink),
      ),
    );
  }

  void _showPicker(String title, List<String> items, int current, Function(String) onSelect) {
    showModalBottomSheet(
      context: context,
      builder: (context) => Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Padding(
            padding: const EdgeInsets.all(16),
            child: Text(title, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
          ),
          ...items.map((item) => ListTile(
            title: Text(item),
            trailing: item == '$current' ? const Icon(Icons.check, color: Colors.pink) : null,
            onTap: () {
              onSelect(item);
              Navigator.pop(context);
            },
          )),
          const SizedBox(height: 16),
        ],
      ),
    );
  }

  void _showTextInput(String title, String current, Function(String) onSave) {
    final controller = TextEditingController(text: current);
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(title),
        content: TextField(controller: controller, decoration: InputDecoration(hintText: title)),
        actions: [
          TextButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
          TextButton(
            onPressed: () {
              onSave(controller.text);
              Navigator.pop(context);
            },
            child: const Text('Save', style: TextStyle(color: Colors.pink)),
          ),
        ],
      ),
    );
  }
}