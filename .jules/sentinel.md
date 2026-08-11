## 2026-06-11 - Implement shell security validation
**Vulnerability:** Unvalidated Electron `shell` module operations. Malicious URI schemes (e.g., `file:`, `shell:`, `ms-settings:`) or path traversal could lead to Remote Code Execution (RCE) or sensitive data exposure.
**Learning:** Standard Electron `shell.openExternal` and `shell.openPath` do not validate input by default. Any untrusted input passed to these can be dangerous.
**Prevention:** Centralize shell operations in a security utility that validates URL protocols (allowing only `http:`/`https:`) and restricts file paths to allowed application directories using strict string comparison and `path.sep` to prevent partial path matches.

## 2026-06-19 - Enforce centralized security validation
**Vulnerability:** Centralized security utilities (like `shell-security.ts`) are bypassed by direct use of Electron or Node.js APIs in new features, and sensitive IPC handlers lack path validation for renderer-provided inputs.
**Learning:** Security utilities are only effective if consistently enforced across the entire codebase. Features often bypass protections by importing raw Electron/Node APIs or by assuming renderer-provided paths are safe.
**Prevention:** Regularly audit the codebase for direct imports of restricted modules (e.g., `shell`, `fs`) and ensure all IPC handlers that perform file system operations validate input paths against allowed directories using centralized utilities.
