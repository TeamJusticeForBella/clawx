## 2026-06-10 - [Tooltip-ARIA accessibility for collapsed sidebars]
**Learning:** Icon-only states in collapsed sidebars require both visual tooltips for mouse users and ARIA labels for screen reader users to maintain full accessibility. Reusing a wrapper component for this pattern reduces boilerplate and ensures consistency.
**Action:** Use a reusable wrapper like `TooltipWrapper` to manage conditional tooltips and `aria-label` attributes for components that toggle between icon-only and labeled states.
