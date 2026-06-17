## 2026-06-17 - Sidebar Tooltips for Collapsed State
**Learning:** Collapsed sidebars with icon-only navigation create "mystery meat" UX where users must guess the destination. Providing tooltips and ARIA labels specifically for the collapsed state is essential for accessibility and discovery.
**Action:** Always wrap icon-only nav items in a Tooltip and provide a descriptive `aria-label` when the label text is hidden.
