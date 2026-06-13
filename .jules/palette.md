## 2026-06-13 - Sidebar Tooltips and Accessibility
**Learning:** Collapsed sidebars with only icons can lead to "mystery meat navigation" where the user doesn't know what an icon does without trial and error. Tooltips are essential to provide labels on hover in this state. Additionally, many icon-only interactive elements lack ARIA labels, making them inaccessible to screen reader users.
**Action:** Always wrap icon-only buttons or navigation items that collapse into icons with both a Tooltip and a descriptive aria-label to ensure the interface remains intuitive and accessible in all states.
