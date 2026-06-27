## 2026-06-27 - [Tooltips on Disabled Buttons]
**Learning:** Radix UI tooltips (and many other hover-based UI elements) do not trigger on disabled elements because they often have `pointer-events: none` or browser-level restrictions on interaction.
**Action:** Wrap the disabled element in a neutral container like `<span className="shrink-0">` inside the `TooltipTrigger` to ensure hover events are captured and the tooltip is displayed even when the interactive element is disabled.
