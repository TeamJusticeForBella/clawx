## 2025-05-15 - High-frequency streaming state in main Chat component
**Learning:** The `Chat` component was subscribing to `streamingMessage` and `streamingTools` from the store, causing the entire message list and input area to re-render on every token delta.
**Action:** Encapsulate high-frequency streaming UI and its associated state (like `streamingTimestamp`) into a dedicated `StreamingArea` component to isolate re-renders.

## 2025-06-26 - ReactMarkdown re-initialization during streaming
**Learning:** Passing inline objects or arrays to `remarkPlugins` or `components` in `ReactMarkdown` causes the entire Markdown processor to re-initialize and the component tree to re-render on every token update during streaming.
**Action:** Hoist `remarkPlugins` and `components` to stable module-level constants to ensure reference stability across renders.
