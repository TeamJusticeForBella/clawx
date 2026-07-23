## 2026-06-11 - Implement shell security validation
**Vulnerability:** Unvalidated Electron `shell` module operations. Malicious URI schemes (e.g., `file:`, `shell:`, `ms-settings:`) or path traversal could lead to Remote Code Execution (RCE) or sensitive data exposure.
**Learning:** Standard Electron `shell.openExternal` and `shell.openPath` do not validate input by default. Any untrusted input passed to these can be dangerous.
**Prevention:** Centralize shell operations in a security utility that validates URL protocols (allowing only `http:`/`https:`) and restricts file paths to allowed application directories using strict string comparison and `path.sep` to prevent partial path matches.

## 2026-07-23 - Prevent Path Traversal in Host API Routes and Skill Resolution
**Vulnerability:** Directory traversal in Host API endpoints (`/api/files/stage-paths`, `/api/files/thumbnails`, `/api/files/save-image`, `/api/sessions/delete`, and `/api/chat/send-with-media`) and ClawHub skill resolution due to missing input validation.
**Learning:** Untrusted input from client requests containing files or folder paths must be validated upfront against allowed application directories before any filesystem operations occur.
**Prevention:** Always validate all user-supplied files and preferred directory inputs against `isSafePath` upfront to guarantee that path operations stay strictly bounded within permitted application directory configurations.
