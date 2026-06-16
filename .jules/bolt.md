## 2026-06-16 - Isolate high-frequency streaming state
**Learning:** In the Chat component, subscribing to high-frequency state (like `streamingMessage` from `useChatStore`) causes the entire component and its children (e.g., the historical message list) to re-render on every update. This becomes increasingly expensive as the message history grows (O(N) reconciliation).
**Action:** Always isolate high-frequency state subscriptions into dedicated leaf or sub-components (like `StreamingArea`) to minimize the scope of re-renders and keep the parent component stable.
