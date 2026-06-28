## 2025-05-15 - High-frequency streaming state in main Chat component
**Learning:** The `Chat` component was subscribing to `streamingMessage` and `streamingTools` from the store, causing the entire message list and input area to re-render on every token delta.
**Action:** Encapsulate high-frequency streaming UI and its associated state (like `streamingTimestamp`) into a dedicated `StreamingArea` component to isolate re-renders.

## 2026-06-28 - Component hoisting and memoization in Chat UI
**Learning:** High-frequency streaming updates in the Chat UI trigger expensive re-renders of the entire Markdown tree and sub-components. Hoisting  and  to stable constants prevents  from rebuilding its internal component map on every token delta.
**Action:** Always hoist stable configuration objects (like Markdown components or plugin arrays) to the module level and memoize leaf sub-components in high-frequency update paths.

## 2025-06-28 - Component hoisting and memoization in Chat UI
**Learning:** High-frequency streaming updates in the Chat UI trigger expensive re-renders of the entire Markdown tree and sub-components. Hoisting `remarkPlugins` and `components` to stable constants prevents `ReactMarkdown` from rebuilding its internal component map on every token delta.
**Action:** Always hoist stable configuration objects (like Markdown components or plugin arrays) to the module level and memoize leaf sub-components in high-frequency update paths.
