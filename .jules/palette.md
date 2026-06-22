# Palette UX Journal

## 2026-06-22 - Accessible Icon Buttons with Tooltips
**Learning:** Icon-only buttons lack descriptive accessible names, making them difficult for screen reader users and ambiguous for visual users. Native `title` attributes are often insufficient or inconsistent. Wrapping disabled-capable buttons in a `span` is necessary for Radix Tooltips to function correctly when the element has `pointer-events: none`.
**Action:** Always wrap icon-only buttons in a `Tooltip` component and provide an explicit `aria-label`. If a button can be disabled, wrap it in a container like `<span className="shrink-0">` to ensure the tooltip still triggers on hover.
