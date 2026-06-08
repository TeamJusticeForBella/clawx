## 2026-06-08 - Secure Shell Operation Wrapper Pattern
**Vulnerability:** Unsanitized user input or system paths passed to Electron's `shell` module (openExternal, openPath, showItemInFolder) can lead to remote code execution (RCE) via malicious protocols (file://, javascript:) or unauthorized file access via path traversal.
**Learning:** Even if the input seems internal, a desktop app's state can be influenced by remote data (AI responses, downloaded skills). Centralizing shell operations in a security utility ensures consistent validation.
**Prevention:** Always use `safeOpenExternal`, `safeOpenPath`, and `safeShowItemInFolder` from `electron/utils/shell-security.ts` instead of the raw `shell` module.
