## 2025-05-15 - High-frequency streaming state in main Chat component
**Learning:** The `Chat` component was subscribing to `streamingMessage` and `streamingTools` from the store, causing the entire message list and input area to re-render on every token delta.
**Action:** Encapsulate high-frequency streaming UI and its associated state (like `streamingTimestamp`) into a dedicated `StreamingArea` component to isolate re-renders.

## 2026-06-22 - Session bucketization in Sidebar
**Learning:** The `Sidebar` component was performing $O(N \log N)$ sorting and $O(N)$ bucketization of sessions on every render, even when the sidebar was collapsed.
**Action:** Use `useMemo` for session bucketization and add an early return to skip this logic entirely when the sidebar is collapsed.
