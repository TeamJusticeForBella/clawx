## 2026-07-05 - Redundant TooltipProviders and ReferenceErrors
**Learning:** Adding local `TooltipProvider` instances in sub-components (like `Sidebar.tsx`) is redundant because a global provider exists in `App.tsx`. Furthermore, using `TooltipProvider` without explicitly importing it from the UI library causes `ReferenceError` at runtime in the production build (Vite), even if it works in dev or passes unit tests that mock the provider.
**Action:** Always check `App.tsx` for global providers before adding local ones. If a local one is absolutely necessary, ensure it is explicitly imported.

## 2026-07-05 - Tooltips on Disabled Buttons
**Learning:** Radix Tooltips do not trigger on disabled buttons because `disabled` elements have `pointer-events: none`.
**Action:** Wrap the disabled `Button` in a `<span>` with `shrink-0` (to maintain layout) inside the `TooltipTrigger` to capture hover events.
