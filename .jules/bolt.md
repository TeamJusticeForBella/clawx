## 2025-05-15 - High-frequency streaming state in main Chat component
**Learning:** The `Chat` component was subscribing to `streamingMessage` and `streamingTools` from the store, causing the entire message list and input area to re-render on every token delta.
**Action:** Encapsulate high-frequency streaming UI and its associated state (like `streamingTimestamp`) into a dedicated `StreamingArea` component to isolate re-renders.

## 2026-06-24 - Optimize message rendering and isolate re-renders
**Learning:** Hoisting `remarkPlugins` and `components` to stable constants in components using `ReactMarkdown` (like `ChatMessage.tsx`) prevents the entire Markdown tree from re-rendering on every token delta during AI streaming. Combining this with `React.memo` on sub-components further isolates re-renders.
**Action:** Always check for referential stability of props passed to complex components like `ReactMarkdown`, and use `memo` for granular UI pieces in high-frequency update paths.
