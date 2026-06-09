## 2026-06-09 - [Electron Shell Security Hardening]
**Vulnerability:** Unsafe use of Electron's `shell` module (openExternal, openPath, showItemInFolder) allowed for potential RCE via malicious protocols and unauthorized file access via path traversal.
**Learning:** Standard Electron `shell` methods do not perform validation on input URLs or paths. Attackers could exploit this if user-provided input (e.g., from a chat message or a malicious link) is passed to these functions.
**Prevention:** Always use safe wrappers that validate URL protocols (limiting to http/https) and restrict file path operations to a whitelist of authorized directories. Use exact path matching or prefix + separator matching to prevent partial path traversal.
