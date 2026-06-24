## 2026-06-18 - [Accessible tooltips for icon-only buttons]
**Learning:** Adding Tooltips to icon-only buttons significantly improves accessibility and clarity, but when using Radix-based Tooltips in a project where `TooltipProvider` is at the root, unit tests for individual components must be wrapped in `TooltipProvider` to avoid context errors and ensure `aria-label` is correctly processed.
**Action:** Always wrap component tests in `TooltipProvider` when testing elements that use the custom `Tooltip` component.
