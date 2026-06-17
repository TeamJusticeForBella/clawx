## 2026-06-17 - Isolate AI streaming state
**Learning:** High-frequency state updates like AI message streaming trigger re-renders of the entire parent component if not properly isolated. Even with memoized children, React still performs reconciliation on the entire tree.
**Action:** Always isolate high-frequency streaming state (`streamingMessage`, `streamingTools`) into a dedicated sub-component (e.g., `StreamingArea`) to restrict re-renders to only that portion of the UI.
