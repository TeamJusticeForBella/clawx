## 2026-06-11 - Implement shell security validation
**Vulnerability:** Unvalidated Electron `shell` module operations. Malicious URI schemes (e.g., `file:`, `shell:`, `ms-settings:`) or path traversal could lead to Remote Code Execution (RCE) or sensitive data exposure.
**Learning:** Standard Electron `shell.openExternal` and `shell.openPath` do not validate input by default. Any untrusted input passed to these can be dangerous.
**Prevention:** Centralize shell operations in a security utility that validates URL protocols (allowing only `http:`/`https:`) and restricts file paths to allowed application directories using strict string comparison and `path.sep` to prevent partial path matches.

## 2026-07-03 - Path traversal in Host API routes
**Vulnerability:** Multiple Host API endpoints (/api/files/stage-paths, /api/files/thumbnails, /api/files/save-image, /api/clawhub/open-readme, /api/clawhub/open-path, /api/sessions/delete) accepted arbitrary file paths from the request body and used them in file system operations (read, copy, rename) or shell operations without validation.
**Learning:** While IPC handlers often have some validation, the internal Host API routes were missing consistent security checks, assuming requests were safe because they originated from the renderer. However, the Host API is a network-accessible surface (albeit local) and should follow the "Trust nothing, verify everything" principle.
**Prevention:** Enforce isSafePath validation on all user-provided paths in Host API routes. Ensure error messages are generic to avoid leaking internal path details and include security comments to highlight why validation is necessary.
