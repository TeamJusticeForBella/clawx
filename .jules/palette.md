## 2026-07-04 - Explicit i18n Namespace Prefixes
**Learning:** In components using multiple i18n namespaces (e.g., `useTranslation(['common', 'chat'])`), omitting the namespace prefix for keys in the second or subsequent namespaces leads to translation failures, even if the key seems unique.
**Action:** Always use explicit namespace prefixes (e.g., `common:sidebar.key`) when a component utilizes more than one translation namespace to ensure reliable string resolution.

## 2026-07-04 - Keyboard Visibility for Hidden Actions
**Learning:** Destructive or secondary actions that are only visible on hover (like the session delete button) are completely inaccessible to keyboard users unless explicitly handled.
**Action:** Use CSS utility classes like `focus-visible:opacity-100` on container-hidden elements to ensure they become visible and interactive when receiving keyboard focus.
