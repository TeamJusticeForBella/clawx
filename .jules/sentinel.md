## 2026-06-11 - Implement shell security validation
**Vulnerability:** Unvalidated Electron `shell` module operations. Malicious URI schemes (e.g., `file:`, `shell:`, `ms-settings:`) or path traversal could lead to Remote Code Execution (RCE) or sensitive data exposure.
**Learning:** Standard Electron `shell.openExternal` and `shell.openPath` do not validate input by default. Any untrusted input passed to these can be dangerous.
**Prevention:** Centralize shell operations in a security utility that validates URL protocols (allowing only `http:`/`https:`) and restricts file paths to allowed application directories using strict string comparison and `path.sep` to prevent partial path matches.

## 2026-06-24 - Enforce authentication for internal Host API
**Vulnerability:** Unauthenticated local HTTP server (Host API) exposed on loopback. Any website visited by the user could potentially make requests to `http://127.0.0.1:3210` and access sensitive application data or perform actions.
**Learning:** Local loopback servers are not automatically safe from browser-based attacks due to the lack of strong origin isolation when `Access-Control-Allow-Origin: *` is used without accompanying authentication.
**Prevention:** Mandate a secret authentication token for all local API requests. In Electron, have the main process inject this token into its internal proxy handlers to keep the security transparent to the UI while protecting the network boundary.
