## 2026-06-11 - Implement shell security validation
**Vulnerability:** Unvalidated Electron `shell` module operations. Malicious URI schemes (e.g., `file:`, `shell:`, `ms-settings:`) or path traversal could lead to Remote Code Execution (RCE) or sensitive data exposure.
**Learning:** Standard Electron `shell.openExternal` and `shell.openPath` do not validate input by default. Any untrusted input passed to these can be dangerous.
**Prevention:** Centralize shell operations in a security utility that validates URL protocols (allowing only `http:`/`https:`) and restricts file paths to allowed application directories using strict string comparison and `path.sep` to prevent partial path matches.

## 2026-06-20 - Enforce centralized shell security wrappers
**Vulnerability:** Direct usage of Electron's `shell` module bypassing security validation.
**Learning:** Centralized security utilities are ineffective if not consistently enforced. Developers may inadvertently use direct Electron APIs (especially in menu templates or OAuth managers) instead of project-specific secure wrappers, re-introducing RCE or path traversal risks.
**Prevention:** Eliminate direct `shell` imports from all modules except the security utility itself. Mandatory use of `safeOpenExternal`, `safeOpenPath`, and `safeShowItemInFolder` ensures all external resource access undergoes protocol and path validation.
