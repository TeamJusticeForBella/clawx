## 2026-06-11 - Implement shell security validation
**Vulnerability:** Unvalidated Electron `shell` module operations. Malicious URI schemes (e.g., `file:`, `shell:`, `ms-settings:`) or path traversal could lead to Remote Code Execution (RCE) or sensitive data exposure.
**Learning:** Standard Electron `shell.openExternal` and `shell.openPath` do not validate input by default. Any untrusted input passed to these can be dangerous.
**Prevention:** Centralize shell operations in a security utility that validates URL protocols (allowing only `http:`/`https:`) and restricts file paths to allowed application directories using strict string comparison and `path.sep` to prevent partial path matches.

## 2026-06-14 - Enforce security validation across all modules
**Vulnerability:** Inconsistent enforcement of shell and path security across multiple modules (ClawHub, IPC handlers, OAuth managers), leading to potential path traversal and unsafe URL execution.
**Learning:** Having a security utility (shell-security.ts) is not enough if it's not consistently used across the codebase. New features or refactors can easily bypass these protections by calling standard Electron or Node.js APIs directly.
**Prevention:** Regularly audit the codebase for direct usage of sensitive APIs like `shell.openExternal`, `shell.openPath`, `fs.rm`, and `fs.copyFile`. Enforce the use of validated wrappers through code reviews and automated linting rules where possible.
