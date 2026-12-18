# Web Translation & Responsive / Input Adaptation Analysis

This document translates our 29 inspected game interface studies into modern web engineering architecture—clearly separating what **Vaelis Core** already handles well, what belongs in **native CSS**, what belongs in **application logic**, what requires **specialized rendering**, and whether any **Core limitations** warrant future investigation.

---

## 1. Five-Way Web Implementation Suitability Matrix

Vaelis must never try to become a game UI component library or swallow responsibilities better served by native CSS, SVG/Canvas, or application JavaScript.

| Architectural Need (Observed Across Studies) | 1. Vaelis Core Already Supports | 2. Better in Native CSS | 3. Application Logic (JS / Framework) | 4. Specialized Rendering (SVG / Canvas / WebGL) | 5. Genuine Core Limitation? |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Outer page framing & safe max-width** (`A01–A05`, `E18`, `F22`) | `.vl-container` (`default`, `wide`, `full-bleed`) | `100dvh` full-viewport locked app shells (`G26`, `G27`) | Viewport mode switching | — | **No.** Full-viewport locked cockpits are a 3-line native CSS shell. |
| **Equal-cell item/slot/preset grids** (`A02`, `A03`, `B07`, `C12`, `F23`, `G26`) | `.vl-grid[vl-cols="2..12"]`, `[vl-ratio="1/1"]`, `[vl-ratio="3/4"]`, `.vl-gap-*` | `repeat(auto-fill, minmax(...))` when cell count adapts fluidly by card min-width | Filtering, sorting, drag/equip, pagination | — | **No.** Vaelis handles fixed-column grids; native `auto-fill` handles fluid tile counts. |
| **Mixed fixed/fluid multi-pane cockpits** (`A02`, `A04`, `A05`, `E18`, `E21`, `F22`) | Optional `.vl-grid[vl-cols="12"]` *only* when fractional spans fit cleanly | **Preferred:** Native CSS Grid `minmax(17rem, 21rem) minmax(0, 1fr) minmax(18rem, 23rem)` | Pane docking, collapse/expand state | — | **Intentional boundary** (confirmed in Phase C2). Mixing fixed/fluid tracks is cleaner in native CSS than inventing Vaelis track-sizing attributes. |
| **HUDs & edge-anchored gameplay overlays** (`D14–D17`, `E19`, `E20`, `G27`, `G28`) | Optional internal `.vl-flow` / `.vl-grid` inside a HUD widget | **Preferred:** `position: fixed`, `inset`, `env(safe-area-inset-*)`, `pointer-events: none/auto`, dark alpha scrims | Telemetry updates, transient show/hide timers, HUD scale sliders | `<canvas>` / Three.js gameplay scene; SVG reticles (`D15`, `G28`) | **No.** HUDs are viewport-anchored overlays, not document flow grids. |
| **Skill trees, radial graphs & interactive maps** (`B06`, `B09`, `E19`, `E20`, `G29`) | Optional `.vl-grid` / `.vl-flow` for narrow-screen list fallbacks or docked inspectors | Floating HUD bars, gradient scrims, `<dialog>` detail sheets | Graph dependency validation, pan/zoom camera, keyword search (`B06`), floor switching (`E20`) | **Required:** SVG / Canvas / WebGL for diagonal conduits, radial spokes, map tiles, zoomable vectors | **No.** Graph/map geometry is a rendering problem, not a CSS Grid layout problem. |
| **Contextual tooltips, popovers & flyouts** (`A01`, `B06`, `B08`, `G26`, `G27`) | — | **Preferred:** HTML Popover API, CSS Anchor Positioning, high-contrast surface polarity (`G27`) | Focus/hover delay, tap-to-inspect fallback on touch, collision clamping | — | **No.** Native HTML Popover + Anchor Positioning + JS. |
| **Scrollable lists + sticky inspectors & persistent bars** (`A04`, `E18`, `G26`, `G27`) | — | **Preferred:** `overflow-y: auto`, `overscroll-behavior: contain`, `position: sticky`, fixed mobile action bars | Scroll-into-view on keyboard focus, scroll-position preservation | — | **No.** Native CSS handles scrolling/sticky cleanly; avoid nested scroll traps on touch. |
| **Expressive geometry, overlap & motion** (`C13`, `F22`, `F23`, `F24`, `F25`) | `@layer vl-grid` yields cleanly to unlayered native CSS overrides | **Preferred:** `clip-path`, `transform`, CSS masks, explicit `grid-column`/`grid-row` overlap, CSS transitions, `prefers-reduced-motion` | Entry/exit choreography, hold-to-confirm (`B09`) | SVG leader lines (`C13`), custom vector frames (`B08`, `F24`) | **No.** `@layer vl-grid` already ensures zero specificity fights. |
| **Intermediate tablet arrangements (`768px–1024px`)** (`A02`, `A04`, `E18`, `G28`) | `.vl-composition[vl-collapse="sm"]` defers binary collapse until phone width | **Preferred:** Targeted `@media` / `@container` rule reorganizing 3 panes → 2-row or 2-pane tablet cockpit | Tabbed inspector switching on narrow screens | — | **Known trade-off** (documented in Phase C2). Binary `N → 1` collapse is intentional; native `@media`/`@container` bridges tablets cleanly without bloating Core. |
| **Accessible state, focus & input modes** (`A02`, `B08`, `B09`, `G29`) | — | `:focus-visible`, forced-colors support, `tabular-nums`, text-size scaling (`rem`) | Roving `tabindex`, arrow/gamepad navigation, `aria-live`, focus restoration, undo/confirm | — | **No.** Strictly application & accessibility engineering. |

