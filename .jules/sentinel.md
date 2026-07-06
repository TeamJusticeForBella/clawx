## 2026-06-11 - Implement shell security validation
**Vulnerability:** Unvalidated Electron `shell` module operations. Malicious URI schemes (e.g., `file:`, `shell:`, `ms-settings:`) or path traversal could lead to Remote Code Execution (RCE) or sensitive data exposure.
**Learning:** Standard Electron `shell.openExternal` and `shell.openPath` do not validate input by default. Any untrusted input passed to these can be dangerous.
**Prevention:** Centralize shell operations in a security utility that validates URL protocols (allowing only `http:`/`https:`) and restricts file paths to allowed application directories using strict string comparison and `path.sep` to prevent partial path matches.

## 2026-07-06 - Enforce Host API path validation
**Vulnerability:** Path traversal in Host API routes (`/api/files/*`, `/api/sessions/delete`). Unvalidated user-provided paths could allow reading or deleting files outside of allowed application directories.
**Learning:** Even when core shell utilities are secured, API routes that perform direct filesystem operations (copy, rename, read) must also enforce the same path safety constraints at the boundary.
**Prevention:** Use `isSafePath` validation for all user-provided file paths in Host API routes before performing any filesystem operations, and return generic 403 error messages to avoid leaking internal path information.
