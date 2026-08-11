## 2026-06-11 - Implement shell security validation
**Vulnerability:** Unvalidated Electron `shell` module operations. Malicious URI schemes (e.g., `file:`, `shell:`, `ms-settings:`) or path traversal could lead to Remote Code Execution (RCE) or sensitive data exposure.
**Learning:** Standard Electron `shell.openExternal` and `shell.openPath` do not validate input by default. Any untrusted input passed to these can be dangerous.
**Prevention:** Centralize shell operations in a security utility that validates URL protocols (allowing only `http:`/`https:`) and restricts file paths to allowed application directories using strict string comparison and `path.sep` to prevent partial path matches.

## 2026-06-23 - Pervasive path validation across IPC and Gateway
**Vulnerability:** Path traversal and unauthorized local file access in multiple IPC handlers and internal services. Renderer-supplied paths were used in `fs` operations without validation.
**Learning:** Centralized security utilities are ineffective if not consistently applied to all entry points where user-controlled paths enter the main process (IPC handlers, internal service methods).
**Prevention:** Audit all IPC handlers that accept file paths and enforce `isSafePath` validation at the earliest possible stage. Use safe wrappers like `safeOpenPath` for all shell operations.
