## 2026-06-10 - Secure Shell Wrapper Implementation
**Vulnerability:** Unrestricted use of Electron's `shell` module can lead to RCE (via `openExternal` with `file:` or `javascript:` protocols) and unauthorized file access (via `showItemInFolder` or `openPath` on arbitrary paths).
**Learning:** Even if the renderer is sandboxed, IPC handlers that proxy these calls without validation create a significant attack surface. In this codebase, multiple IPC handlers allowed the renderer to request opening arbitrary URLs and paths.
**Prevention:** Implement a centralized `shell-security.ts` utility that whitelists protocols (http/https) and directories (app data, logs, config). Use strict path normalization and prefix matching (including `path.sep`) to prevent partial path match bypasses.
