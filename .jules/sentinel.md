## 2026-06-11 - Implement shell security validation
**Vulnerability:** Unvalidated Electron `shell` module operations. Malicious URI schemes (e.g., `file:`, `shell:`, `ms-settings:`) or path traversal could lead to Remote Code Execution (RCE) or sensitive data exposure.
**Learning:** Standard Electron `shell.openExternal` and `shell.openPath` do not validate input by default. Any untrusted input passed to these can be dangerous.
**Prevention:** Centralize shell operations in a security utility that validates URL protocols (allowing only `http:`/`https:`) and restricts file paths to allowed application directories using strict string comparison and `path.sep` to prevent partial path matches.

## 2026-07-20 - Enforce upfront safe-path and array validation for Host API routes
**Vulnerability:** Path traversal in Host API endpoints (`/api/files/*`, `/api/sessions/delete`, and `/api/chat/send-with-media`) and main process service directory resolution (`preferredBaseDir`).
**Learning:** Even if helper methods check path validity downstream, malformed JSON input (e.g., non-array arguments where arrays are expected) or asynchronous filesystem mutations before validation can bypass check semantics.
**Prevention:** Always validate multi-path inputs with `Array.isArray()` upfront. Perform all path validation using `isSafePath` as the absolute first step in route/method handlers before executing any filesystem mutations or copying to ensure atomic security boundaries.
