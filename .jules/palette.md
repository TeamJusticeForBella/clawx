# Palette Critical Learning Journal

## 2025-05-14 - Tooltip on Disabled Elements
**Learning:** Radix UI `TooltipTrigger` does not fire hover events on disabled buttons because they have `pointer-events: none`.
**Action:** Wrap the disabled element (or potentially disabled element) in a `<span>` with `shrink-0` to capture hover events and correctly trigger the Tooltip.

## 2025-05-14 - Accessibility for Icon-only Buttons
**Learning:** Icon-only buttons are invisible to screen readers without `aria-label`. Native `title` attributes provide poor UX and inconsistent styling.
**Action:** Always provide a localized `aria-label` and wrap icon-only buttons in a custom `Tooltip` component for a consistent, accessible experience.

## 2026-07-24 - Dynamic ARIA and Tooltips on Layout Toggle Buttons
**Learning:** Layout-shifting action triggers (like sidebar collapse/expand toggle buttons) should use dynamic localized `aria-label` and matching `Tooltip` contents so that screen reader states and visual hover hints remain perfectly synchronized with the interactive UI states.
**Action:** Dynamically derive the translation key for the toggle button's `aria-label` and `TooltipContent` based on layout/store state (`sidebarCollapsed` etc.).
