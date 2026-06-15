## 2026-06-15 - Sidebar Accessibility & Tooltips
**Learning:** Icon-only buttons in a collapsed sidebar must have both tooltips for visual users and ARIA labels for screen readers. Using a conditional `TooltipWrapper` allows for a clean JSX structure that provides tooltips only when relevant (e.g., when the sidebar is collapsed and labels are hidden).
**Action:** Always wrap collapsed navigation icons in tooltips and ensure they have descriptive `aria-label` attributes.
