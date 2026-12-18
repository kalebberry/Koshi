# Proposed Vaelis Interface Gallery (Future Public Showcase)

> **Status:** Research-backed proposal only. **Do not implement during Phase D3a.**  
> Every concept below is an **original fictional IP** designed to demonstrate how Vaelis Core composes cleanly alongside native CSS, SVG/Canvas, and vanilla/framework application logic—never reproducing copyrighted commercial games.

---

## Gallery Philosophy

1. **Hybrid Honesty:** Every showcase openly demonstrates where Vaelis Core adds clean structural value (`.vl-container`, `.vl-grid`, `.vl-flow`, `[vl-ratio]`, `@layer vl-grid`) *and* where native CSS, SVG, or Canvas takes over.
2. **Real Interactivity, Not Static Mockups:** Each piece must be keyboard-accessible, responsive across `1440px → 320px` (including intermediate tablet states), and backed by deterministic state.
3. **Zero Ratio Dogma:** The 8 showcases intentionally span ultra-low-density HUDs, radial graphs, expressive asymmetric menus, and dense multi-pane tactical cockpits.

---

## Eight Proposed Original Showcases

### 1. Fantasy RPG Equipment & Inventory — *Cinder & Reliquary: Oathbound*
- **Original Fictional Concept:** An alchemical blacksmith & knight-errant loadout bench where players attune weapons, ward-charms, and armor pieces under a strict encumbrance budget.
- **Intended Visual Identity:** Aged slate, burnished iron, ember-amber focus highlights, classical serif headings paired with crisp tabular monospace numerals and hairline dividers.
- **Primary Interactions:** Multi-slot equip/unequip, category & rarity filtering, live signed stat-delta comparison (`+12 / -4`), encumbrance tier shift, and armor-set bonus activation.
- **Spatial Challenges:** Keeping a 24-item browsable vault wide alongside a 6-slot loadout and sticky inspector on desktop; transitioning to a 2-row tablet bridge (`768px`) and a persistent mobile bottom action bar (`390px`).
- **Relevant Research References:** *Elden Ring* (`A02`), *Monster Hunter: World* (`A04`), *The Witcher 3* (`A05`), *NieR:Automata* (`F22`).
- **Appropriate Use of Vaelis:** `.vl-container[container-type="wide"]`, `.vl-grid[vl-cols="2"]` for equipment slots (optionally wrapped in `.vl-composition[vl-collapse="sm"]` if slot collapse is desired), `.vl-grid` for uniform vault tiles, and `[vl-ratio="1/1"]`. *(Note: `.vl-composition` only collapses direct-child `.vl-grid` elements, so the outer native CSS Grid cockpit owns its own tablet/mobile breakpoints.)*
- **Complementary Web Technologies:** Native CSS Grid mixed fixed/fluid cockpit tracks, `tabular-nums`, sticky positioning, native `<dialog>` for mobile inspect sheet, vanilla JS state.
- **Responsive Adaptation Challenges:** Preventing stat tables from pushing controls below the fold on `1024px` and `768px`; preserving one-tap equip on `320px`.
- **What It Demonstrates About Vaelis:** How Vaelis Core and native CSS Grid combine effortlessly for dense RPG management without forcing equal `4/4/4` tracks.

### 2. Science-Fiction Command Interface — *Helios-9: Orbital Telemetry Deck*
- **Original Fictional Concept:** A deep-space research station management deck where commanders allocate reactor power, manage orbital modules, and inspect hull anomalies over a live star-sector view.
- **Intended Visual Identity:** Hard sci-fi diagnostic clarity—deep obsidian-teal translucency, crisp emerald/amber telemetry strips, chamfered `clip-path` frames, tabular monospace counters.
- **Primary Interactions:** Top resource telemetry strip, docked left module-construction drawer, live power-budget bar (proportional segments), and tap/hover anomaly inspection popovers.
- **Spatial Challenges:** Balancing high-density multi-tab telemetry inside a docked cockpit while preserving unobstructed central viewport visibility.
- **Relevant Research References:** *Stellaris* (`G26`), *Civilization VI* (`G27`), *NieR:Automata* (`F22`).
- **Appropriate Use of Vaelis:** Internal `.vl-grid[vl-cols="4"]` for module slot grids and `.vl-flow` inside the docked drawer.
- **Complementary Web Technologies:** Native CSS `100dvh` app shell, HTML Popover API + CSS Anchor Positioning, Canvas/WebGL starfield backdrop, `overscroll-behavior: contain`.
- **Responsive Adaptation Challenges:** Converting a `38rem` desktop docked drawer + hover tooltips into a swipeable/toggleable bottom sheet with tap-to-inspect cards on tablets and phones.
- **What It Demonstrates About Vaelis:** Vaelis's restraint—using Vaelis strictly for interior slot geometry inside a native CSS full-viewport application shell.

