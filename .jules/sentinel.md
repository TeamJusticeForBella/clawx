## 2026-06-11 - Implement shell security validation
**Vulnerability:** Unvalidated Electron `shell` module operations. Malicious URI schemes (e.g., `file:`, `shell:`, `ms-settings:`) or path traversal could lead to Remote Code Execution (RCE) or sensitive data exposure.
**Learning:** Standard Electron `shell.openExternal` and `shell.openPath` do not validate input by default. Any untrusted input passed to these can be dangerous.
**Prevention:** Centralize shell operations in a security utility that validates URL protocols (allowing only `http:`/`https:`) and restricts file paths to allowed application directories using strict string comparison and `path.sep` to prevent partial path matches.

## 2026-06-29 - Path traversal in Host API routes
**Vulnerability:** Host API routes (`/api/files/*`, `/api/sessions/delete`, `/api/clawhub/open-*`) accepted unvalidated file paths from the request body, allowing arbitrary file read/write/rename outside allowed application directories.
**Learning:** Security utilities like `isSafePath` must be consistently applied across all entry points, including internal HTTP servers, not just Electron IPC handlers.
**Prevention:** Enforce `isSafePath` validation for all user-provided file paths in Host API route handlers before any file system operations.
