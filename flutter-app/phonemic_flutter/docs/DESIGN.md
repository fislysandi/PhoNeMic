# Phonemic Flutter — Design System

> Dark-themed Material 3 with pink seed color.

---

## 🎨 Color System

```dart
// Core theme — applied in main.dart
MaterialApp(
  theme: ThemeData(
    brightness: Brightness.dark,
    colorScheme: ColorScheme.fromSeed(
      seedColor: Colors.pink,
      brightness: Brightness.dark,
    ),
    useMaterial3: true,
    scaffoldBackgroundColor: const Color(0xFF1E1E2E),   // deep base
    cardTheme: const CardThemeData(
      color: Color(0xFF2D2D3F),                          // elevated surface
      elevation: 4,
    ),
    appBarTheme: const AppBarTheme(
      backgroundColor: Color(0xFF1E1E2E),
      elevation: 0,
    ),
  ),
)
```

| Token | Hex | Usage |
|---|---|---|
| `surface` | `#1E1E2E` | Scaffold, AppBar background |
| `surfaceContainer` | `#2D2D3F` | Cards, ListTiles, input fills |
| `primary` | from seed `pink` | FilledButton, active toggles |
| `error` | from scheme | Error text, destructive actions |
| `success` | `Colors.green.shade600` | Connected/LIVE indicators |

### Input Decoration
```dart
InputDecorationTheme(
  filled: true,
  fillColor: Color(0xFF2D2D3F),
  border: OutlineInputBorder(
    borderRadius: BorderRadius.circular(12),
    borderSide: BorderSide.none,
  ),
  focusedBorder: OutlineInputBorder(
    borderRadius: BorderRadius.circular(12),
    borderSide: BorderSide(color: Colors.pink, width: 2),
  ),
)
```

---

## 📐 Typography

Use Material 3 `TextTheme` tokens — no custom font families.

| Token | Usage |
|---|---|
| `headlineSmall` / `headlineMedium` | Section headers |
| `titleMedium` | Card titles, labels |
| `bodyMedium` | Primary content |
| `bodySmall` | Secondary info, hints |
| `labelLarge` | Buttons |
| `labelSmall` | Captions, status chips |

---

## 📏 Spacing & Layout

```dart
const kPadding = 24.0;       // screen edge padding
const kSectionGap = 24.0;    // between sections
const kElementGap = 12.0;    // between elements in a section
const kCardPadding = 16.0;   // inside cards
```

### Responsive Breakpoints
- Phone: `< 600dp` (single column, bottom nav)
- Tablet: `600–840dp` (two column, navigation rail)
- Desktop: `> 840dp` (multi column, full sidebar)

---

## 🧩 Component Patterns

### AppBar
```dart
AppBar(
  title: Row(children: [
    Icon(Icons.mic, color: Colors.pink),
    SizedBox(width: 8),
    Text('Phonemic'),
  ]),
  backgroundColor: const Color(0xFF1E1E2E),
  elevation: 0,
  actions: [ /* refresh, settings */ ],
)
```

### Status Card
```dart
Card(
  child: Padding(
    padding: EdgeInsets.all(16),
    child: Column(children: [
      Row(children: [
        Icon(connected ? Icons.check_circle : Icons.cancel,
             color: connected ? Colors.green : Colors.red),
        Text(connected ? 'Connected' : 'Not Connected',
             style: TextStyle(fontWeight: FontWeight.bold,
                              color: connected ? Colors.green : Colors.red)),
      ]),
      SizedBox(height: 12),
      Text(statusMessage, style: TextStyle(color: Colors.grey[400])),
    ]),
  ),
)
```

### Transport Selector (ChoiceChips)
```dart
Wrap(
  spacing: 8,
  children: transports.map((t) => ChoiceChip(
    label: Text(t['name']!),
    selected: selectedTransport == t['id'],
    selectedColor: Colors.pink.withValues(alpha: 0.3),
    onSelected: (_) => setState(() => selectedTransport = t['id']!),
  )).toList(),
)
```

