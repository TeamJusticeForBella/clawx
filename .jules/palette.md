# Palette Critical Learning Journal

## 2025-05-14 - Tooltip on Disabled Elements
**Learning:** Radix UI `TooltipTrigger` does not fire hover events on disabled buttons because they have `pointer-events: none`.
**Action:** Wrap the disabled element (or potentially disabled element) in a `<span>` with `shrink-0` to capture hover events and correctly trigger the Tooltip.

## 2025-05-14 - Accessibility for Icon-only Buttons
**Learning:** Icon-only buttons are invisible to screen readers without `aria-label`. Native `title` attributes provide poor UX and inconsistent styling.
**Action:** Always provide a localized `aria-label` and wrap icon-only buttons in a custom `Tooltip` component for a consistent, accessible experience.

## 2026-07-17 - Sub-components with Localized Attributes
**Learning:** When extracting sub-components from major components, localized attributes (such as tooltips, aria-labels, etc.) can be easily broken if the sub-component relies on implicit scope variables (like `t`) that are not present. This causes compilation errors (TS2304) or missing attributes.
**Action:** Always invoke `useTranslation` explicitly within every sub-component or pass `t` as a prop to guarantee reliable localization of UX elements.
