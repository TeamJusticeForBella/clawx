## 2026-06-18 - Isolate high-frequency streaming state
**Learning:** High-frequency state updates from AI streaming (e.g., `streamingMessage`) caused the entire `Chat` component, including the full message list and toolbar, to re-render on every token. This created significant CPU overhead in long conversations.
**Action:** Always isolate streaming-related state subscriptions (`streamingMessage`, `streamingTools`) in dedicated leaf components like `StreamingArea` to prevent parent re-renders.
