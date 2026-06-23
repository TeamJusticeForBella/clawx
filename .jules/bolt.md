## 2025-05-15 - High-frequency streaming state in main Chat component
**Learning:** The `Chat` component was subscribing to `streamingMessage` and `streamingTools` from the store, causing the entire message list and input area to re-render on every token delta.
**Action:** Encapsulate high-frequency streaming UI and its associated state (like `streamingTimestamp`) into a dedicated `StreamingArea` component to isolate re-renders.

## 2026-06-23 - Redundant ReactMarkdown re-rendering during streaming
**Learning:** `ReactMarkdown` is expensive to parse. Defining its `components` object inside the render function or passing fresh objects/arrays as props to it causes full re-renders on every token delta or tool status update, even if the text hasn't changed.
**Action:** Move markdown component definitions outside the render cycle and use `React.memo` + `useMemo` to stabilize props and skip rendering for unchanged message parts.
