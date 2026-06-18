## 2026-06-11 - Implement shell security validation
**Vulnerability:** Unvalidated Electron `shell` module operations. Malicious URI schemes (e.g., `file:`, `shell:`, `ms-settings:`) or path traversal could lead to Remote Code Execution (RCE) or sensitive data exposure.
**Learning:** Standard Electron `shell.openExternal` and `shell.openPath` do not validate input by default. Any untrusted input passed to these can be dangerous.
**Prevention:** Centralize shell operations in a security utility that validates URL protocols (allowing only `http:`/`https:`) and restricts file paths to allowed application directories using strict string comparison and `path.sep` to prevent partial path matches.

## 2026-06-18 - Inconsistent enforcement of shell security
**Vulnerability:** Direct usage of `shell.openExternal` and `shell.openPath` bypassed existing security validation in multiple modules (menu, OAuth, skills), re-introducing risks of protocol hijacking and path traversal.
**Learning:** Centralized security utilities are ineffective if not universally adopted. New features or legacy code often revert to standard APIs out of habit or lack of awareness.
**Prevention:** Audit the codebase for direct imports of sensitive Electron/Node.js modules (`shell`, `fs`, `child_process`). Enforce the use of security wrappers through mandatory code reviews or automated linting rules that restrict imports of the raw `shell` module to the security utility itself.
