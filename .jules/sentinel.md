## 2026-06-11 - Implement shell security validation
**Vulnerability:** Unvalidated Electron `shell` module operations. Malicious URI schemes (e.g., `file:`, `shell:`, `ms-settings:`) or path traversal could lead to Remote Code Execution (RCE) or sensitive data exposure.
**Learning:** Standard Electron `shell.openExternal` and `shell.openPath` do not validate input by default. Any untrusted input passed to these can be dangerous.
**Prevention:** Centralize shell operations in a security utility that validates URL protocols (allowing only `http:`/`https:`) and restricts file paths to allowed application directories using strict string comparison and `path.sep` to prevent partial path matches.

## 2026-06-16 - Enforce path validation in IPC handlers
**Vulnerability:** Path traversal in IPC handlers (`media:saveImage`, `media:getThumbnails`, `session:delete`) and skill management. User-controlled paths or session keys could be used to access or modify files outside allowed directories.
**Learning:** Centralized security utilities (like `shell-security.ts`) are insufficient if not consistently enforced across all modules. New features or legacy handlers frequently bypass protections by using direct Electron `shell` or Node.js `fs` APIs.
**Prevention:** Always validate user-provided file paths using `isSafePath` before any file system operation. Enforce the use of `safeOpenExternal` and `safeOpenPath` wrappers instead of direct `shell` module calls across the entire main process.