### Primary Button
```dart
FilledButton.icon(
  onPressed: _connect,
  icon: Icon(Icons.link),
  label: Text('Connect'),
  style: FilledButton.styleFrom(
    backgroundColor: Colors.pink,
    padding: EdgeInsets.symmetric(vertical: 16),
  ),
)
```

### Destructive Button
```dart
OutlinedButton.icon(
  onPressed: _disconnect,
  icon: Icon(Icons.link_off),
  label: Text('Disconnect'),
  style: OutlinedButton.styleFrom(
    foregroundColor: Colors.red,
    side: BorderSide(color: Colors.red),
    padding: EdgeInsets.symmetric(vertical: 16),
  ),
)
```

### Camera Preview Panel
```dart
Card(
  child: Padding(
    padding: EdgeInsets.all(16),
    child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Row(children: [
        Icon(Icons.videocam, color: Colors.pink),
        SizedBox(width: 8),
        Text('Camera', style: TextStyle(fontWeight: FontWeight.bold)),
      ]),
      SizedBox(height: 12),
      AspectRatio(
        aspectRatio: 16 / 9,
        child: Container(
          decoration: BoxDecoration(
            color: Color(0xFF1E1E2E),
            borderRadius: BorderRadius.circular(12),
          ),
          child: cameraActive ? cameraPreview : placeholder,
        ),
      ),
    ]),
  ),
)
```

### Settings Section Header
```dart
Padding(
  padding: EdgeInsets.only(bottom: 8),
  child: Text(title,
    style: TextStyle(
      fontSize: 14, fontWeight: FontWeight.bold, color: Colors.pink,
    ),
  ),
)
```

---

## 🎥 Camera Support

### Architecture
```
Phone (Android Flutter)           Linux Desktop
┌────────────────────┐           ┌─────────────────────┐
│ MiniCamera capture │──video──→│ Dart Daemon receives │
│  → frame callback  │          │  → v4l2loopback write│
└────────────────────┘           └─────────────────────┘
```

### UI States
- **Idle**: "Camera not active" placeholder with camera icon
- **Preview**: Live camera feed (if supported on device)
- **Active**: Camera icon + "CAM" badge when streaming
- **Error**: Error state with retry option

---

## 📱 Screen Layout

### Home Screen (Phone)
```
┌─────────────────────────┐
│ AppBar: [🎤] Phonemic   │ ← refresh, settings
├─────────────────────────┤
│ Status Card             │ ← connected? + message
│                         │
│ Transport Selector      │ ← ChoiceChips row
│                         │
│ Peer Address TextField  │
│                         │
│ [Connect] [Discover]    │ ← primary actions
│                         │
│ Peers List (if found)   │
│                         │
│ Audio Streaming Switch  │ ← shown when connected
│                         │
│ Camera Preview Panel    │ ← NEW
│                         │
│ [Start Camera] toggle   │ ← NEW
└─────────────────────────┘
```

### Settings Screen
```
┌─────────────────────────┐
│ AppBar: Settings [Save] │
├─────────────────────────┤
│ AUDIO                   │
│ ├─ Sample Rate          │
│ └─ Buffer Size          │
│                         │
│ CONNECTION              │
│ ├─ Daemon URL           │
│ └─ Auto Connect         │
│                         │
│ CAMERA                  │ ← NEW section
│ ├─ Camera device        │
│ └─ Stream to daemon     │
│                         │
│ STARTUP                 │
│ ├─ Start Minimized      │
│ └─ Show Notifications   │
│                         │
│ ABOUT                   │
│ ├─ Version              │
│ └─ Source Code          │
└─────────────────────────┘
```

---

## ✨ Best Practices

1. **Dark theme only** — no light theme variant (audio tool, stays dark)
2. **Always use `withValues(alpha:)`** (not `withOpacity`) for transparency
3. **Status colors**: green for connected/LIVE, red for errors, pink for primary actions
4. **Loading states**: `CircularProgressIndicator` (16px strokeWidth 2) inside buttons during operations
5. **No emojis** — use Material icons instead
6. **Error feedback**: SnackBar for transient errors, inline `Text` with `color: theme.colorScheme.error` for persistent errors
7. **All interactive elements** need proper semantics (label on IconButton, etc.)
