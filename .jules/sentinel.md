## 2026-06-11 - Implement shell security validation
**Vulnerability:** Unvalidated Electron `shell` module operations. Malicious URI schemes (e.g., `file:`, `shell:`, `ms-settings:`) or path traversal could lead to Remote Code Execution (RCE) or sensitive data exposure.
**Learning:** Standard Electron `shell.openExternal` and `shell.openPath` do not validate input by default. Any untrusted input passed to these can be dangerous.
**Prevention:** Centralize shell operations in a security utility that validates URL protocols (allowing only `http:`/`https:`) and restricts file paths to allowed application directories using strict string comparison and `path.sep` to prevent partial path matches.

## 2026-06-12 - Enforce path validation in Host API routes
**Vulnerability:** Path traversal in Host API routes (`/api/files/stage-paths`, `/api/files/thumbnails`, `/api/sessions/delete`). Even with a security utility available, if API routes don't use it, they remain vulnerable to accessing files outside allowed directories.
**Learning:** Security utilities are only effective if they are consistently applied to all entry points that handle user-provided paths. The Host API is a significant entry point for the renderer.
**Prevention:** Enforce `isSafePath` validation at the start of all route handlers that accept file paths. Use `Array.isArray` for multi-path inputs to prevent type-confusion attacks.
