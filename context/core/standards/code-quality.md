# Code Quality Standards

## Universal Principles
- Write code for humans first, computers second
- Maintain readability and clarity in all code
- Use meaningful names for variables, functions, and namespaces
- Follow established language conventions
- Keep functions and namespaces focused on a single responsibility
- Minimize side effects and prefer pure functions when possible
- Document complex logic with clear comments

## Language-Specific Enhancements

### Clojure/ClojureScript Specifics (Applied to PhoNeMic project)

#### Style
- Use `kebab-case` for function and variable names
- Use `PascalCase` only when interfacing with Java
- Private functions and vars prefixed with `-`
- Predicate functions end with `?`
- Impure functions end with `!`
- Use spaces for indentation (2 spaces in Clojure)

#### Structure
- Organize namespaces by domain functionality
- Keep related functionality in the same namespace
- Use `:require` with aliases for clarity
- Group related `let` bindings together
- Use threading macros (`->`, `->>`) to simplify nested function calls

#### Error Handling
- Use the result map pattern: `{:ok boolean :error {...}}`
- Provide meaningful error messages
- Include hints for remediation when possible
- Categorize errors with typed keywords

#### Testing
- Write validation functions for key business logic
- Use the smoke test pattern for integration verification
- Cover edge cases and failure paths
- Validate data contracts between layers

### Common Lisp Specifics (if applicable)
- Use `kebab-case` or `snake_case` for function names
- Use `*earmuffs*` for special/dynamic variables
- Follow proper lambda list conventions
- Use appropriate packages and exports

### JavaScript/TypeScript Specifics (if applicable)
- Use ESLint and Prettier with project-specific rules
- Follow Airbnb or Google style guides
- Use TypeScript for strong typing
- Implement proper error handling with try/catch

## Review Checklist
Before committing code, verify:

### For Clojure/ClojureScript:
- [ ] Functions have single responsibility
- [ ] Names are clear and descriptive
- [ ] Proper use of threading macros for readability
- [ ] Error handling follows the result map pattern
- [ ] Namespaces follow kebab-case convention
- [ ] Private functions properly prefixed with -
- [ ] Side effects are isolated and marked with !
- [ ] Predicate functions properly end with ?

### For all languages:
- [ ] Code is properly commented where complex
- [ ] Follows project naming conventions
- [ ] No hard-coded values except where appropriate constants
- [ ] Tests cover normal operation and edge cases
- [ ] Security implications considered for user input
- [ ] Performance implications considered for loops/functions called repeatedly

## Automated Checks
Projects should implement:
- Code formatting with consistent style
- Linting to catch common mistakes
- Unit tests with acceptable coverage threshold
- Integration tests for critical paths
- Type checking where applicable