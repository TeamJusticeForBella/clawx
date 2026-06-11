## 2026-06-11 - Streaming State Isolation
**Learning:** High-frequency streaming state (streamingMessage, streamingTools) in the Chat store causes the entire message list to re-render on every token update if subscribed at the page level.
**Action:** Always isolate streaming UI into a dedicated `StreamingArea` component that subscribes to these states independently, protecting the parent message list from redundant reconciliation.
## 2026-06-11 - Sidebar Computation Memoization
**Learning:** Sidebar session sorting and bucketing is an O(n log n) and O(n) operation that runs on every render (e.g. when gateway status pulses). This scales poorly as session count grows.
**Action:** Memoize computational sidebar tasks with `useMemo` to maintain performance in long-lived installations with many sessions.
