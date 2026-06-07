## 2026-06-07 - Electron Shell IPC Hardening
**Vulnerability:** Unrestricted use of Electron `shell` API via IPC handlers. If an attacker achieved XSS, they could use `shell:openExternal` to open local files (e.g., `file:///etc/passwd`) or `shell:openPath` to execute arbitrary code.
**Learning:** Even with `contextBridge`, IPC handlers that wrap powerful system APIs like Electron's `shell` can be dangerous if they don't validate their inputs. "Trusting" the renderer process is not enough; defense-in-depth requires validation in the main process.
**Prevention:** Always implement protocol allowlists (e.g., only `http:` and `https:`) for `openExternal` and path allowlists (using `path.resolve` and `path.normalize`) for `openPath` and `showItemInFolder`.
