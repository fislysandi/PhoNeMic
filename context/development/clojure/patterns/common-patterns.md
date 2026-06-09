# PhoNeMic Common Patterns

## Result Map Pattern
### Description
Functions return standardized maps indicating success/failure status
```clojure
;; Success
{:ok true
 :data {...}}

;; Failure
{:ok false
 :error {:type :validation
         :message "Invalid input"
         :hint "Provide correct value"}}
```

### Usage Examples
- API responses
- Validation results
- Operation outcomes
- Transport connection results

## Cross-Platform Code Sharing
### CLJC Files
Shared logic resides in `.cljc` files compatible with both Clojure and ClojureScript:
```clojure
(defn normalize-peer [peer]
  (some-> peer str/trim))
```

### Reader Conditionals
Platform-specific code uses reader conditionals:
```clojure
#?(:clj (clojure-specific-code)
   :cljs (clojurescript-specific-code))
```

## Namespace Organization
### Domain-Based Packaging
Namespaces are organized around domain concepts:
```
phonemic.transport    ; Transport layer logic
phonemic.connection   ; Connection management
phonemic.daemon       ; Server functionality
phonemic.cli          ; Command-line interface
```

### Import Conventions
```clojure
(ns phonemic.example
  (:require [clojure.string :as str]
            [phonemic.transport :as transport])
  (:import (java.net URI)
           (java.util UUID)))
```

## Error Handling Pattern
### Typed Errors
Errors are structured with type, message, and optional hints:
```clojure
{:type :validation    ; :validation, :network, :internal
 :message "..."       ; Human-readable error message
 :hint "optional"}    ; Suggestion for resolution
```

### Error Creation Helpers
Helper functions encapsulate error creation:
```clojure
(defn- error-result [type message hint]
  {:ok false
   :error {:type type
           :message message
           :hint hint}})
```

## Functional Composition
### Thread-First Macro
Commonly used for data transformation pipelines:
```clojure
(-> session
    (assoc :connected? true)
    (assoc :peer peer)
    (assoc :error nil))
```

### Partial Function Application
Pre-configured functions for specific scenarios:
```clojure
(case transport
  :usb (connect-usb session peer)
  :adb (connect-adb session peer)
  :wifi (connect-wifi session peer))
```

## Configuration Management
### Map-Based Configuration
Configuration passed as maps with predictable keys:
```clojure
{:host "127.0.0.1"
 :port 17880
 :timeout 5000}
```

## State Management
### Session-Based State
Application state maintained through session maps:
```clojure
{:connected? false
 :streaming? false
 :peer "..."
 :transport :wifi}
```

### State Transitions
Functions transform state through pure functions:
```clojure
(-> (connection/initial-session)
    (connection/select-transport :usb)
    (connection/connect "192.168.1.42")
    (connection/start-stream))
```

## Testing Patterns
### Validation Files
Located in `src/dev/`, validation files test functionality:
```clojure
;; Example: *_validation.clj files
(defn test-connect-behavior []
  ...)
```

### Smoke Tests
Basic integration tests in `src/dev/phonemic/smoke.clj`:
```clojure
(defn -main []
  (let [session (...)]
    (if (and (:connected? session) (:streaming? session))
      (println "smoke-ok")
      (println "smoke-failed"))))
```

## Java Interoperability
### Clean Wrappers
Java interop wrapped in idiomatic Clojure functions:
```clojure
(defn- json-request [method path body host port]
  (let [client (HttpClient/newHttpClient)
        uri (URI/create (str "http://" host ":" port path))]
    ...))
```

### Exception Handling
Java exceptions caught and normalized:
```clojure
(catch Exception e
  {:ok false
   :error {:type :network
           :message "Daemon request failed"
           :hint (.getMessage e)}})
```

## Component Organization
### Small, Focused Functions
Functions designed for single responsibilities:
```clojure
(defn- connect-usb [session _peer]
  (success-result session "usb:direct"))

(defn- connect-wifi [session peer]
  ...)
```

### Helper Functions
Private helper functions prefixed with `-`:
```clojure
(defn- normalize-peer [peer]
  (some-> peer str/trim))
```

## API Design
### Consistent Parameter Order
Functions follow consistent parameter ordering:
- State/session first when applicable
- Configuration maps after state
- Callbacks last

### Symmetric Operations
Paired operations for resource management:
```clojure
(audio-setup)  ;; setup
(audio-teardown) ;; cleanup
```