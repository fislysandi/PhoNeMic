/// Phonemic configuration constants and defaults.
class PhonemicConfig {
  PhonemicConfig._();

  static const String appName = 'Phonemic';
  static const int defaultSampleRate = 48000;
  static const int defaultPort = 17880;
  static const String defaultHost = '127.0.0.1';

  static const List<TransportType> supportedTransports = [
    TransportType.usb,
    TransportType.adb,
    TransportType.wifi,
    TransportType.bluetooth,
  ];

  static String labelFor(TransportType transport) {
    switch (transport) {
      case TransportType.usb:
        return 'USB';
      case TransportType.adb:
        return 'ADB';
      case TransportType.wifi:
        return 'Wi-Fi';
      case TransportType.bluetooth:
        return 'Bluetooth';
    }
  }

  static String peerPlaceholderFor(TransportType transport) {
    switch (transport) {
      case TransportType.usb:
        return 'No endpoint required';
      case TransportType.adb:
        return 'device-id or host:port';
      case TransportType.wifi:
        return 'IP or host';
      case TransportType.bluetooth:
        return 'device name or AA:BB:CC:DD:EE:FF';
    }
  }
}

/// Supported transport types for phone-to-Linux connection.
enum TransportType {
  usb,
  adb,
  wifi,
  bluetooth;

  static TransportType fromString(String value) {
    return TransportType.values.firstWhere(
      (t) => t.name == value,
      orElse: () => TransportType.wifi,
    );
  }
}
