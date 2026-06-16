## 2026-06-16 - [Centralized Sidebar Tooltips]
**Learning:** Collapsed sidebar states often lose context for both sighted and screen-reader users; providing both a tooltip and a corresponding aria-label is required for full accessibility. Using a conditional wrapper component like `SidebarTooltip` ensures this pattern is consistently applied without bloating component JSX with repetitive IIFEs.
**Action:** Always use a conditional wrapper component for tooltips in layout-shifting components to maintain accessibility and clean JSX.
