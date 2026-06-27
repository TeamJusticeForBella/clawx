## 2026-06-11 - Implement shell security validation
**Vulnerability:** Unvalidated Electron `shell` module operations. Malicious URI schemes (e.g., `file:`, `shell:`, `ms-settings:`) or path traversal could lead to Remote Code Execution (RCE) or sensitive data exposure.
**Learning:** Standard Electron `shell.openExternal` and `shell.openPath` do not validate input by default. Any untrusted input passed to these can be dangerous.
**Prevention:** Centralize shell operations in a security utility that validates URL protocols (allowing only `http:`/`https:`) and restricts file paths to allowed application directories using strict string comparison and `path.sep` to prevent partial path matches.

## 2026-06-27 - Consistently enforce path validation across IPC and Host API
**Vulnerability:** Unvalidated file paths in IPC handlers and Host API routes allowed access to files outside designated application directories.
**Learning:** Centralized security utilities like `isSafePath` are only effective if consistently applied to ALL entry points that handle filesystem paths, including both Electron IPC and internal HTTP API routes.
**Prevention:** Audit all routes and handlers that accept file paths and mandate the use of `isSafePath` or similar validation utilities before performing any file system operations (`fs.readFile`, `fs.copyFile`, `fs.rename`, etc.).
