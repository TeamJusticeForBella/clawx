## 2025-05-15 - High-frequency streaming state in main Chat component
**Learning:** The `Chat` component was subscribing to `streamingMessage` and `streamingTools` from the store, causing the entire message list and input area to re-render on every token delta.
**Action:** Encapsulate high-frequency streaming UI and its associated state (like `streamingTimestamp`) into a dedicated `StreamingArea` component to isolate re-renders.

## 2026-07-23 - Inline references in ReactMarkdown during AI streaming
**Learning:** Defining `remarkPlugins` arrays or custom `components` objects inline on `ReactMarkdown` components causes reference changes on every render. During high-frequency AI message streaming, this forces ReactMarkdown to re-instantiate plugins and re-reconcile custom renderers, causing significant CPU overhead and potential UI lag.
**Action:** Always extract `remarkPlugins` and custom component definitions into stable module-level constants or use `useMemo` if they depend on local state.
