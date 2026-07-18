# Palette Critical Learning Journal

## 2025-05-14 - Tooltip on Disabled Elements
**Learning:** Radix UI `TooltipTrigger` does not fire hover events on disabled buttons because they have `pointer-events: none`.
**Action:** Wrap the disabled element (or potentially disabled element) in a `<span>` with `shrink-0` to capture hover events and correctly trigger the Tooltip.

## 2025-05-14 - Accessibility for Icon-only Buttons
**Learning:** Icon-only buttons are invisible to screen readers without `aria-label`. Native `title` attributes provide poor UX and inconsistent styling.
**Action:** Always provide a localized `aria-label` and wrap icon-only buttons in a custom `Tooltip` component for a consistent, accessible experience.

## 2026-07-18 - Collapsed Sidebars and Keyboard Navigation
**Learning:** Collapsed sidebars containing icon-only buttons (like New Chat, Settings, Dev Console) must be fully accessible and self-explanatory. Transitioning elements that only show on hover (like session delete buttons) must also remain visible/interactive when focused via keyboard to keep the interface accessible to keyboard-only users.
**Action:** Wrap collapsed sidebar buttons in Tooltips when collapsed, add explicit screen-reader-friendly `aria-label` attributes, and use `focus-visible:` utilities to preserve interactive state visibility for keyboard navigation.
