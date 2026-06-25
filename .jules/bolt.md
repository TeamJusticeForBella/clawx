## 2025-05-15 - High-frequency streaming state in main Chat component
**Learning:** The `Chat` component was subscribing to `streamingMessage` and `streamingTools` from the store, causing the entire message list and input area to re-render on every token delta.
**Action:** Encapsulate high-frequency streaming UI and its associated state (like `streamingTimestamp`) into a dedicated `StreamingArea` component to isolate re-renders.

## 2025-06-25 - ReactMarkdown and sub-component re-rendering overhead
**Learning:** `ReactMarkdown` re-renders its entire tree if `remarkPlugins` or `components` props are defined inline (new object references on every render). Also, complex chat messages with multiple sub-components (tools, images, thinking) suffer from redundant re-renders during high-frequency token streaming.
**Action:** Hoist `REMARK_PLUGINS` and `MARKDOWN_COMPONENTS` to stable constants outside components. Use `React.memo` for all leaf sub-components in the chat message list to skip reconciliation when their specific props haven't changed.
