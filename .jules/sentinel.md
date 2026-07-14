## 2026-06-11 - Implement shell security validation
**Vulnerability:** Unvalidated Electron `shell` module operations. Malicious URI schemes (e.g., `file:`, `shell:`, `ms-settings:`) or path traversal could lead to Remote Code Execution (RCE) or sensitive data exposure.
**Learning:** Standard Electron `shell.openExternal` and `shell.openPath` do not validate input by default. Any untrusted input passed to these can be dangerous.
**Prevention:** Centralize shell operations in a security utility that validates URL protocols (allowing only `http:`/`https:`) and restricts file paths to allowed application directories using strict string comparison and `path.sep` to prevent partial path matches.

## 2026-07-14 - Secure Host API with Token Auth and Path Validation
**Vulnerability:** Unauthenticated local Host API and missing path traversal checks in file-related routes.
**Learning:** Local APIs in Electron apps are often overlooked but can be exploited if other vulnerabilities (like XSS) allow making requests to them. Path validation is essential whenever user-provided paths are used in filesystem operations.
**Prevention:** Implement mandatory token-based authentication for all Host API routes. Share the token securely via IPC. Always validate paths against allowed directories using a centralized security utility.