### Key Web-Translation Finding
Across all 29 professional game interfaces, **hybrid architecture** is the dominant pattern for high-craft web translation:
- **Vaelis Core** excels at **structured interior scaffolding** (`.vl-container`, `.vl-grid` for uniform item/slot/preset grids, `.vl-flow` for vertical stacks, `[vl-ratio]` for anti-CLS portrait/icon frames, and `.vl-composition[vl-collapse="sm"]` for clean mobile stacking).
- **Native CSS** owns **asymmetric mixed-track shells**, **viewport-anchored HUDs**, **scrolling/sticky relationships**, **intermediate tablet `@media`/`@container` bridges**, **chamfered/curved expressive geometry**, and **scrim/contrast styling**.
- **SVG / Canvas / Three.js** owns **node graphs, interactive maps, radial trees, reticles, and 3D character stages**.
- **Application JS** owns **state, filtering, stat math, comparison deltas, focus stability, and input routing**.

---

## 2. Responsive & Input Adaptation Analysis

> **Evidence Boundary:** All 29 inspected screenshots were captured at **16:9 desktop/console 1920×1080** (even cross-platform *Honkai: Star Rail* `C13`/`E21` and handheld-capable *Zelda: TotK* `A03` / *Splatoon 2* `F23`). Everything below distinguishes **observed 16:9 game behavior** from **proposed web adaptations** across viewports and input modalities.

### A. Viewport Spectrum (Proposed Web Adaptations)

| Viewport Class | Observed Game Constraint | Proposed Web Adaptation Strategy |
| :--- | :--- | :--- |
| **Ultrawide (`>= 1920px` / `21:9`)** | Games either lock UI inside a 16:9 safe zone (`A01`, `B08`) or push HUDs to outer corners (which increases eye travel in `D14–D17`). | Keep dense reading/inventory cockpits bounded (`container-type="wide"` or max-width `~1600px`) so eyes don't scan 2400px horizontally; allow full-bleed maps (`E19`), skill canvases (`B06`), and 3D stages (`C11`) to breathe edge-to-edge while keeping HUD clusters inside a comfortable central safe zone. |
| **Desktop (`1280px–1600px`)** | Closest match to the inspected 16:9 references. | Multi-pane cockpits (`A02`, `A05`, `E18`, `F22`), docked drawers (`G26`, `G27`), and radial hubs (`B09`, `G29`) operate at full fidelity with persistent inspectors. |
| **Tablet (`768px–1024px`)** | Most console/PC games never design for `768px` portrait/landscape web panes; naive `N → 1` stacking creates unusable 3000px+ vertical towers. | **Do NOT force single-column collapse at `768px`.** Use intermediate 2-pane or 2-row arrangements: e.g., horizontal summary/loadout strip above a 2-column Inventory + sticky Inspector (`A02`/`A05`), or tabbed inspector switching (`A04`), or 2-column Quest List + combined Checklist/Prose (`E18`), or 3×2 pillar grid (`B07`). |
| **Mobile (`320px–480px`)** | Only *Honkai: Star Rail* (`E21`), *Zelda: TotK* (`A03`), and *Splatoon 2* (`F23`) reflect small-screen legibility habits (large targets, low per-screen density). | Replace simultaneous multi-pane workspaces with **task-focused views + persistent controls**: (1) Compact top status strip + segmented view tabs (`Loadout | Vault | Stats`) or drill-down sheets; (2) **Persistent bottom action bar** (`Inspect` / `Equip` / `Lock In`) so actions never get buried under 20+ items; (3) Convert hover tooltips (`B06`, `G26`, `G27`) into tap-to-open `<dialog>` / bottom sheets; (4) Provide a **structured accordion/list view** alongside pan/zoom for radial/node graphs (`B06`, `B09`, `G29`); (5) Respect `env(safe-area-inset-*)` on notched phones for HUDs. |

### B. Input Modality Adaptation (Proposed Web Standards)

| Input Mode | Lessons from Inspected Games | Web Implementation Requirements |
| :--- | :--- | :--- |
| **Mouse + Keyboard** | Fast direct clicking (`G26`, `G27`), hover tooltips (`A05`, `G27`), and keyboard shortcuts (`Q`/`E` tabs in `A01`/`B07`, `F` hold-to-purchase in `B09`, `1–6` hotkeys in `G28`). | Native `<button>` / `<a href>` semantics, visible `:focus-visible` outlines, roving `tabindex` inside dense grids (`A02`, `A03`) so Tab doesn't trap users across 50 slots, and `Escape` to dismiss overlays/tooltips. |
| **Touch (Phone / Tablet)** | No hover state; finger occlusion; thumb-zone ergonomics. | Minimum `44×44px` touch targets; zero hover-only critical information (every hover tooltip needs tap-to-inspect); bottom-anchored primary actions (`C10`, `E21`); `overscroll-behavior: contain` on drawers; avoid nested dual-axis scroll traps. |
| **Gamepad / Controller-Style Web Navigation** | Clear directional grid geometry (`A02`, `A03`, `B08`), shoulder-button tab legends (`LB`/`RB`, `L`/`R`), explicit confirm/back footers, and deliberate hold-to-confirm (`B09`). | Requires **explicit application JS** (Gamepad API or directional focus manager)—never claim controller support from CSS alone. Maintain focus stability when lists filter/equip, restore focus cleanly when closing modals, and never auto-scroll the page away from the focused slot. |
| **Accessibility & Readability (GAG / XAG 101–102)** | XAG 101 (text scaling, 130%–150% line-height) and XAG 102 (4.5:1 contrast / backplate scrims over moving scenes). | Author sizes in `rem` so browser/OS zoom and user HUD-scale sliders work cleanly; avoid baking text into images; use multi-channel state indicators (text + icon + border + luminance, as in `G29` and `B06`); respect `prefers-reduced-motion` on animated banners/HUDs (`C13`, `F24`, `F25`). |
