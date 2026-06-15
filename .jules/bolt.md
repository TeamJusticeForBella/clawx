## 2025-05-15 - Component Isolation for High-Frequency State
**Learning:** Subscribing to high-frequency AI streaming state (tokens, tool status) in the main Chat component causes the entire message list to re-render on every update. Isolating this state in a dedicated StreamingArea component prevents these redundant re-renders.
**Action:** Always move streaming or frequently updating UI elements into dedicated leaf components to protect parent components from excessive re-rendering.
