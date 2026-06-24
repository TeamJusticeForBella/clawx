## 2026-06-20 - [Accessibility] Consistent Tooltips and ARIA Labels for Icon-only Buttons
**Learning:** Icon-only buttons in the sidebar (toggle, new chat, delete) were missing both descriptive ARIA labels for screen readers and tooltips for visual users, leading to a suboptimal experience especially when the sidebar is collapsed.
**Action:** Always wrap icon-only buttons in the `Tooltip` component and provide a localized `aria-label`. For sidebar items, ensure tooltips are appropriately placed (e.g., `side="right"`) to avoid overlapping with the sidebar itself.