### 3. Character Customization & Roster — *Vanguard of the Glass Wastes*
- **Original Fictional Concept:** A squad-based tactical hero selector and stepped character appearance customizer with preset cards, role groupings, and inline kit inspection.
- **Intended Visual Identity:** Editorial tactical modernism—warm bone/charcoal contrast, bold italic display headers, translucent role tabs, high-contrast confirmation CTA.
- **Primary Interactions:** Role-filtered roster selection (with dimmed ineligible roles), 5-preset portrait carousel, inline 4-ability tab inspector (`Q/E/R/F`), and deliberate `Lock In` confirmation with countdown.
- **Spatial Challenges:** Letting a full-bleed focal character illustration breathe while flanking it with squad state, ability tabs, and a bottom roster + CTA.
- **Relevant Research References:** *Overwatch 2* (`C10`), *Valorant* (`C11`), *Dragon Age: The Veilguard* (`C12`).
- **Appropriate Use of Vaelis:** `.vl-grid[vl-cols="5"]` for preset portraits, `[vl-ratio="3/4"]` and `[vl-ratio="1/1"]` for consistent anti-CLS framing.
- **Complementary Web Technologies:** Full-bleed native CSS Grid stage layering, gradient contrast scrims behind overlapping text, Flexbox horizontal-scroll mobile roster.
- **Responsive Adaptation Challenges:** Preventing overlapping hero art from obscuring ability text on `768px` and `390px` viewports.
- **What It Demonstrates About Vaelis:** Clean integration of Vaelis media ratios and uniform grids inside an art-directed, full-bleed interactive stage.

### 4. Skill Progression & Constellation System — *Astrolabe of the Sunken Choir*
- **Original Fictional Concept:** A celestial talent graph where players spend star-shards across 5 radial disciplines, filter nodes by keyword, and unlock dependent constellations.
- **Intended Visual Identity:** Midnight indigo, etched antique gold filigree, luminous cyan unlocked conduits, crisp wireframe available nodes, and explicit `ATTUNED` / `LOCKED` text states.
- **Primary Interactions:** Pan/zoom constellation canvas, keyword search highlight, dependency validation (auto-unlocking connected nodes), hold-to-attune confirmation, and Refund All.
- **Spatial Challenges:** Rendering diagonal/radial node-edge graphs cleanly while guaranteeing full keyboard accessibility and readable mobile navigation.
- **Relevant Research References:** *Diablo IV* (`B06`), *Cyberpunk 2077* (`B09`), *Frostpunk* (`G29`), *Hades Mirror* (`B08`).
- **Appropriate Use of Vaelis:** `.vl-container` + `.vl-grid` / `.vl-flow` for the **accessible mobile/keyboard structured branch-list view** and docked desktop inspector.
- **Complementary Web Technologies:** Interactive SVG radial graph + pan/zoom transform controller, `<dialog>` node inspector, JS dependency DAG solver.
- **Responsive Adaptation Challenges:** Offering a seamless toggle between pan/zoom visual constellation and a structured mobile accordion list so narrow screens never fight tiny radial nodes.
- **What It Demonstrates About Vaelis:** Honest tool boundaries—SVG owns the graph, while Vaelis powers the structured fallback and inspector scaffolding.

### 5. Expressive Game Menu & Boon Choice — *Ink & Brimstone*
- **Original Fictional Concept:** A stylized roguelike main menu and mid-run 3-choice blessing overlay combining bold print/comic art direction with razor-sharp decision clarity.
- **Intended Visual Identity:** Saturated crimson/ivory/ink-black woodcut print aesthetic, dramatic breakout character art, full-bleed translucent focus ribbon on the title screen, and high-contrast numeric deltas.
- **Primary Interactions:** Full-bleed ribbon keyboard/pointer menu navigation (`New Run`, `Codex`, `Settings`, `Exit`) transitioning into a 3-choice horizontal blessing comparison modal over dimmed gameplay.
- **Spatial Challenges:** Quarantining bold visual breakouts (overlapping art, angled signage) strictly outside the aligned interactive scanning zone.
- **Relevant Research References:** *Hades Boons* (`F24`), *Splatoon 2* (`F23`), *Devil May Cry 5* (`F25`), *Honkai: Star Rail* (`C13`).
- **Appropriate Use of Vaelis:** Default `.vl-container` (no `container-type` attribute) + `.vl-flow` for block-axis (vertical) spacing between stacked choice cards (using native CSS Grid or Flexbox for horizontal layout inside each card or if cards are arranged side-by-side).
- **Complementary Web Technologies:** Native `<dialog>`, CSS `clip-path` & `transform`, `@layer`-respecting grid overlap for breakout art, `prefers-reduced-motion` choreography.
- **Responsive Adaptation Challenges:** Gracefully scaling or tucking breakout character art on `< 768px` without breaking the 3-card comparison alignment.
- **What It Demonstrates About Vaelis:** Proving Vaelis imposes zero blandness—expressive, high-personality game menus compose freely atop `@layer vl-grid`.

