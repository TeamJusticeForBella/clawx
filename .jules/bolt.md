## 2025-05-15 - High-frequency streaming state in main Chat component
**Learning:** The `Chat` component was subscribing to `streamingMessage` and `streamingTools` from the store, causing the entire message list and input area to re-render on every token delta.
**Action:** Encapsulate high-frequency streaming UI and its associated state (like `streamingTimestamp`) into a dedicated `StreamingArea` component to isolate re-renders.

## 2026-06-29 - Markdown configuration hoisting and sub-component memoization
**Learning:** Recreating `remarkPlugins` and `components` objects for `ReactMarkdown` on every render causes significant overhead as the markdown tree is re-processed even without content changes. Additionally, frequent updates during AI streaming trigger cascades of re-renders across all message elements.
**Action:** Hoist `ReactMarkdown` configuration to module-level constants and wrap all message sub-components (bubbles, tool cards, etc.) in `memo()` to isolate re-renders and improve UI responsiveness during high-frequency streaming.
