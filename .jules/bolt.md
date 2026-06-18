## 2026-06-10 - Isolate Streaming State in Dedicated Sub-component
**Learning:** In the Chat component, subscribing to high-frequency state like `streamingMessage` and `streamingTools` at the top level causes the entire component (including the message history list) to re-render on every token update. This is a significant performance bottleneck during AI streaming.
**Action:** Always isolate high-frequency streaming state into a dedicated sub-component (e.g., `StreamingArea`) to minimize the re-render scope and keep the main UI responsive.
