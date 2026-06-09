# PhoNeMic Clojure Coding Standards

## Overview
These standards apply to the PhoNeMic project, a Linux + Android phone microphone app built from a shared Clojure/ClojureScript codebase.

## Core Principles
- Prioritize functional programming patterns
- Use immutable data structures by default
- Emphasize data-driven design with maps, vectors, sets
- Favor pure functions when possible
- Follow the Unix philosophy of small, composable functions

## Naming Conventions
- Namespaces: `kebab-case` with dots for hierarchy (e.g., `phonemic.cli`, `phonemic.transport`)
- Functions: `kebab-case` (e.g., `connect-by-transport`, `normalize-peer`)
- Private functions: Use `-` prefix (e.g., `-main`, `-connect-usb`)
- Variables: `kebab-case` (e.g., `bluetooth-mac-pattern`)
- Constants: `kebab-case` with `^:const` metadata
- Predicates: End with `?` (e.g., `connected?`, `streaming?`)

## Namespace Organization
- Use `:require` with aliases for clarity (e.g., `[clojure.string :as str]`)
- Use `:import` for Java classes with fully qualified names
- Group imports logically: stdlib first, then project-specific
- Use `:as` aliases that are intuitive and concise

## Function Design
- Keep functions focused on a single responsibility
- Prefer descriptive, concise names over comments
- Use `loop`/`recur` for tail-call optimized recursion when needed
- Use `let` binding to clarify intermediate values
- Design functions to be easily testable with pure transformations

## Error Handling
- Follow the result-map pattern: `{:ok boolean :error {...}}`
- Use `try`/`catch` for exceptional cases, not control flow
- Provide meaningful error messages and type categorization
- Include hints for remediation when possible

## Cross-Platform Code (.cljc)
- Use reader conditionals `#?(:clj ... :cljs ...)` when platform-specific code is needed
- Keep shared code in `.cljc` files when possible
- Maintain consistent APIs across platforms

## Data Modeling
- Use maps for structured data with named fields
- Use keywords as map keys (preferably namespaced when appropriate)
- Design data schemas that reflect the domain concepts
- Leverage destructuring in function parameters and `let` bindings

## Testing Approach
- Validation files in `src/dev/` (e.g., `*_validation.clj`)
- Use simple, readable tests that exercise core functionality
- Focus on edge cases and failure paths
- Include smoke tests for integration validation

## Java Interoperability
- Use fully qualified Java class names in `:import` clauses
- Wrap Java interop in Clojure-friendly functions when possible
- Consider exception handling when calling Java methods
- Use `doto` macro for fluent interfaces when appropriate

## Code Organization
- Group related functions together in logical order
- Place private helper functions before their public consumers
- Use line breaks to separate functional blocks within larger functions
- Keep functions reasonably sized (ideally < 30 lines but exceptions allowed for clarity)