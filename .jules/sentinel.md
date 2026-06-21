## 2026-06-11 - Implement shell security validation
**Vulnerability:** Unvalidated Electron `shell` module operations. Malicious URI schemes (e.g., `file:`, `shell:`, `ms-settings:`) or path traversal could lead to Remote Code Execution (RCE) or sensitive data exposure.
**Learning:** Standard Electron `shell.openExternal` and `shell.openPath` do not validate input by default. Any untrusted input passed to these can be dangerous.
**Prevention:** Centralize shell operations in a security utility that validates URL protocols (allowing only `http:`/`https:`) and restricts file paths to allowed application directories using strict string comparison and `path.sep` to prevent partial path matches.

## 2026-06-21 - Enforce path validation across IPC handlers
**Vulnerability:** Path traversal risks in session deletion, media handling, and skill management.
**Learning:** Centralized security utilities (like `shell-security.ts`) are insufficient if not consistently enforced across all modules; new features frequently bypass protections by using direct Node.js or Electron APIs (e.g., `shell`, `fs`).
**Prevention:** Audit all IPC handlers and service methods that accept file paths and wrap them with `isSafePath` or `safeOpenPath` validation.
