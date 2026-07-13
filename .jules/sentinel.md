## 2026-06-11 - Implement shell security validation
**Vulnerability:** Unvalidated Electron `shell` module operations. Malicious URI schemes (e.g., `file:`, `shell:`, `ms-settings:`) or path traversal could lead to Remote Code Execution (RCE) or sensitive data exposure.
**Learning:** Standard Electron `shell.openExternal` and `shell.openPath` do not validate input by default. Any untrusted input passed to these can be dangerous.
**Prevention:** Centralize shell operations in a security utility that validates URL protocols (allowing only `http:`/`https:`) and restricts file paths to allowed application directories using strict string comparison and `path.sep` to prevent partial path matches.

## 2026-07-13 - Path validation in Host API routes
**Vulnerability:** Path traversal in Host API endpoints accepting user-supplied filesystem paths (`/api/files/stage-paths`, `/api/files/thumbnails`, `/api/files/save-image`).
**Learning:** Even if the underlying filesystem calls are relatively safe, allowing the client to specify arbitrary paths can leak file metadata (size, existence) or result in unauthorized file operations if validation is missing.
**Prevention:** Always validate user-supplied paths using `isSafePath` before any filesystem operations. For routes handling multiple paths, perform validation upfront for all paths before starting any processing to ensure atomicity and fail early.
