# PhoNeMic Naming Conventions Guide

## Namespace Naming
### Format: `kebab-case` with hierarchical structure
```
# Correct:
phonemic.cli
phonemic.transport
phonemic.daemon
phonemic.ui.core
phonemic.shared.config

# Incorrect:
phonemic.CLI
phonemicTransport
phonemic_transport
```

### Hierarchy Convention
- `cli` - Command-line interface code
- `ui` - User interface code (ClojureScript)
- `dev` - Development/validation code
- `shared` - Cross-platform code (CLJC files)
- `daemon` - Server/background process code

## Function Naming
### Format: `kebab-case`
```
# Standard functions:
connect-by-transport
normalize-peer
start-server!
parse-opts

# Private functions (internal to namespace):
-parse-opts (prefix with dash)
-connect-usb
-main

# Predicates (return true/false):
connected?
streaming?
valid-input?

# Multi-word predicates:
is-connected?
have-permission?
can-process?

# Mutating functions (change state):
start-server! (bang suffix - !)
update-session! (bang suffix - !)
```

## Variable Naming
### Format: `kebab-case`
```
# Regular variables:
session
transport-type
peer-endpoint

# Private variables (internal to namespace):
-error-msg (prefix with dash)
-config-options

# Constants (with ^:const metadata):
^:const bluetooth-mac-pattern
^:const default-timeout
```

## Keyword Naming
### Format: `kebab-case` (typically namespaced)
```
# Internal keywords:
:connected? (boolean flags)
:peer (data fields)
:error
:session
:transport

# Namespaced keywords:
::connected?
::peer
::error
```

## File Naming
### Format: `kebab-case` for Clojure files
```
# Clojure files (.clj):
cli.clj
transport.clj
daemon.clj

# ClojureScript files (.cljs):
core.cljs
app.cljs

# Cross-platform files (.cljc):
transport.cljc
config.cljc
connection.cljc
```

## Key Conventions
- All identifiers use kebab-case (words separated by hyphens)
- Boolean values and predicate functions end with `?`
- Side-effecting functions end with `!` (bang)
- Private functions/vars are prefixed with `-`
- Related functionality grouped into appropriately named namespaces