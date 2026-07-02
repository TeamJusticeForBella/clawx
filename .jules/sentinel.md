## 2026-06-11 - Implement shell security validation
**Vulnerability:** Unvalidated Electron `shell` module operations. Malicious URI schemes (e.g., `file:`, `shell:`, `ms-settings:`) or path traversal could lead to Remote Code Execution (RCE) or sensitive data exposure.
**Learning:** Standard Electron `shell.openExternal` and `shell.openPath` do not validate input by default. Any untrusted input passed to these can be dangerous.
**Prevention:** Centralize shell operations in a security utility that validates URL protocols (allowing only `http:`/`https:`) and restricts file paths to allowed application directories using strict string comparison and `path.sep` to prevent partial path matches.

## 2026-07-02 - Enforce path validation in Host API routes
**Vulnerability:** Path traversal in Host API routes (`/api/files/*`, `/api/sessions/delete`). An attacker could read or delete arbitrary files by providing manipulated paths in request bodies.
**Learning:** Security utilities (like `isSafePath`) must be explicitly integrated into all new API layers. The Host API, while authenticated, remains a vector for path traversal if it trusts user-provided paths for file system operations.
**Prevention:** Always wrap file system operations in Host API routes with `isSafePath` validation. Standardize on `path.basename` for safe filename extraction.
