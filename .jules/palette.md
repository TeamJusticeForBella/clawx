## 2026-07-02 - Radix Tooltips on Disabled Elements
**Learning:** Radix UI `Tooltip` components (and others using `TooltipTrigger`) do not trigger on elements with `pointer-events: none`, which is a default state for disabled `button` elements in many design systems (including the one used in this project).
**Action:** Wrap disabled interactive elements in a non-disabled container, such as `<span className="shrink-0">`, within the `TooltipTrigger` to ensure hover events are captured and the tooltip is displayed even when the child button is disabled.
