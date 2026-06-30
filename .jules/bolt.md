## 2025-05-15 - High-frequency streaming state in main Chat component
**Learning:** The `Chat` component was subscribing to `streamingMessage` and `streamingTools` from the store, causing the entire message list and input area to re-render on every token delta.
**Action:** Encapsulate high-frequency streaming UI and its associated state (like `streamingTimestamp`) into a dedicated `StreamingArea` component to isolate re-renders.

## 2026-06-30 - ReactMarkdown re-parsing and sub-component re-renders during streaming
**Learning:** Defining `remarkPlugins` and `components` inline in `ReactMarkdown` causes the entire Markdown tree to re-parse and re-render on every token update. Additionally, lack of memoization on message sub-components causes redundant DOM reconciliation for static parts of the message.
**Action:** Hoist Markdown configuration to stable module-level constants and wrap high-frequency sub-components in `React.memo()` to isolate updates.
