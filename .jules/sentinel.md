## 2026-06-11 - Implement shell security validation
**Vulnerability:** Unvalidated Electron `shell` module operations. Malicious URI schemes (e.g., `file:`, `shell:`, `ms-settings:`) or path traversal could lead to Remote Code Execution (RCE) or sensitive data exposure.
**Learning:** Standard Electron `shell.openExternal` and `shell.openPath` do not validate input by default. Any untrusted input passed to these can be dangerous.
**Prevention:** Centralize shell operations in a security utility that validates URL protocols (allowing only `http:`/`https:`) and restricts file paths to allowed application directories using strict string comparison and `path.sep` to prevent partial path matches.

## 2026-07-22 - Path joining with absolute vs relative traversal segments
**Vulnerability:** Directory traversal bypass through relative segments on Host API endpoints.
**Learning:** When using Node's `path.join`, absolute paths (e.g., `/etc/passwd`) joined to a parent directory automatically lose their leading slash and remain within the safe directory prefix. However, relative traversal segments (e.g., `../../../../etc/passwd`) can escape the parent directory completely during join operations.
**Prevention:** Always run full validation using `isSafePath` on the final resolved path after all path joining is completed, rather than assuming absolute paths will be blocked.
