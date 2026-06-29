## 2026-06-29 - Consistent Tooltips for Icon-only Buttons
**Learning:** Icon-only buttons without explicit labels or tooltips are accessibility barriers and lead to poor discoverability. Even when a `title` attribute is present, it's not a substitute for a modern tooltip component and proper ARIA labels.
**Action:** Always wrap icon-only buttons in `Tooltip` components and provide an `aria-label` attribute. For search "clear" buttons, ensure they have `focus-visible` ring styles to aid keyboard users.
