## 2026-06-11 - Implement shell security validation
**Vulnerability:** Unvalidated Electron `shell` module operations. Malicious URI schemes (e.g., `file:`, `shell:`, `ms-settings:`) or path traversal could lead to Remote Code Execution (RCE) or sensitive data exposure.
**Learning:** Standard Electron `shell.openExternal` and `shell.openPath` do not validate input by default. Any untrusted input passed to these can be dangerous.
**Prevention:** Centralize shell operations in a security utility that validates URL protocols (allowing only `http:`/`https:`) and restricts file paths to allowed application directories using strict string comparison and `path.sep` to prevent partial path matches.

## 2026-07-01 - Host API Token-Based Authentication
**Vulnerability:** The Host API server (port 3210) was unauthenticated, allowing any local process to interact with sensitive application features (settings, files, skills) if it could reach the port.
**Learning:** Local loopback services in Electron apps should be protected with a unique, randomly generated session token to prevent unauthorized local access.
**Prevention:** Generate a secure random token in the main process, pass it to the API server context, and enforce it via middleware. The renderer can safely retrieve this token via IPC and use it for direct HTTP requests or SSE.
