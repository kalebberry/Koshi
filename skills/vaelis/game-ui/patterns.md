# Screen Composition Patterns (Game UI & Interactive Workspaces)

Context-driven spatial reasoning for web-based game menus, HUDs, and dense interactive workspaces. Choose layout structure from player/user tasks and information density—never from fixed column ratios.

| Screen | Primary Task | Spatial & Structural Considerations |
| :--- | :--- | :--- |
| Equipment / Loadout | Compare and equip | Separate loadout slots, character/status summary, item catalog, and active inspector; allocate width according to which region holds the densest browsable list or comparison table. |
| Inventory / Vault | Filter, scan, and manage | Repeated equal cells or scannable list rows for peer items; keep capacity/encumbrance indicators stable and avoid letting item details obscure the list unnecessarily. |
| Character select | Compare and choose | Clear visual anchor, scannable roster, concise stats, and unmistakable confirm action. |
| Skill tree / Graph | Understand dependencies | Use native SVG/Canvas/graph renderer for edges and pan/zoom; use CSS Grid/Vaelis for surrounding inspector or summary panels. |
| Quest / Objective log | Track and select | List-detail pairing with active objective prominent and readable prose measure. |
| Dialogue | Read and choose | Protect speaker/scene visibility; keep text measure comfortable and choices clearly separated. |
| Combat / Play HUD | Act under time pressure | Edge-anchored status/actions preserving central gameplay visibility; use native positioning for overlays. |
| Settings | Adjust preferences | Predictable grouped rows with aligned labels, controls, and clear reset/apply actions. |

## Contextual Layout Decisions

- **Content-Driven Pane Widths (Mixed Fixed/Fluid Tracks):** In multi-pane screens, sidebars and inspectors often have natural bounded widths while a central inventory, canvas, or table benefits from all remaining horizontal space. Do **not** force equal fractional columns (`4/4/4`) when mixed native CSS Grid tracks (e.g., bounded rails flanking a `minmax(0, 1fr)` primary workspace) serve the task better.
- **Information Density & Fold Priority:** Keep high-frequency telemetry (key stats, deltas, encumbrance, primary actions) compact and scannable above the fold. Avoid letting long prose descriptions push critical controls out of immediate view.
- **Scrolling & Sticky Relationships:** Decide explicitly whether long lists scroll inside a bounded container while an inspector stays `position: sticky`, or whether the document scrolls as a whole. Avoid nested scroll traps on touch devices.
- **Intermediate Responsive Arrangements (Tablets):** Binary `N -> 1` collapse at `48rem` (`768px`) can turn a 3-pane workstation into an unnecessarily tall vertical stack. Consider an intermediate 2-row or 2-column tablet arrangement (e.g. pairing `vl-collapse="sm"` with a targeted native `@media` tablet rule) before collapsing to a single column on phones.
- **Persistent Controls on Narrow Viewports:** When panels stack on mobile (`320px`–`480px`), primary actions (such as Equip/Unequip, Confirm, or Inspect) can become buried below long lists. Evaluate whether a persistent bottom action bar, explicit drill-down view with back navigation, or compact sticky switcher serves repeated use better than passive anchor links.
- **Diegetic vs. Non-Diegetic Framing:** Let the game's world and frequency of use dictate ornament vs. restraint; keep interactive controls legible and consistent across related screens.
- **Use Native CSS & App Logic Freely:** Vaelis governs spatial scaffolding where helpful; native CSS and application code own typography, ornament, state styling, and interactions. Do not invent Vaelis attributes.
