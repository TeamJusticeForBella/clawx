## 2026-06-11 - Implement shell security validation
**Vulnerability:** Unvalidated Electron `shell` module operations. Malicious URI schemes (e.g., `file:`, `shell:`, `ms-settings:`) or path traversal could lead to Remote Code Execution (RCE) or sensitive data exposure.
**Learning:** Standard Electron `shell.openExternal` and `shell.openPath` do not validate input by default. Any untrusted input passed to these can be dangerous.
**Prevention:** Centralize shell operations in a security utility that validates URL protocols (allowing only `http:`/`https:`) and restricts file paths to allowed application directories using strict string comparison and `path.sep` to prevent partial path matches.

## 2026-06-15 - Enforce consistent use of shell-security utilities
**Vulnerability:** Scattered use of direct `shell.openPath` and `shell.openExternal` bypassing centralized security wrappers. Lack of path validation in file system IPC handlers (`media:saveImage`, `session:delete`) allowing potential unauthorized file access or path traversal.
**Learning:** Security utilities like `shell-security.ts` are only effective if enforced globally. New modules (like OAuth managers) or complex IPC handlers often revert to direct Electron/Node.js APIs, creating "security gaps" in an otherwise protected app.
**Prevention:** Use `isSafePath` before any `fs` operation using derived paths, and strictly use `safeOpenExternal`/`safeOpenPath` for all shell interactions. Add linting or mandatory checks for direct `shell` module usage.
