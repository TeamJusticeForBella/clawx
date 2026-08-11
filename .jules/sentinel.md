## 2026-06-11 - Implement shell security validation
**Vulnerability:** Unvalidated Electron `shell` module operations. Malicious URI schemes (e.g., `file:`, `shell:`, `ms-settings:`) or path traversal could lead to Remote Code Execution (RCE) or sensitive data exposure.
**Learning:** Standard Electron `shell.openExternal` and `shell.openPath` do not validate input by default. Any untrusted input passed to these can be dangerous.
**Prevention:** Centralize shell operations in a security utility that validates URL protocols (allowing only `http:`/`https:`) and restricts file paths to allowed application directories using strict string comparison and `path.sep` to prevent partial path matches.

## 2026-06-17 - Enforce shell security wrappers
**Vulnerability:** Bypass of shell security validation by using direct Electron `shell` module.
**Learning:** Centralized security utilities are insufficient if not consistently enforced; new code often defaults to standard APIs, bypassing existing protections.
**Prevention:** Perform regular audits for direct module imports (like `electron.shell`) and consider lint rules to mandate the use of safe wrappers.
