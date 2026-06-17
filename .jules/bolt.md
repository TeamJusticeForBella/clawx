## 2025-06-09 - [Isolate streaming state in Chat component]
**Learning:** High-frequency state updates in React (like AI message streaming) can cause massive performance degradation if they trigger re-renders of large parent components. Subscribing to streaming state at the root of a Chat page re-renders the entire message history for every token received.
**Action:** Always isolate high-frequency state (streaming text, tool status, progress) into dedicated leaf-level components. Use sub-components like `StreamingArea` to ensure only the active response area re-renders during generation.
