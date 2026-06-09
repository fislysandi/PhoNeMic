import 'package:flutter/material.dart';

/// Settings screen — audio, connection, camera, startup, about.
class SettingsScreen extends StatefulWidget {
  final int sampleRate;
  final int bufferSize;
  final bool autoConnect;
  final bool startMinimized;
  final bool showNotifications;
  final String daemonUrl;
  final bool cameraActive;
  final Function(int, int, bool, bool, bool, String, bool) onSave;
  final VoidCallback onAudioConfig;

  const SettingsScreen({
    super.key,
    required this.sampleRate,
    required this.bufferSize,
    required this.autoConnect,
    required this.startMinimized,
    required this.showNotifications,
    required this.daemonUrl,
    required this.cameraActive,
    required this.onSave,
    required this.onAudioConfig,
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
  late bool _cameraActive;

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
    _cameraActive = widget.cameraActive;
  }

  void _save() {
    widget.onSave(_sampleRate, _bufferSize, _autoConnect, _startMinimized,
        _showNotifications, _daemonUrl, _cameraActive);
    widget.onAudioConfig();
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
                onTap: () => _showPicker(
                    'Sample Rate',
                    _sampleRates.map((e) => '$e Hz').toList(),
                    _sampleRate,
                    (value) {
                  setState(() => _sampleRate =
                      int.parse(value.replaceAll(' Hz', '')));
                }),
              ),
              const Divider(height: 1),
              ListTile(
                leading: const Icon(Icons.memory),
                title: const Text('Buffer Size'),
                subtitle: Text('$_bufferSize samples'),
                trailing: const Icon(Icons.chevron_right),
                onTap: () => _showPicker(
                    'Buffer Size',
                    _bufferSizes.map((e) => '$e').toList(),
                    _bufferSize,
                    (value) {
                  setState(() => _bufferSize = int.parse(value));
                }),
              ),
            ]),
          ),
          const SizedBox(height: 16),

          // Camera Settings
          _buildSectionHeader('Camera'),
          Card(
            child: Column(children: [
              SwitchListTile(
                secondary: const Icon(Icons.videocam),
                title: const Text('Enable Camera'),
                subtitle: const Text('Stream phone camera to Linux'),
                value: _cameraActive,
                onChanged: (value) => setState(() => _cameraActive = value),
              ),
              const Divider(height: 1),
              ListTile(
                leading: const Icon(Icons.videocam),
                title: const Text('Camera Device'),
                subtitle: const Text('Default (auto-select)'),
                trailing: const Icon(Icons.chevron_right),
                enabled: _cameraActive,
                onTap: _cameraActive
                    ? () => _showPicker('Camera Device', ['Default'], 0, (_) {})
                    : null,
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
                onTap: () =>
                    _showTextInput('Daemon URL', _daemonUrl, (value) {
                  setState(() => _daemonUrl = value);
                }),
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
        style: const TextStyle(
          fontSize: 14,
          fontWeight: FontWeight.bold,
          color: Colors.pink,
        ),
      ),
    );
  }

  void _showPicker(
      String title, List<String> items, int current, Function(String) onSelect) {
    showModalBottomSheet(
      context: context,
      builder: (context) => Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Padding(
            padding: const EdgeInsets.all(16),
            child: Text(title,
                style:
                    const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
          ),
          ...items.map((item) => ListTile(
                title: Text(item),
                trailing: item.contains('$current')
                    ? const Icon(Icons.check, color: Colors.pink)
                    : null,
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
        content: TextField(
            controller: controller,
            decoration: InputDecoration(hintText: title)),
        actions: [
          TextButton(
              onPressed: () => Navigator.pop(context),
              child: const Text('Cancel')),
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
