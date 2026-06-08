## 2026-06-08 - [Isolated Streaming UI]
**Learning:** High-frequency state updates like AI message streaming can trigger massive re-renders if consumed at the page level. Isolating these updates into a leaf-level component (e.g., `StreamingArea`) prevents the entire message history and layout from re-rendering on every token.
**Action:** Always isolate streaming or high-frequency state into dedicated components to keep the main layout stable.

## 2026-06-08 - [Computational Memoization in Layouts]
**Learning:** Global layout components like Sidebars often perform O(N) or O(N log N) operations (sorting, bucketing) on data from a store. These can become bottlenecks as user data grows.
**Action:** Use `useMemo` for any non-trivial data transformation in persistent layout components.
