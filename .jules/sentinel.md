## 2026-06-11 - Implement shell security validation
**Vulnerability:** Unvalidated Electron `shell` module operations. Malicious URI schemes (e.g., `file:`, `shell:`, `ms-settings:`) or path traversal could lead to Remote Code Execution (RCE) or sensitive data exposure.
**Learning:** Standard Electron `shell.openExternal` and `shell.openPath` do not validate input by default. Any untrusted input passed to these can be dangerous.
**Prevention:** Centralize shell operations in a security utility that validates URL protocols (allowing only `http:`/`https:`) and restricts file paths to allowed application directories using strict string comparison and `path.sep` to prevent partial path matches.

## 2026-07-21 - Enforce safe-path validation across Host API routes
**Vulnerability:** Unvalidated path parameters in `/api/files/stage-paths`, `/api/files/thumbnails`, `/api/files/save-image`, and `/api/sessions/delete` endpoints allowed potential path traversal or unauthorized file operations on the host machine.
**Learning:** API routes that interact directly with the filesystem must never trust client-supplied paths. Even in desktop/Electron environments, security boundaries should prevent processing files outside of authorized application directories.
**Prevention:** Always validate all file path inputs upfront using `isSafePath`. For multi-path endpoints, ensure that parameters are actual arrays via `Array.isArray()` and check all elements before performing any filesystem operations (atomicity).
