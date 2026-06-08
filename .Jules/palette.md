## 2026-06-08 - Standardizing Tooltips and ARIA labels
**Learning:** Interactive UI elements should use the centralized Tooltip components from '@/components/ui/tooltip' rather than native HTML 'title' attributes to ensure consistency and support the application's internationalization (i18next) patterns. When implementing icon-only buttons, always include a descriptive `aria-label` attribute in addition to a standardized Tooltip to ensure full accessibility for screen reader users.
**Action:** Replace `title` with `Tooltip` and add `aria-label` to icon-only buttons in future tasks.
