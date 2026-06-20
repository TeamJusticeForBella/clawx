# Bolt Performance Journal

## 2025-05-15 - High-frequency streaming isolation
**Learning:** In chat applications, subscribing to streaming message state in a parent component that also renders the historical message list causes unnecessary re-renders of the entire list for every new token. This is especially impactful in long conversations.
**Action:** Isolate high-frequency streaming state (e.g., `streamingMessage`, `streamingTools`) in dedicated sub-components like `StreamingArea` to prevent parent component re-renders on every token update.
