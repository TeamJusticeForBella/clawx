## 2026-06-11 - Implement shell security validation
**Vulnerability:** Unvalidated Electron `shell` module operations. Malicious URI schemes (e.g., `file:`, `shell:`, `ms-settings:`) or path traversal could lead to Remote Code Execution (RCE) or sensitive data exposure.
**Learning:** Standard Electron `shell.openExternal` and `shell.openPath` do not validate input by default. Any untrusted input passed to these can be dangerous.
**Prevention:** Centralize shell operations in a security utility that validates URL protocols (allowing only `http:`/`https:`) and restricts file paths to allowed application directories using strict string comparison and `path.sep` to prevent partial path matches.

## 2026-06-30 - Enforcement of path validation in Host API
**Vulnerability:** Path traversal in Host API endpoints (`/api/files/stage-paths`, `/api/sessions/delete`, etc.).
**Learning:** Even with security utilities like `isSafePath` available, new or existing API routes may fail to use them, especially when path resolution logic is complex or scattered across multiple files.
**Prevention:** Audit all Host API endpoints that accept file paths or perform file system operations. Mandatory use of `isSafePath` before any `fs` or `shell` calls.
