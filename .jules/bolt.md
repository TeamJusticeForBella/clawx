## 2025-05-15 - High-frequency streaming state in main Chat component
**Learning:** The `Chat` component was subscribing to `streamingMessage` and `streamingTools` from the store, causing the entire message list and input area to re-render on every token delta.
**Action:** Encapsulate high-frequency streaming UI and its associated state (like `streamingTimestamp`) into a dedicated `StreamingArea` component to isolate re-renders.

## 2026-07-18 - Heavy filtering and formatting on Token Usage History render
**Learning:** Instantiating `Intl.DateTimeFormat` or `Intl.NumberFormat` in render functions or tight loops (e.g., when grouping/formatting thousands of historical token records) creates significant CPU overhead and garbage collection pauses. Similarly, filtering and grouping heavy history arrays on every render degrades UI responsiveness.
**Action:** Instantiate formatters as module-level persistent objects. Memoize heavy data calculations (filtering, grouping, pagination) with `useMemo`, and wrap presentation sub-components in `React.memo` to prevent redundant computations and re-renders.
