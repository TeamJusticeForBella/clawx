# Palette Critical Learning Journal

## 2025-05-14 - Tooltip on Disabled Elements
**Learning:** Radix UI `TooltipTrigger` does not fire hover events on disabled buttons because they have `pointer-events: none`.
**Action:** Wrap the disabled element (or potentially disabled element) in a `<span>` with `shrink-0` to capture hover events and correctly trigger the Tooltip.

## 2025-05-14 - Accessibility for Icon-only Buttons
**Learning:** Icon-only buttons are invisible to screen readers without `aria-label`. Native `title` attributes provide poor UX and inconsistent styling.
**Action:** Always provide a localized `aria-label` and wrap icon-only buttons in a custom `Tooltip` component for a consistent, accessible experience.

## 2026-07-20 - Multi-namespace Localization and Tooltip Wrapping for A11y
**Learning:** For components utilizing multiple i18n namespaces (e.g., `useTranslation(['skills', 'common'])`), standard UI action keys like delete, clear, and copy should be retrieved from `common` to maintain translation DRYness and visual parity. Icon-only buttons for copy, folder actions, clear search, and delete must feature exact localized `aria-label` attributes alongside Radix `Tooltip` wrappers (with `<span>` tags to allow tooltips to show when the button is disabled) to ensure fully accessible and delightful interactions.
**Action:** Always wrap interactive icon-only buttons in Radix `Tooltip` components, wrap disabled-capable triggers in a `<span>`, and use explicit namespaces for localized a11y labels.