### 6. Interactive Map & Quest Journal — *Cartographer's Chronicle: The Salt Marches*
- **Original Fictional Concept:** A multi-floor expedition map paired with a 3-column quest journal (Categories → Actionable Checklist → Narrative Prose + Rewards Preview).
- **Intended Visual Identity:** Warm parchment cartography on deep twilight slate, crisp gold route lines, visual isometric floor-stack switcher, and comfortable editorial prose typography.
- **Primary Interactions:** 10-layer map marker filter rail with `Toggle All`, 3-tier floor switcher, active quest pin sync between map and journal, and objective tracking toggle.
- **Spatial Challenges:** Gradient-scrimmed floating map filters on desktop vs. bottom-sheet filters on mobile; 3-column journal collapsing cleanly to 2 columns on tablet and drill-down on phone.
- **Relevant Research References:** *Horizon Forbidden West* (`E19`), *Dragon Age: The Veilguard* (`E20`), *The Witcher 3 Quests* (`E18`), *Honkai: Star Rail* (`E21`).
- **Appropriate Use of Vaelis:** `.vl-container[container-type="wide"]` + `.vl-composition[vl-collapse="sm"]` + `.vl-grid[vl-cols="12"]` (paired with an unlayered native `@media`/`@container` tablet rule for the 2-column `768px` bridge, since default `.vl-composition` collapses directly to 1 column at `48rem`) and `.vl-flow` for checklist/prose rhythm.
- **Complementary Web Technologies:** Interactive SVG/Canvas multi-floor map, `linear-gradient` edge scrims, responsive bottom-sheet drawer for map filters.
- **Responsive Adaptation Challenges:** Avoiding 4-corner HUD collisions on narrow screens; preserving 50–65 ch readable measure in the quest chronicle.
- **What It Demonstrates About Vaelis:** Seamless transitions between Vaelis-scaffolded structured views (Quest Journal) and native full-bleed canvases (Interactive Map) within one unified app.

### 7. Tactical Combat & Probability Dock — *Ironbound Tactics*
- **Original Fictional Concept:** A turn-based tactical engagement overlay displaying target selection, segmented armor/HP bars, itemized Hit/Crit modifier wings (`AIM +65%`, `FLANKING +50%`), and numbered ability hotkeys.
- **Intended Visual Identity:** High-contrast military-industrial slate, crisp cyan/green/crimson status channels, tabular math, translucent tactical glass over a live isometric scene.
- **Primary Interactions:** Target cycling (`<` / `>`), ability hotkey switching (`1–6`), live recalculation of Hit/Crit/Damage breakdown wings, and deliberate `Confirm Shot` action.
- **Spatial Challenges:** Concentrating dense decision-support math into a bottom-20% dock without obstructing the central tactical scene.
- **Relevant Research References:** *XCOM 2* (`G28`), *God of War Ragnarök* (`D17`).
- **Appropriate Use of Vaelis:** `.vl-grid[vl-cols="5"]` for segmented health/armor bars and `.vl-container` / `.vl-grid` for the structured dock interior.
- **Complementary Web Technologies:** Fixed bottom docking, SVG world-space targeting reticle, `tabular-nums`, collapsible modifier wings on mobile.
- **Responsive Adaptation Challenges:** Stacking flanking Hit/Crit breakdown wings into a compact toggleable drawer above the primary CTA on `390px` phones.
- **What It Demonstrates About Vaelis:** Precision micro-grids (segmented bars, ability strips) working cleanly inside a compact tactical command dock.

### 8. Adaptive Gameplay HUD — *Aetherfall: Boss Encounter Overlay*
- **Original Fictional Concept:** A live interactive HUD sandbox over a looping animated combat canvas, letting visitors toggle between "Minimal Duel Mode", "High-Urgency Bullet-Hell Mode", and accessibility presets (text scale, contrast backplates, reduced motion).
- **Intended Visual Identity:** Crisp dark-scrimmed telemetry with discrete subitizable health pips, segmented boss bar, and reticle-integrated cooldown ticks.
- **Primary Interactions:** Live simulated combat events (damage, malfunctions, boss phase transitions), HUD scale slider (`100%–150%`), contrast scrim toggle (XAG 102 demo), and safe-area visualizer.
- **Spatial Challenges:** Maintaining >90% unobstructed gameplay visibility while keeping peripheral vitals readable over bright/dark shifting backgrounds.
- **Relevant Research References:** *Ghost of Tsushima* (`D14`), *Returnal* (`D15`), *Hollow Knight* (`D16`), *God of War Ragnarök* (`D17`).
- **Appropriate Use of Vaelis:** Intentionally minimal—demonstrating that **not** using `.vl-grid` for corner-anchored HUDs is a core Vaelis best practice!
- **Complementary Web Technologies:** `position: fixed`, `env(safe-area-inset-*)`, `pointer-events: none/auto`, Canvas background, SVG reticle, XAG 101/102 CSS custom property scaling.
- **Responsive Adaptation Challenges:** Scaling corner clusters cleanly across `21:9` ultrawide (safe-zone clamping) down to `390px` mobile landscape/portrait without colliding with the central reticle.
- **What It Demonstrates About Vaelis:** Intellectual honesty—showing engineers and AI agents *when to skip Vaelis Grid* and use native CSS safe-area positioning instead.
