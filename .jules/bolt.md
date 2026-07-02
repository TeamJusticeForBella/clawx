## 2025-05-15 - High-frequency streaming state in main Chat component
**Learning:** The `Chat` component was subscribing to `streamingMessage` and `streamingTools` from the store, causing the entire message list and input area to re-render on every token delta.
**Action:** Encapsulate high-frequency streaming UI and its associated state (like `streamingTimestamp`) into a dedicated `StreamingArea` component to isolate re-renders.

## 2025-07-02 - Unnecessary re-renders in Models usage history
**Learning:** The `Models` page was performing expensive filtering, grouping, and pagination calculations on every render, and re-rendering the entire usage list whenever any state changed.
**Action:** Memoize expensive array operations with `useMemo` and extract list items into a memoized `UsageHistoryCard` component to isolate re-renders and improve performance when handling large sets of token usage data.
