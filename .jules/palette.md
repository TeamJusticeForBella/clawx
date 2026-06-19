## 2026-06-19 - Standardizing Icon-Only Button Accessibility
**Learning:** Standard `title` attributes on buttons are insufficient for full accessibility and provide inconsistent visual feedback. Combining a localized `aria-label` for screen readers with a custom `Tooltip` component ensures a high-quality, inclusive experience.
**Action:** Always wrap icon-only controls in a `Tooltip` and provide a descriptive `aria-label` using the appropriate translation keys.
