## 2026-06-14 - Isolate high-frequency streaming state

**Learning:** Subscribing to high-frequency state (like AI streaming tokens) at the top level of a large component tree (like the Chat page) causes significant performance degradation due to constant re-rendering and reconciliation of the entire tree, including long message lists.

**Action:** Always isolate high-frequency streaming state in dedicated, small sub-components (e.g., `StreamingArea`) to localize re-renders and keep the rest of the UI stable during AI responses.
