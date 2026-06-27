## 2025-05-15 - High-frequency streaming state in main Chat component
**Learning:** The `Chat` component was subscribing to `streamingMessage` and `streamingTools` from the store, causing the entire message list and input area to re-render on every token delta.
**Action:** Encapsulate high-frequency streaming UI and its associated state (like `streamingTimestamp`) into a dedicated `StreamingArea` component to isolate re-renders.
## 2026-06-27 - Hoisting Markdown constants and memoizing sub-components
**Learning:** Hoisting `remarkPlugins` and `components` to stable constants in components using `ReactMarkdown` (like `ChatMessage.tsx`) is a high-impact optimization that prevents full Markdown tree re-renders during high-frequency updates like AI streaming. Memoizing small, frequently re-rendered sub-components in `ChatInput`, `ChatMessage`, and `StreamingArea` further reduces the commit phase workload.
**Action:** Always hoist `ReactMarkdown` configuration to constants and use `React.memo` for leaf components in high-frequency update paths.
