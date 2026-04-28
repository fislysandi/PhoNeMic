# Phonemic UI Design Guidelines — Material 3

All UI work in the ClojureDart/Flutter migration MUST follow these Material 3 guidelines.

## Design System

### Colors
- Use Material 3 color system via `ColorScheme.fromSeed`
- Seed color: `Colors.indigo` (primary brand)
- Background: `ColorScheme.surface` / `surfaceContainer`
- Error: `ColorScheme.error`
- Success: `Colors.green.shade600` (not a Material token — use sparingly)

```clojure
;; Example: theming in ClojureDart
(f/widget
  (m/MaterialApp
    .theme (m/ThemeData
             .useMaterial3 true
             .colorScheme (m/ColorScheme.fromSeed
                           .seedColor (m/Colors.indigo)))))
```

### Typography
- Headlines: `headlineSmall`, `headlineMedium`
- Titles: `titleMedium`, `titleSmall`
- Body: `bodyMedium`, `bodySmall`
- Labels: `labelLarge` (buttons), `labelSmall` (captions)

### Elevation & Surfaces
- Cards: elevation `2` (resting), `4` (pressed)
- Dialogs/Sheets: elevation `8`
- AppBar: elevation `0` (scrolled under)

### Spacing & Layout
- Default padding: `16dp`
- Section spacing: `24dp`
- Element spacing: `12dp`
- Content max-width: `600dp` (phone), `840dp` (tablet), `1200dp` (desktop)
- Use `m/LayoutBuilder` or `m/MediaQuery` for responsive breakpoints

---

## Component Usage

### AppBar (Top Bar)
```clojure
(m/AppBar
  .title (m/Text "Phonemic")
  .backgroundColor (.-color (m/Theme.of :context) .surface)
  .elevation 0)
```

### Cards
```clojure
(m/Card
  .child (m/Padding
           .padding (m/EdgeInsets.all 16)
           .child (m/Column
                    .children [(m/Text "Transport" (m/TextStyle .style m/TextTheme.titleMedium))
                               (m/SizedBox .height 8)
                               (m/Text "Select connection method")])))
```

### Buttons
- Primary action: `m/ElevatedButton` or `m/FilledButton`
- Secondary: `m/OutlinedButton`
- Text-only: `m/TextButton`
- Icon buttons: `m/IconButton`

```clojure
(m/FilledButton
  .onPressed #(do-action %)
  .child (m/Text "Connect"))
```

### ToggleButtons / Chips (Transport Selector)
```clojure
(m/Wrap
  .spacing 8
  .children [(m/ChoiceChip
               .label (m/Text "Wi-Fi")
               .selected? (= @active-transport :wifi)
               .onSelected #(swap! ...))]
```

### Text Fields
```clojure
(m/TextField
  .controller peer-input-controller
  .label (m/Text "Peer address")
  .decoration (m/InputDecoration
                 .border (m/OutlineInputBorder)
                 .hintText "192.168.1.42"))
```

### Lists (Peer List)
```clojure
(m/ListView
  .children [(m/ListTile
                .leading (m/Icon m/Icons.wifi)
                .title (m/Text "Pixel 7")
                .subtitle (m/Text "192.168.1.42")
                .onTap #(select-peer ...))])
```

### Switches & Toggles
```clojure
(m/Row
  .children [(m/Text "Streaming")
              (m/Spacer)
              (m/Switch
                .value @streaming?
                .onChanged #(swap! app-state assoc :streaming? %))])
```

### Progress Indicators
- Indeterminate: `m/CircularProgressIndicator`
- Determinate: `m/LinearProgressIndicator` with `.value`

### SnackBars (Errors / Status)
```clojure
(m/ScaffoldMessenger.of :context
  .showSnackBar
  (m/SnackBar
    .content (m/Text "Connection failed")
    .backgroundColor (.-color (m/Theme.of :context) .error)))
```

### Dialogs
```clojure
(m/showDialog
  :context :context
  .builder #(m/AlertDialog
              .title (m/Text "Disconnect?")
              .content (m/Text "Are you sure you want to disconnect?")
              .actions [(m/TextButton
                          .onPressed #(Navigator.pop %)
                          .child (m/Text "Cancel"))
                         (m/FilledButton
                          .onPressed #(do-disconnect %)
                          .child (m/Text "Disconnect"))]))
```

---

## Status & Feedback

### Error States
- Use `m/Text` with `ColorScheme.error` for inline errors
- Use `SnackBar` for transient errors
- Use `AlertDialog` for blocking errors

```clojure
(when-let [err (:error @app-state)]
  (m/Text (.-message err)
          (m/TextStyle .color (.-color (m/Theme.of :context) .error))))
```

### Success / Status
- Use `m/Chip` with `Colors.green` for connected state
- Use `m/LinearProgressIndicator` during discovery/connecting

---

## Responsive Layout

### Breakpoints
```clojure
(defn layout-type [context]
  (let [width (.-size (m/MediaQuery.of context) .width)]
    (cond
      (< width 600) :phone
      (< width 840) :tablet
      :else :desktop)))

;; Usage in widget
(f/widget
  :watch [layout (f/$ (layout-type :context))]
  (case layout
    :phone (portrait-layout)
    :tablet (tablet-layout)
    :desktop (desktop-layout)))
```

### Navigation
- Phone: `m/BottomNavigationBar` or `m/NavigationDrawer`
- Tablet/Desktop: `m/NavigationRail` (side) + `m/AppBar`

```clojure
;; NavigationRail for larger screens
(when (>= width 840)
  (m/NavigationRail
    .destinations [(m/NavigationRailDestination .icon (m/Icon m/Icons.mic) .label (m/Text "Stream"))
                   (m/NavigationRailDestination .icon (m/Icon m/Icons.settings) .label (m/Text "Settings"))]))
```

---

## Icons
- Use `m/Icons.*` from Material Icons
- Key icons: `m/Icons.wifi`, `m/Icons.bluetooth`, `m/Icons.usb`, `m/Icons.mic`, `m/Icons.settings`
- For transport: `wifi`, `bluetooth`, `usb` (use `m/Icons.usb` or `m/Icons.cable`)

---

## Accessibility
- All interactive elements must have semantic labels: `.semanticLabel` on `IconButton`, `.label` on `TextField`
- Color contrast: minimum 4.5:1 for normal text, 3:1 for large text
- Touch targets: minimum `48dp` (use `m/IconButton` which enforces this)

---

## Dark Mode
```clojure
(m/MaterialApp
  .theme (m/ThemeData .useMaterial3 true ...)
  .darkTheme (m/ThemeData
               .useMaterial3 true
               .brightness m/Brightness.dark
               .colorScheme (m/ColorScheme.fromSeed
                             .seedColor (m/Colors.indigo)
                             .brightness m/Brightness.dark)))
```

---

## Migration Notes (CLJS → ClojureDart)
- Reagent `[:div.card ...]` → `(m/Card .child ...)`
- Reagent `[:button ...]` → `(m/ElevatedButton .onPressed ... .child ...)`
- Inline styles → `m/TextStyle`, `m/EdgeInsets`, `m/SizedBox`
- CSS classes → Material components with proper tokens
- `swap!` on atom → `:watch` on atom + rebuild (ClojureDart auto-rebuilds)

---

## Reference
- Material 3 spec: https://m3.material.io/
- Flutter Material 3: https://api.flutter.dev/flutter/material/material-library.html
- ClojureDart widgets: https://github.com/Tensegritics/ClojureDart/tree/main/samples
