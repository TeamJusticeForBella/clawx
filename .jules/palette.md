## 2026-06-25 - [Localization and Accessibility in Chat Messages]
**Learning:** Hardcoded strings in deeply nested sub-components (like `ImageLightbox`) often escape initial localization efforts. Icon-only buttons in hover-triggered bars (like `AssistantHoverBar`) are easily missed by screen readers if they lack `aria-label` and `Tooltip` support.
**Action:** Always audit sub-components for hardcoded strings and ensure all icon-only interactions are wrapped in `Tooltip` with localized `aria-label`.
