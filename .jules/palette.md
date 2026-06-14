## 2026-06-14 - ChatInput Tooltips and Accessibility
**Learning:** Icon-only buttons should consistently use custom Tooltips and aria-labels instead of native title attributes to ensure a unified UX and better accessibility. Helper components like AttachmentPreview defined outside the main component closure need their own i18n hook.
**Action:** Always wrap icon-only buttons in Tooltip components and provide descriptive aria-labels.
