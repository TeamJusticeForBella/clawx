## 2026-06-11 - Implement shell security validation
**Vulnerability:** Unvalidated Electron `shell` module operations. Malicious URI schemes (e.g., `file:`, `shell:`, `ms-settings:`) or path traversal could lead to Remote Code Execution (RCE) or sensitive data exposure.
**Learning:** Standard Electron `shell.openExternal` and `shell.openPath` do not validate input by default. Any untrusted input passed to these can be dangerous.
**Prevention:** Centralize shell operations in a security utility that validates URL protocols (allowing only `http:`/`https:`) and restricts file paths to allowed application directories using strict string comparison and `path.sep` to prevent partial path matches.

## 2026-06-26 - Consistent enforcement of shell security wrappers
**Vulnerability:** New features or refactors frequently bypass centralized security utilities (like `shell-security.ts`) by directly importing and using Electron's `shell` or Node's `fs` modules.
**Learning:** Centralized security utilities are insufficient without consistent enforcement across the entire codebase. Callers of `safeOpenPath` must also correctly handle its return value (non-empty string on failure), as it mimics Electron's non-throwing error behavior.
**Prevention:** Perform regular security audits of all modules and enforce the use of established security wrappers through documentation and potentially automated linting rules to prevent direct use of dangerous APIs.
