# PhoNeMic Project Structure Guide

## Overview
PhoNeMic is a Linux + Android phone microphone app built from a shared Clojure/ClojureScript codebase. The project follows a carefully organized structure to support cross-platform development.

## Directory Structure
```
phonemic/
├── deps.edn                 # Clojure dependency management
├── shadow-cljs.edn          # ClojureScript build configuration
├── package.json             # Node.js dependencies and scripts
├── README.md                # Project overview and setup
├── src/
│   ├── cli/                 # Command-line interface code
│   │   └── phonemic/        # CLI-specific namespaces
│   ├── ui/                  # User interface (ClojureScript)
│   │   └── phonemic/        # UI-specific namespaces
│   ├── shared/              # Cross-platform code (CLJC)
│   │   └── phonemic/        # Shared domain logic
│   └── dev/                 # Development and validation code
│       └── phonemic/        # Validation and smoke test files
├── public/                  # Static assets and HTML
│   ├── index.html           # Main HTML page
│   ├── js/                  # Compiled ClojureScript output
│   └── phonemic-bridge.js   # Platform bridge script
├── android-shell/           # Android WebView container
├── electron/                # Electron app wrapper
├── systemd/                 # Linux systemd service configs
├── flatpak/                 # Linux Flatpak packaging
├── scripts/                 # Utility scripts
└── release/                 # Build outputs
```

## Source Code Organization

### CLI Layer (`src/cli/`)
- Contains command-line interface implementation
- Interacts with daemon via HTTP API
- Handles user input and command parsing
- Manages Java interop for network operations
- Example: `phonemic.cli`, `phonemic.daemon`

### UI Layer (`src/ui/`)
- Contains ClojureScript code for the user interface
- Uses Reagent for reactive UI components
- Communicates with daemon via platform bridge
- Example: `phonemic.core`, `phonemic.app`

### Shared Logic (`src/shared/`)
- Contains cross-platform domain logic
- Written in `.cljc` for compatibility
- Implements business logic, data validation
- Example: `phonemic.transport`, `phonemic.connection`

### Development/Validation (`src/dev/`)
- Contains development tools and validations
- Includes smoke tests and integration tests
- Used for domain validation and testing
- Example: `phonemic.smoke`, `*_validation.clj`

## Build System Configuration
- `deps.edn`: Manages Clojure dependencies and aliases
- `shadow-cljs.edn`: Configures ClojureScript compilation
- `package.json`: Node.js dependencies and build scripts

## Key Configuration Files
- `deps.edn`: Dependency coordination with aliases:
  - `:dev`: Extra paths for development (`src/ui`, `public`)
  - `:cli`: Extra paths for CLI (`src/cli`)
  - `:coffi`: JVM opts for native access

- `shadow-cljs.edn`: ClojureScript build targets:
  - `:app`: Browser-based UI with module bundling

## Resource Locations
- HTML templates: `public/index.html`
- Static assets: `public/` (images, stylesheets, etc.)
- Compiled JS: `public/js/`
- Android-specific: `android-shell/`
- Linux packaging: `flatpak/`, `systemd/`
- Build outputs: `release/`

## Naming Convention for Directories
- `cli` - Command-line interface code
- `ui` - User interface code (ClojureScript)
- `shared` - Cross-platform code (CLJC files)
- `dev` - Development/validation code
- `android-shell` - Android WebView wrapper
- `electron` - Desktop wrapper
- `flatpak` - Linux packaging
- `systemd` - Linux service configuration