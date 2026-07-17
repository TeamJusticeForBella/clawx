## 2026-06-11 - Implement shell security validation
**Vulnerability:** Unvalidated Electron `shell` module operations. Malicious URI schemes (e.g., `file:`, `shell:`, `ms-settings:`) or path traversal could lead to Remote Code Execution (RCE) or sensitive data exposure.
**Learning:** Standard Electron `shell.openExternal` and `shell.openPath` do not validate input by default. Any untrusted input passed to these can be dangerous.
**Prevention:** Centralize shell operations in a security utility that validates URL protocols (allowing only `http:`/`https:`) and restricts file paths to allowed application directories using strict string comparison and `path.sep` to prevent partial path matches.

## 2026-07-17 - Path Traversal Protection on Host API Boundaries
**Vulnerability:** Arbitrary path traversal in local Host API handlers and service layers allowing access, modification, or copying of files outside of application boundaries.
**Learning:** Local host API route handlers often accept array parameters (`filePaths`, `paths`, etc.) and process file paths without sanitization or validation, assuming they originate only from safe app contexts.
**Prevention:** Enforce input type validation (e.g., `Array.isArray`) and validate every user-supplied or resolved file path against `isSafePath` upfront at the API entry points to achieve atomic rejection of unsafe operations.
