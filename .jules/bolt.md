## 2025-05-15 - High-frequency streaming state in main Chat component
**Learning:** The `Chat` component was subscribing to `streamingMessage` and `streamingTools` from the store, causing the entire message list and input area to re-render on every token delta.
**Action:** Encapsulate high-frequency streaming UI and its associated state (like `streamingTimestamp`) into a dedicated `StreamingArea` component to isolate re-renders.

## 2026-07-01 - ReactMarkdown re-renders during streaming
**Learning:** Passing inline objects or arrays to `remarkPlugins` or `components` props of `ReactMarkdown` causes the entire markdown tree to re-reconcile on every parent render. During AI streaming, this happens multiple times per second, leading to high CPU usage.
**Action:** Hoist `remarkPlugins` and `components` to module-level constants or `useMemo` (if dynamic) to maintain stable references.
