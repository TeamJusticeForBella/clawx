## 2026-06-11 - Implement shell security validation
**Vulnerability:** Unvalidated Electron `shell` module operations. Malicious URI schemes (e.g., `file:`, `shell:`, `ms-settings:`) or path traversal could lead to Remote Code Execution (RCE) or sensitive data exposure.
**Learning:** Standard Electron `shell.openExternal` and `shell.openPath` do not validate input by default. Any untrusted input passed to these can be dangerous.
**Prevention:** Centralize shell operations in a security utility that validates URL protocols (allowing only `http:`/`https:`) and restricts file paths to allowed application directories using strict string comparison and `path.sep` to prevent partial path matches.

## 2026-07-19 - Enforce Shell Security Across Main Process Services
**Vulnerability:** Unvalidated direct usage of Electron's `shell` module for opening external URLs and opening folder paths in native menu, OAuth callbacks, and Skill manager directory resolution. This could bypass safe-protocol checks and cause Remote Code Execution (RCE) or arbitrary directory traversal via manipulated URLs or preferred directory paths.
**Learning:** Even if a robust utility like `shell-security.ts` exists, main process services might continue directly importing and calling standard Electron `shell` APIs, leaving security loops open. Dynamic strings (such as OAuth URLs and preferred base directories) are particularly dangerous when passed raw to shell execution.
**Prevention:** Completely restrict direct import of `shell` from 'electron' in main process helper files, routing all shell interactions through the validated `safeOpenExternal` and `safeOpenPath` wrappers instead. In directory resolution, always validate custom folders with `isSafePath` before performing filesystem exists/read actions.
