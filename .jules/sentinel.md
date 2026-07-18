## 2026-06-11 - Implement shell security validation
**Vulnerability:** Unvalidated Electron `shell` module operations. Malicious URI schemes (e.g., `file:`, `shell:`, `ms-settings:`) or path traversal could lead to Remote Code Execution (RCE) or sensitive data exposure.
**Learning:** Standard Electron `shell.openExternal` and `shell.openPath` do not validate input by default. Any untrusted input passed to these can be dangerous.
**Prevention:** Centralize shell operations in a security utility that validates URL protocols (allowing only `http:`/`https:`) and restricts file paths to allowed application directories using strict string comparison and `path.sep` to prevent partial path matches.

## 2026-07-18 - Enforce safe path validation across Host API routes and services
**Vulnerability:** Lack of user-supplied path validation in file, session, gateway, and clawhub service layers, leading to potential path traversal and arbitrary local file disclosure/reading.
**Learning:** Host API endpoints and background services handling files, session logs, and media attachments must not trust parameters starting with drive letters, slash prefixes, or relative path traversal sequences (e.g. `../../`). Any arbitrary access allows Local File Inclusion or unauthorized modification.
**Prevention:** Enforce mandatory, upfront input validation using centralized, safe path utilities (`isSafePath` and `safeOpenPath`) across all files, sessions, gateway chat media, and skill resolution endpoints. Ensure that multiple path parameters are verified to be actual arrays (`Array.isArray`) and verified before any filesystem access occurs to guarantee atomicity and secure failing.
