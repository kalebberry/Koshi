# Individual Interface Studies — Part 2 (Categories D, E, F, G)

All 16 studies below are based on **direct visual inspection** of the linked `interfaceingame.com` 1920×1080 screenshots on `2026-12-17`. Static frames reveal visual composition, anchoring, hierarchy, and visible key prompts; dynamic motion, fade-out timers, or unobserved hover states are explicitly flagged under *Evidence Limitations*.

---

## Category D: HUDs and Gameplay Overlays

### D14 — *Ghost of Tsushima*: Boss Duel HUD
- **Source URL:** `https://interfaceingame.com/screenshots/ghost-of-tsushima-hud/`
- **Category:** D. HUDs and Gameplay Overlays
- **Primary Player Activity:** Reading enemy attack telegraphs and managing personal health/resolve during an intense 1-on-1 sword duel.
- **Information Hierarchy:** (1) >95% unobstructed live combat frame (Jin Sakai vs. Khotun Khan on a rain-swept bridge); (2) Top-center razor-thin glowing crimson boss health bar with crisp uppercase label (`KHOTUN KHAN`); (3) Bottom-left micro-cluster containing 3 glowing yellow Resolve orbs stacked directly above a thin red player health bar.
- **Dominant Spatial Relationships:** Extreme edge-anchored minimalism—two tiny peripheral anchors (top-center, bottom-left) protecting the entire central action field.
- **Persistent / Contextual / Transient Regions:** *Persistent (in duel):* boss health bar, player health/resolve cluster. *Absent/Suppressed:* minimap, compass, stance prompts, objective tracker.
- **Alignment & Grouping:** Boss bar centers symmetrically above the duelists; player vitality groups tightly into the bottom-left safe area.
- **Density & Negative Space:** Ultra-Low density—arguably the minimum viable HUD for melee combat.
- **Visual Identity:** Cinematic samurai restraint—tapered brushstroke-like red bar glow, clean spaced sans-serif name, luminous gold orbs with subtle dark haloing for readability in rain/darkness.
- **Layering & Overlap:** Pure floating translucent elements directly over 3D gameplay with zero opaque backplates, relying on crimson/gold luminance against a dark stormy sky and bridge planks.
- **Observable Interaction Behavior:** Static combat frame; no button prompts visible (relying on prior muscle memory).
- **Strengths & Trade-offs:** *Strength:* Maximum immersion and zero peripheral distraction when reading micro-animations. *Trade-off:* Zero reminder of controls or stance bindings if a player returns after a long break; thin red bar can lose contrast against bright skies without its dark outer glow.
- **Transferable Spatial Principles:** During peak action or focus states, suppress every non-essential HUD panel and anchor remaining vitals strictly to outer safe-area corners.
- **Web Implementation Approaches:** `position: fixed` / `position: absolute` safe-area corner anchors (`inset-block-start`, `inset-inline-start` + `env(safe-area-inset-*)`) layered atop a `<canvas>` or interactive viewport.
- **Where Vaelis Helps:** Not needed for free-floating corner HUD overlays—native positioning is cleaner and lighter.
- **Where Native CSS / Specialized Tech Is Better:** Native CSS `position: fixed`, `env(safe-area-inset-*)`, subtle `text-shadow` / `drop-shadow` contrast halos, and Canvas/WebGL for the gameplay scene.
- **Evidence Limitations:** Static frame does not show out-of-combat Guiding Wind, transient stance prompts, or damage-flash animations.

### D15 — *Returnal*: Boss Combat HUD (*Phrike*)
- **Source URL:** `https://interfaceingame.com/screenshots/returnal-boss/`
- **Category:** D. HUDs and Gameplay Overlays
- **Primary Player Activity:** Dodging high-speed bullet-hell projectiles while monitoring active suit malfunctions, boss phase progress, weapon alt-fire cooldown, and health.
- **Information Hierarchy:** (1) Center aiming reticle with integrated curved brackets and horizontal charge/overload tick bar directly around the line of fire; (2) Top-center boss telemetry (`// AST-AH-101 / PHRIK`, 3 gold phase pips, long amber health bar, tiny diegetic terminal log); (3) Top-left high-contrast crimson `// MALFUNCTIONS` alert block listing 2 active debuffs and clear conditions (`Collect Artifacts 0/1`); (4) Bottom-left compact combat cluster (`Homing Missile I`, `RB` alt-fire icon, green Integrity bar, level `2` Proficiency bar); (5) Bottom-center micro-telemetry (`4 0.3`).
- **Dominant Spatial Relationships:** Perimeter-anchored telemetry ring framing a central combat reticle so eyes stay near center while peripheral cues remain scannable.
- **Persistent / Contextual / Transient Regions:** *Persistent:* bottom-left weapon/health cluster, center reticle. *Contextual:* top-center boss bar (during boss fights) and top-left `MALFUNCTIONS` stack (only while suit malfunctions are active).
- **Alignment & Grouping:** Sharp left-aligned diagnostic strips on the left edge; boss bar aligns left-to-right from its portrait badge; critical overload/ammo feedback sits directly on the central reticle to eliminate eye travel.
- **Density & Negative Space:** Medium density; dense enough to track debuffs, boss phases, and alt-fire status under extreme time pressure, while keeping the right 40% of the screen completely clear for projectile tracking.
- **Visual Identity:** Hard sci-fi astroneer telemetry—monospaced diagnostic labels (`//`), sharp amber/green/crimson status coding, thin hairline brackets, zero decorative ornament.
- **Layering & Overlap:** Semi-opaque dark red/charcoal scrims back the top-left malfunction text so it stays readable even when bright blue/orange plasma bursts pass behind it.
- **Observable Interaction Behavior:** Visible `RB` alt-fire cue and reticle overload gauge; dynamic projectile tracking and cooldown animation not visible in still frame.
- **Strengths & Trade-offs:** *Strength:* Moving weapon charge/overload feedback onto the reticle eliminates fatal eye-flicks to the corner during bullet-hell combat; dark backplates preserve legibility over neon particles. *Trade-off:* Top-left malfunction text is wordy to read mid-dodge if a player hasn't memorized the debuff beforehand.
- **Transferable Spatial Principles:** Place time-critical micro-state (charge, cooldown, reload) near the player's focal point; back peripheral text with translucent scrims when backgrounds have extreme luminance swings (XAG 102).
- **Web Implementation Approaches:** CSS Grid or positioned safe-area HUD overlay (`pointer-events: none` on passive telemetry, `pointer-events: auto` on interactive controls) with `backdrop-filter` / dark alpha backplates.
- **Where Vaelis Helps:** Optional `.vl-flow` inside the top-left malfunction stack; outer HUD anchoring belongs in native CSS.
- **Where Native CSS / Specialized Tech Is Better:** `position: fixed` perimeter anchoring, SVG reticle overlays, and `pointer-events` layering.
- **Evidence Limitations:** Static frame does not show minimap (suppressed during boss encounter), audio cues, or adaptive trigger feedback.

### D16 — *Hollow Knight*: Boss Combat HUD (*False Knight*)
- **Source URL:** `https://interfaceingame.com/screenshots/hollow-knight-boss/`
- **Category:** D. HUDs and Gameplay Overlays
- **Primary Player Activity:** Platforming and dodging a 2D boss while tracking discrete hit points (Masks) and Soul meter for healing/spells.
- **Information Hierarchy:** (1) Full 2D hand-drawn combat arena; (2) Top-left single unified cluster: spherical Soul Vessel (liquid-fill gauge) seamlessly bridged into 5 discrete white Health Masks, with Geo currency (`204`) tucked underneath; (3) Bottom-right dramatic serif boss entrance title (`FALSE KNIGHT`) with **zero boss health bar**.
- **Dominant Spatial Relationships:** Single-corner HUD consolidation (top-left only) + transient bottom-right cinematic title card.
- **Persistent / Contextual / Transient Regions:** *Persistent:* top-left Soul + Masks + Geo cluster. *Transient:* bottom-right `FALSE KNIGHT` title card.
- **Alignment & Grouping:** All player resources live in a single horizontal top-left fixture so the player only ever checks one corner; discrete icons (5 masks) allow instant subitizing without reading numbers.
- **Density & Negative Space:** Ultra-Low density; leaves 96%+ of the 2D arena unobstructed—essential when enemies leap from the top of the screen.
- **Visual Identity:** Hand-inked gothic fable—sculpted ivory masks, liquid white Soul vessel, high-contrast serif typography with subtle dark drop shadow over deep indigo-slate cave art.
- **Layering & Overlap:** HUD floats directly over the dark upper-left cave ceiling with crisp white-on-dark contrast; zero bounding boxes.
- **Observable Interaction Behavior:** Static frame; health/soul depletion and title fade-out are not observable in a still image.
- **Strengths & Trade-offs:** *Strength:* Subitizable discrete health icons (5 masks) are faster to read peripherally than a numeric `5/5` counter; single-corner anchoring minimizes eye travel. *Trade-off:* Omitting a boss health bar increases tension intentionally, but provides no progress feedback except boss stagger animations.
- **Transferable Spatial Principles:** For small integer resources (3–8 units), discrete iconic pips beat continuous bars or numbers for peripheral subitizing; consolidating all vitals into one corner protects 2D playfields.
- **Web Implementation Approaches:** Single top-left positioned Flex/Grid cluster with SVG/raster discrete icons and `aria-label` / `role="status"` live telemetry for screen readers.
- **Where Vaelis Helps:** Not needed for a single-corner HUD cluster.
- **Where Native CSS / Specialized Tech Is Better:** `position: fixed`, Flexbox alignment, SVG liquid-fill vessel, and accessible off-screen live status announcements.
- **Evidence Limitations:** Static frame does not show damaged/cracked mask states or title card entrance/exit animation.

### D17 — *God of War Ragnarök*: Boss Combat HUD (*Björn*)
- **Source URL:** `https://interfaceingame.com/screenshots/god-of-war-ragnarok-boss-hud/`
- **Category:** D. HUDs and Gameplay Overlays
- **Primary Player Activity:** Reading a close-quarters melee boss's segmented health phases and stun meter while tracking personal health and equipped weapon.
- **Information Hierarchy:** (1) Full-screen close over-the-shoulder combat frame; (2) Top-center `BJÖRN` title above a 5-segment golden boss health bar with a thin white stun gauge immediately beneath and Nordic carved endcaps; (3) Bottom-left minimal weapon crest (Leviathan Axe) paired with a short green health bar; (4) Tiny center-right white lock-on dot on the boss.
- **Dominant Spatial Relationships:** Symmetric top-center enemy anchor balanced by a compact bottom-left player anchor—leaving the entire right half and center completely open.
- **Persistent / Contextual / Transient Regions:** *Persistent (in boss fight):* top-center boss health/stun bars, bottom-left weapon + health bar. *Contextual:* white lock-on dot.
- **Alignment & Grouping:** Dual-bar stacking (health directly above stun) lets the player read both boss states in a single upward glance; 5 discrete segments break a long health pool into readable combat milestones.
- **Density & Negative Space:** Low density; minimal footprint even against high-contrast snow and dark fur.
- **Visual Identity:** Grounded Nordic craft—subtle metallic gold/emerald bars, carved stone endcaps, crisp uppercase sans-serif title with dark drop-shadow scrim over snowy pine trees.
- **Layering & Overlap:** Thin dark translucent backing frames the boss bars so bright snow behind the trees never washes out the gold fill or white stun gauge.
- **Observable Interaction Behavior:** Static frame; rage meter, runic cooldowns, and incoming-attack directional arrows are not shown in this early duel frame.
- **Strengths & Trade-offs:** *Strength:* Segmented boss bars communicate damage-per-hit impact far more clearly than an unsegmented bar; dark backing guarantees contrast over bright snow. *Trade-off:* Minimalist early-game HUD hides secondary combat resources until unlocked or triggered.
- **Transferable Spatial Principles:** Segment long progress/health bars into discrete chunks to improve perceived progress, and always place a dark translucent track behind bright meters over variable backgrounds.
- **Web Implementation Approaches:** CSS Grid 5-segment progress track (`grid-template-columns: repeat(5, 1fr); gap: 3px;`) inside a `position: fixed` top-center container with `role="progressbar"`.
- **Where Vaelis Helps:** Optional `.vl-grid[vl-cols="5"]` for segmented meter tracks; overall HUD anchoring is native CSS.
- **Where Native CSS / Specialized Tech Is Better:** `position: fixed` safe-area overlays, `backdrop-filter`/dark track scrims, and responsive scaling (`clamp()`).
- **Evidence Limitations:** Static frame captures an early-game duel before full runic/companion HUD modules appear.

---

## Category E: Maps, Navigation and Quest Journals

### E18 — *The Witcher 3: Wild Hunt*: Quest Journal
- **Source URL:** `https://interfaceingame.com/screenshots/the-witcher-3-wild-hunt-quests/`
- **Category:** E. Maps, Navigation and Quest Journals
- **Primary Player Activity:** Selecting a quest to track, checking current vs. completed objective steps, and reading narrative recap prose.
- **Information Hierarchy:** (1) Top persistent bar (`6/60` weight, `300` crowns, `QUESTS` title with `WORLD MAP` / `CHARACTER` sibling cues, `LEVEL 1` XP bar, `X` close); (2) Left column: collapsible category accordions (`MAIN QUESTS`, `COMPLETED`) with highlighted active quest card (`Lilac and Gooseberries / White Orchard`) and gold tracking diamond; (3) Center column: quest header banner + structured objective checklist (active objective bright white with compass diamond; completed steps dimmed with green checkmarks); (4) Right column: long-form narrative prose journal at comfortable ~50–60 ch reading measure with subtle parchment wax-seal art anchored bottom-right.
- **Dominant Spatial Relationships:** Three-column progressive reading flow (`Navigation List → Actionable Checklist → Narrative Context`), moving left-to-right from highest-frequency selection to deepest optional reading.
- **Persistent / Contextual / Transient Regions:** *Persistent:* top bar, left quest accordion list. *Contextual:* center objective checklist and right narrative prose update together on selection.
- **Alignment & Grouping:** Three distinct vertical bands separated by dark gutters and thin bronze hairlines; checklist icons align vertically to scan active vs. finished steps immediately.
- **Density & Negative Space:** Medium density; generous vertical breathing room beneath short lists and comfortable line-height (~1.45) on the right prose column.
- **Visual Identity:** Dark medieval chronicle—muted charcoal translucency, warm gold accents, crisp sans-serif body prose paired with uppercase condensed section headers.
- **Layering & Overlap:** Entire journal floats cleanly over a blurred dark landscape; decorative parchment letter sits subtly in the bottom-right corner behind the empty area beneath the text.
- **Observable Interaction Behavior:** Visible mouse cursor, collapsible accordion arrows (`▲`/`▼`), and `X` close button.
- **Strengths & Trade-offs:** *Strength:* Separating actionable checklist steps (center) from optional lore prose (right) means players can check their next objective in 1 second without scanning paragraphs! *Trade-off:* Three side-by-side columns require substantial horizontal width and must collapse into a 2-pane or drill-down flow on narrow screens.
- **Transferable Spatial Principles:** Never bury actionable next-step checklists inside narrative lore paragraphs—give objectives their own scannable column or top block, and preserve a readable ~50–65 ch measure for prose.
- **Web Implementation Approaches:** 3-column CSS Grid (`.vl-grid[vl-cols="12"]` with `4/4/4` or native `minmax(16rem, 1fr) minmax(16rem, 1fr) minmax(20rem, 1.3fr)`), with independent `overflow-y: auto` on the left list.
- **Where Vaelis Helps:** `.vl-container[container-type="wide"]` + `.vl-composition` + `.vl-grid[vl-cols="12"]` fits this 3-column list-checklist-prose layout cleanly!
- **Where Native CSS / Specialized Tech Is Better:** Independent list scrolling, accordion transitions, and tablet 2-column adaptation (merging checklist above prose in column 2).
- **Evidence Limitations:** Static frame shows a short early-game quest list (1 active quest) without long-list scrollbar or filter controls.

### E19 — *Horizon Forbidden West*: World Map & Filter Rail
- **Source URL:** `https://interfaceingame.com/screenshots/horizon-forbidden-west-map/`
- **Category:** E. Maps, Navigation and Quest Journals
- **Primary Player Activity:** Filtering 14 categories of world markers (`Machine Sites`, `Campfires`, `Settlements`, `Tallnecks`, etc.) while inspecting routes and fast-travel points on a 3D topographic map.
- **Information Hierarchy:** (1) Full-bleed high-detail topographic map canvas with bright amber route path and crisp white/cyan location icons; (2) Top persistent menu bar (`INVENTORY | SKILLS | MAP | QUESTS | NOTEBOOK`) + currency/level counters; (3) Left edge-anchored filter rail listing 14 marker categories with individual eye-visibility toggles (`Machine Sites` highlighted); (4) Bottom-left compass badge and bottom control legend (`Esc Close`, `R Toggle All Icons`, `Tab Toggle Icons`).
- **Dominant Spatial Relationships:** Full-viewport spatial canvas with a collapsible translucent left filter rail and minimal top/bottom HUD chrome.
- **Persistent / Contextual / Transient Regions:** *Persistent:* full-bleed map, top navigation bar, bottom legend. *Contextual/Toggleable:* left 14-item filter rail (`Tab Toggle Icons`).
- **Alignment & Grouping:** Left filter rail aligns `[Icon] [Category Label] [Eye Toggle]` cleanly down a narrow vertical column over a dark-to-transparent horizontal gradient scrim so map terrain fades gently behind the text.
- **Density & Negative Space:** High spatial density on the map itself, controlled cleanly by the toggleable filter rail so players can declutter the canvas on demand.
- **Visual Identity:** Tactical expedition cartography—warm gold route lines, cyan/white geometric pins, crisp sans-serif labels over a smooth dark edge gradient.
- **Layering & Overlap:** Smooth horizontal gradient scrim (`linear-gradient(to right, rgba(0,0,0,0.85), transparent)`) allows the filter rail to float directly over the live map without a harsh opaque box cutting off the terrain.
- **Observable Interaction Behavior:** Visible `R Toggle All Icons`, `Tab Toggle Icons`, `Esc Close`, `Q`/`E` top tabs, and eye-icon visibility toggles.
- **Strengths & Trade-offs:** *Strength:* Gradient-scrimmed floating filter rail maximizes visible map real estate while keeping 14 toggles readable; single-key `Toggle All` and `Toggle Rail` shortcuts respect power users. *Trade-off:* On touchscreens/mobile, a 14-row sidebar would consume too much map width and should become a slide-over bottom sheet or drawer.
- **Transferable Spatial Principles:** Over full-bleed interactive canvases (maps, graphs), use gradient-scrimmed collapsible filter rails on desktop and toggleable bottom sheets on narrow screens rather than permanent opaque sidebars.
- **Web Implementation Approaches:** Full-viewport Canvas/WebGL/Leaflet/Mapbox stage with a CSS-positioned collapsible `<aside>` filter rail (`linear-gradient` scrim) and bottom-sheet drawer on mobile.
- **Where Vaelis Helps:** Not needed for the full-bleed map canvas; optional `.vl-flow` inside a docked drawer.
- **Where Native CSS / Specialized Tech Is Better:** Canvas/SVG/WebGL map pan-zoom, `position: fixed` gradient scrims, and responsive drawer/sheet transitions.
- **Evidence Limitations:** Static frame does not show hovering a map pin, fast-travel confirmation, or zoom-level clustering.

### E20 — *Dragon Age: The Veilguard*: Local Multi-Floor Map (*Lighthouse*)
- **Source URL:** `https://interfaceingame.com/screenshots/dragon-age-the-veilguard-map/`
- **Category:** E. Maps, Navigation and Quest Journals
- **Primary Player Activity:** Orienting inside a multi-level hub location, switching vertical floor layers, checking discovery completion (`0% DISCOVERED`, `0/2` chests), and reviewing active quest objectives.
- **Information Hierarchy:** (1) Full-bleed stylized architectural floor plan centered on a dark astrolabe-etched violet canvas with glowing blue waypoint, green player arrow, and circular NPC portrait pins; (2) Top-center tab bar (`MAP`, `SKILLS`, `LIBRARY`) + sub-view indicator (`LOCAL ⌄`); (3) Top-left location telemetry (`LIGHTHOUSE`, `0% DISCOVERED`, `0/2` chests, `Courtyard`) stacked above a visual **3-tier isometric floor-level switcher** (`Map Level: 2 (Current)`); (4) Top-right floating active quest tracker (`SHADOWS OF ANCIENT ARLATHAN`, 3 bulleted objectives); (5) Bottom-left circular `F JOURNAL` shortcut emblem and bottom-center control bar (`ZOOM IN/OUT`, `T LEGEND`, `H CENTER ON PLAYER`, `G CYCLE QUEST OBJECTIVES`, `Esc BACK`).
- **Dominant Spatial Relationships:** Full-bleed spatial canvas with four lightweight corner/edge HUD clusters (location + floor switcher top-left, active quest top-right, journal button bottom-left, navigation actions bottom-center).
- **Persistent / Contextual / Transient Regions:** *Persistent:* top tabs, floor switcher, quest tracker, bottom control bar. *Transient:* right-center onboarding callout (`Press F to open the journal and track a quest.`).
- **Alignment & Grouping:** Vertical elevation is represented *spatially* via stacked isometric diamond planes on the left (`▲`/`▼`) rather than a plain text dropdown, making multi-floor navigation intuitive at a glance.
- **Density & Negative Space:** Medium density; generous dark violet astrolabe space around the floor plan ensures every corner HUD cluster sits in clean negative space with zero collision.
- **Visual Identity:** Celestial fantasy cartography—warm parchment floor-plan texture on deep plum-indigo cosmos, diamond astrolabe hairlines, luminous cyan/violet waypoints.
- **Layering & Overlap:** Onboarding prompt floats over the right floor edge with a glowing anchor node; NPC portrait pins sit directly on map rooms.
- **Observable Interaction Behavior:** Visible `▲`/`▼` floor controls, `F JOURNAL`, `T LEGEND`, `H CENTER ON PLAYER`, `G CYCLE QUEST OBJECTIVES`, scroll zoom.
- **Strengths & Trade-offs:** *Strength:* Keeps active quest objectives visible right on the map screen (eliminating map ↔ journal ping-pong), and uses a visual stacked-plane floor switcher. *Trade-off:* Four corner clusters require careful collision avoidance when the user pans the map or shrinks the viewport.
- **Transferable Spatial Principles:** Co-locating a compact active-objective summary on the map eliminates context switching; visual layer-stack controls outperform text-only dropdowns for multi-level spatial data.
- **Web Implementation Approaches:** Full-viewport SVG/Canvas floor-plan stage with 4 safe-area positioned overlay clusters and a collapsible top/bottom toolbar on narrow screens.
- **Where Vaelis Helps:** Minimal—primarily native CSS positioning + SVG/Canvas rendering.
- **Where Native CSS / Specialized Tech Is Better:** Full-bleed pan/zoom canvas, isometric SVG floor-stack widget, and corner-anchored HUD overlays.
- **Evidence Limitations:** Static frame does not show toggling `T LEGEND` or switching between `LOCAL` and world-map scales.

### E21 — *Honkai: Star Rail*: Mission / Quest Log
- **Source URL:** `https://interfaceingame.com/screenshots/honkai-star-rail-quest-log/`
- **Category:** E. Maps, Navigation and Quest Journals
- **Primary Player Activity:** Reviewing active missions across category filters, checking quest summary and reward previews, and toggling active navigation tracking.
- **Information Hierarchy:** (1) Top bar: left context (`Missions / All Missions`), centered 5-icon category filter strip with large bright active circle, top-right `X` close; (2) Left narrow column: stacked mission cards grouped under `Trailblaze Mission` with stark white-inverted active selection (`Lingering Shadows`) and gold left accent; (3) Right spacious detail pane: location subtitle (`Herta Space Station - Supply Zone`), large bold title, single-line active objective bar (`• Reach the railway platform as quickly as possible`), short 3-line narrative summary, bottom `Rewards Preview` row of 4 square rarity-colored item tiles with numeric counts, and prominent bottom-right white pill CTA (`Stop Navigation`).
- **Dominant Spatial Relationships:** Clean 2-pane asymmetric list-detail split (`~28% List Rail | ~72% Detail & Rewards Stage`) designed for cross-platform PC + mobile touch legibility.
- **Persistent / Contextual / Transient Regions:** *Persistent:* top category tabs, close button, left mission list. *Contextual:* right detail pane, rewards row, and `Stop Navigation` / `Navigate` primary CTA.
- **Alignment & Grouping:** Clear vertical flow inside the right pane: Objective → Context Prose → Horizontal Divider → Rewards Strip → Primary Action anchored bottom-right.
- **Density & Negative Space:** Low–Medium density; generous dark blurred space and large touch-friendly targets reflect its multi-platform (PC + mobile + console) heritage.
- **Visual Identity:** Crisp modern sci-fi elegance—frosted blurred background, stark white/charcoal active contrast, warm gold mission accents, and clean geometric sans-serif typography.
- **Layering & Overlap:** Entire UI floats over a heavily Gaussian-blurred live game scene (`backdrop-filter: blur()` aesthetic), giving depth without visual noise.
- **Observable Interaction Behavior:** Visible 5-icon top filter tabs, selectable mission cards, and prominent `Stop Navigation` toggle pill.
- **Strengths & Trade-offs:** *Strength:* Effortlessly readable on both 27-inch monitors and 6-inch phones; unmistakable active selection and primary CTA; rewards are scannable at a glance. *Trade-off:* Only 1–2 quests fit on screen when cards are tall, requiring scrolling for players with dozens of side quests.
- **Transferable Spatial Principles:** Designing list-detail layouts with generous touch targets, a single prominent primary CTA anchored bottom-right, and a horizontal reward strip translates directly to responsive web/mobile UIs.
- **Web Implementation Approaches:** Native 2-track CSS Grid (`minmax(16rem, 22rem) minmax(0, 1fr)`) or `.vl-grid[vl-cols="12"]` (`4/8`), with Flexbox horizontal reward strip and drill-down view on phones.
- **Where Vaelis Helps:** `.vl-container[container-type="wide"]`, `.vl-grid[vl-cols="12"]` (`4/8` or `3/9`), and `.vl-flow` for vertical detail rhythm.
- **Where Native CSS / Specialized Tech Is Better:** `backdrop-filter: blur()`, sticky bottom CTA on mobile, and touch-friendly drill-down navigation.
- **Evidence Limitations:** Static frame does not show long-list scrolling, mobile phone layout adjustments, or reward item tooltips.

---

## Category F: Expressive Menus and Artistic Interfaces

### F22 — *NieR:Automata*: Skills — Plug-in Chips Menu
- **Source URL:** `https://interfaceingame.com/screenshots/nierautomata-skills-chips/`
- **Category:** F. Expressive Menus and Artistic Interfaces
- **Primary Player Activity:** Equipping modular Plug-in Chips within a finite 128-unit memory budget while auditing live character combat stats.
- **Information Hierarchy:** (1) Top full-width horizontal navigation strip (`MAP`, `QUESTS`, `ITEMS`, `WEAPONS`, `SKILLS` active, `INTEL`, `SYSTEM`) bordered by a decorative dotted hairline pattern; (2) Section heading (`SKILLS - Plug-in Chips: Set Type A: Defense`) paired with right-aligned `Storage Used : 113/128`; (3) Three-column workspace: Left = scrollable chip list with bracketed memory costs (`[14]`) and stark dark-brown inverted active row (`Melee Defense +6 ◆`); Center = **proportional vertical memory gauge** where each equipped chip renders as a horizontal band scaled to its memory cost, with the currently focused chip jutting outward to the left; Right = compact `Status` card (`2B Lv: 52`, Funds, EXP, HP bar, Light/Heavy/Ranged Attack with `+bonus`, Defense, `NO ERROR`); (4) Bottom full-width single-line effect description bar (`Reduce melee damage taken by 30%.`) + right-aligned key prompts.
- **Dominant Spatial Relationships:** Asymmetric 3-column diegetic workstation (`List | Visual Capacity Bar | Status Table`) unified by a top tab bar and a bottom inspector strip.
- **Persistent / Contextual / Transient Regions:** *Persistent:* top tabs, storage counter, chip list, memory bar, status panel, bottom key prompts. *Contextual:* bottom description strip and protruding memory-bar slice update with focused chip.
- **Alignment & Grouping:** Architectural grid rigor—every panel uses identical thin 1px borders, muted beige paper fills, and right-aligned tabular numbers.
- **Density & Negative Space:** Medium density; generous warm beige negative space with subtle diagonal topographic lines keeps the monochrome palette calm and razor-sharp.
- **Visual Identity:** Iconic diegetic android-OS minimalism—warm khaki/parchment `#C8C2AA` surface, deep charcoal-olive `#4A463B` ink, geometric sans-serif typography, square bullet motifs, and zero neon or skeuomorphic chrome.
- **Layering & Overlap:** The selected chip band in the center memory gauge intentionally breaks horizontally outside its frame border with a tiny pointer arrow, visually linking the list selection to its physical memory footprint!
- **Observable Interaction Behavior:** Visible `Sort: Equipped`, `W S Select`, `Enter Confirm`, `Esc Back`, and a scrollbar thumb in the left list.
- **Strengths & Trade-offs:** *Strength:* Extraordinary fusion of artistic identity and functional clarity—the visual proportional memory bar turns an abstract capacity number (`113/128`) into an immediate spatial diagram. *Trade-off:* Monochrome beige-on-dark contrast is stylish but requires careful luminance checking for low-vision users.
- **Transferable Spatial Principles:** Visualizing resource budgets spatially (proportional stacked bar synchronized with list focus) communicates capacity constraints faster than numbers alone; disciplined typography and hairlines can create unmistakable artistic identity without heavy ornament.
- **Web Implementation Approaches:** CSS Grid 3-column layout (`minmax(18rem, 1.2fr) minmax(8rem, 0.7fr) minmax(17rem, 1.1fr)`) with Flexbox/CSS-height proportional bands for the memory bar and a full-width bottom status bar.
- **Where Vaelis Helps:** `.vl-container[container-type="wide"]` and `.vl-grid[vl-cols="12"]` (`5/2/5` or `4/3/5`) for the macro 3-column structure.
- **Where Native CSS / Specialized Tech Is Better:** Proportional height bands, protruding active-band transform/margin breakout, repeating geometric border patterns, and monochrome theme tokens.
- **Evidence Limitations:** Static frame does not show equipping/unequipping animation, chip-fusion subscreens, or stat-delta preview highlights.

### F23 — *Splatoon 2*: Clothing Shop (*Ye Olde Cloth Shoppe*)
- **Source URL:** `https://interfaceingame.com/screenshots/splatoon-2-cloth-shop/`
- **Category:** F. Expressive Menus and Artistic Interfaces
- **Primary Player Activity:** Browsing daily apparel items, reading shopkeeper dialogue, and checking coin balance inside a diegetic storefront.
- **Information Hierarchy:** (1) Full-bleed live 3D shop interior with NPC shopkeeper (`Jelfonzo`) left and player Inkling right; (2) Top-center tilted teal/black streetwear banner (`Ye Olde Cloth Shoppe / Clothing`) + top-right coin counter (`0032171`); (3) Center rounded speech bubble (`Jelfonzo`) with bold white/orange copy and `A` advance badge; (4) Bottom curved teal wave band hosting a 6-item horizontal clothing card row with coat-hanger tabs and bold coin price pills (`400`–`1200`).
- **Dominant Spatial Relationships:** Live 3D storefront flanked by non-rectangular top signage and a bottom 6-card shopping shelf, with centered conversational overlay.
- **Persistent / Contextual / Transient Regions:** *Persistent:* top shop banner, coin counter, bottom 6-card gear shelf. *Transient:* center dialogue speech bubble.
- **Alignment & Grouping:** Despite exuberant tilted banners and organic wave masks, the 6 purchasable gear cards along the bottom sit on a **strictly horizontal, evenly spaced baseline** so prices and thumbnails scan effortlessly.
- **Density & Negative Space:** Low–Medium density; large playful typography and chunky cards work cleanly on handheld Switch screens and living-room TVs.
- **Visual Identity:** High-energy Tokyo streetwear / screen-print pop—angled geometric tape banners, liquid wave silhouettes, chunky rounded display typography, high-saturation teal/lime/orange accents against charcoal speech bubbles.
- **Layering & Overlap:** Coat-hanger hooks break upward across the curved teal wave edge; speech bubble overlaps cleanly between both characters without blocking either face.
- **Observable Interaction Behavior:** Visible `A` prompt on speech bubble; item selection/try-on preview not shown in this offline-dialogue frame.
- **Strengths & Trade-offs:** *Strength:* Proves that expressive non-rectangular framing (waves, tilted signage) and rock-solid usability coexist when interactive grids/prices stay strictly aligned and high-contrast. *Trade-off:* Heavy visual personality is genre-specific and limits how many items can be displayed simultaneously (6 items per shelf).
- **Transferable Spatial Principles:** Keep expressive geometry (rotations, organic masks, decorative overhangs) on framing chrome and headers while keeping repeatable interactive data (prices, item grids) strictly aligned on a clean baseline.
- **Web Implementation Approaches:** CSS `transform: rotate()` for signage, CSS `clip-path` / SVG wave masks for edge framing, and `.vl-grid[vl-cols="6"]` (collapsing to 3×2 or horizontal scroll on mobile) for the bottom item shelf.
- **Where Vaelis Helps:** `.vl-grid[vl-cols="6"]` (or `.vl-flex-grid`) for the even 6-card item shelf along the bottom.
- **Where Native CSS / Specialized Tech Is Better:** Angled banner transforms, wave masks, speech bubble positioning over the 3D/illustrated scene, and responsive horizontal-scroll shelf.
- **Evidence Limitations:** Static frame captures the offline-notice dialogue rather than active item try-on and stat comparison.

### F24 — *Hades*: Boons of Aphrodite Selection
- **Source URL:** `https://interfaceingame.com/screenshots/hades-boons-of-aphrodite/`
- **Category:** F. Expressive Menus and Artistic Interfaces
- **Primary Player Activity:** Rapidly comparing 3 mutually exclusive combat upgrades (Boons) mid-run and picking one to immediately resume action.
- **Information Hierarchy:** (1) Full-screen dimmed gameplay backdrop with active run boons faintly visible on the far-left edge; (2) Top wide ornate header banner (`BOONS OF APHRODITE` + flavor subtitle); (3) Dramatic left-side overlapping portrait of Zagreus holding Aphrodite's glowing pink heart, breaking boldly out of the left Greek-key modal border; (4) Center-right modal container (`CHOOSE ONE:`) holding 3 identical full-width horizontal choice cards (`CRUSH SHOT`, `EMPTY INSIDE`, `BROKEN RESOLVE`), each pairing a large diamond icon, bold title, concise 1-line effect, and right-aligned bright green numeric modifier (`90`, `+5 Sec.`, `+10%`).
- **Dominant Spatial Relationships:** Overlapping character-art modal (`Left Breakout Illustration | Right 3-Card Vertical Comparison Stack`).
- **Persistent / Contextual / Transient Regions:** *Transient modal* layered directly over paused live gameplay; bottom-left health/death-defiance indicators remain faintly visible for context while deciding.
- **Alignment & Grouping:** Vertical stacking of 3 identical horizontal cards enables effortless top-to-bottom comparison of effects and right-aligned green numbers—dramatically faster to scan than 3 narrow vertical columns with wrapped prose.
- **Density & Negative Space:** Medium density; huge visual drama on the left, razor-sharp scannability on the right.
- **Visual Identity:** Mythic Greek comic-book illustration—high-contrast ink shadows, magenta/gold accents, geometric Greek-key borders, crisp sans-serif body text with bold keyword highlights (`Cast`, `Weak`).
- **Layering & Overlap:** Zagreus's arm, head, and glowing heart purposefully cross over the top and left modal frames, creating unforgettable depth while never touching a single word of the 3 choice cards.
- **Observable Interaction Behavior:** 3 selectable choice cards; hover/focus glow and selection confirmation animation not visible in still frame.
- **Strengths & Trade-offs:** *Strength:* Keeps mid-run decision-making under 3 seconds while delivering massive narrative/artistic delight; leaving player health visible at bottom-left aids tactical choice. *Trade-off:* Breakout character art requires careful responsive clipping/repositioning on narrow mobile viewports so it doesn't crowd the 3 cards.
- **Transferable Spatial Principles:** For comparing 3–4 short text-and-stat choices, **horizontal stacked rows** preserve readable line length and align numeric deltas vertically far better than narrow side-by-side cards; intentional art breakout works best when strictly quarantined outside the text/interactive zone.
- **Web Implementation Approaches:** `<dialog>` / modal overlay with CSS Grid (`minmax(0, 1fr)` card stack + `position: absolute` or overlapping grid track for the left character artwork) and Flexbox/Grid inside each choice row.
- **Where Vaelis Helps:** `.vl-container[container-type="default"]` + `.vl-flow` for the 3-card stack.
- **Where Native CSS / Specialized Tech Is Better:** Native `<dialog>`, intentional grid-track overlap for the breakout illustration, and responsive hiding/shrinking of the portrait on phones.
- **Evidence Limitations:** Static frame does not show hover/focus highlight state or replacement-boon comparison deltas.

### F25 — *Devil May Cry 5*: Main Menu
- **Source URL:** `https://interfaceingame.com/screenshots/devil-may-cry-5-main-menu/`
- **Category:** F. Expressive Menus and Artistic Interfaces
- **Primary Player Activity:** Launching or resuming the game from a dramatic title screen with zero clutter.
- **Information Hierarchy:** (1) Full-bleed atmospheric 3D key art (Nero from behind, shattered city, glowing neon-teal/crimson demon wings framing the metallic `Devil May Cry 5` logo); (2) Centered vertical 4-item navigation stack (`NEW GAME`, `OPTIONS`, `HISTORY OF DMC`, `EXIT`) anchored directly over the character's lower silhouette; (3) Full-viewport-width translucent teal selection ribbon cutting edge-to-edge across the active item (`NEW GAME`); (4) Bottom-center single-line contextual helper (`Start a new game from the beginning.`) + copyright line.
- **Dominant Spatial Relationships:** Strict central vertical axis intersected by one dramatic full-bleed horizontal active-state band.
- **Persistent / Contextual / Transient Regions:** *Persistent:* key art, logo, 4 menu items, copyright. *Contextual:* full-width teal ribbon and bottom helper line move/update with vertical focus.
- **Alignment & Grouping:** Pure symmetric center alignment; every element sits cleanly along the vertical spine.
- **Density & Negative Space:** Ultra-Low density—maximum atmospheric mood and zero cognitive load.
- **Visual Identity:** Stylized dark urban fantasy—distressed metallic display logotype, condensed gothic-sans menu font, electric cyan/crimson contrast against desaturated blue-grey ruins.
- **Layering & Overlap:** The edge-to-edge translucent teal ribbon spans 100% of the viewport width behind `NEW GAME`, guaranteeing unmistakable focus state even over busy rubble/clothing textures!
- **Observable Interaction Behavior:** Active focus on `NEW GAME` with contextual description at bottom; keyboard/controller vertical traversal implied.
- **Strengths & Trade-offs:** *Strength:* An edge-to-edge translucent highlight ribbon solves both artistic drama and contrast accessibility simultaneously over complex background photography/3D art. *Trade-off:* Only viable for short, single-axis top-level menus (4–6 options).
- **Transferable Spatial Principles:** A full-bleed translucent focus band across a centered vertical menu delivers high-contrast focus visibility over busy hero art without trapping the menu inside an opaque box.
- **Web Implementation Approaches:** Full-viewport CSS Grid (`place-items: center`) with `width: 100%` active menu button band (`background: rgba(0, 120, 145, 0.72)`) and `aria-describedby` linked to the bottom helper line.
- **Where Vaelis Helps:** Minimal—native Flexbox/Grid centering is trivial and exact.
- **Where Native CSS / Specialized Tech Is Better:** Full-viewport hero layering, full-bleed focus ribbon transitions, and responsive typography (`clamp()`).
- **Evidence Limitations:** Static frame does not show ribbon slide transitions or background camera parallax.

---

## Category G: Dense Tactical and Management Interfaces

### G26 — *Stellaris*: Planet Summary Workspace
- **Source URL:** `https://interfaceingame.com/screenshots/stellaris-planet-summary/`
- **Category:** G. Dense Tactical & Management Interfaces
- **Primary Player Activity:** Auditing a planet's districts, buildings, population, stability, governor, and resource output while keeping the live 3D solar system visible.
- **Information Hierarchy:** (1) Full-width compact top empire telemetry bar (14+ resource counters with net `+N` rates on left; date `2200.04.29 / Normal speed` controls on right); (2) Far-left vertical icon toolbar (slim edge rail); (3) Left-docked multi-tab `Jehet Prime` Planet Summary window (`Planet Summary | Population | Armies | Corporate`) containing planet illustration, stability/pop stats + `Decisions`/`Resette` buttons, `Districts` 4-column color-coded pip grid, `Buildings` 4×4 slot grid (locked slots show unlock pop thresholds `25/40/45/60/65`), `Governor` portrait, and `Planet Production` multi-icon summary; (4) Nested dark hover tooltip (`Research Labs`) breaking down upkeep, jobs, and base production; (5) Center unobstructed 3D planet view (`Jehet Prime`); (6) Top-right dismissible tutorial advisor card; (7) Bottom-center system nameplate + bottom-right map-mode micro-controls.
- **Dominant Spatial Relationships:** Docked left management cockpit (~34% width) + thin top telemetry ribbon + open live 3D viewport (~66%) so spatial world context stays visible during dense economic management.
- **Persistent / Contextual / Transient Regions:** *Persistent:* top empire resource bar, far-left edge rail, bottom system/map bar. *Contextual:* docked `Planet Summary` window. *Transient:* `Research Labs` hover tooltip and dismissible advisor card.
- **Alignment & Grouping:** Nested micro-grids inside the docked window (`Districts` 4-col, `Buildings` 4×4, `Stability` 2×3) pack ~40 data points into ~650px width while keeping related controls grouped under clear subheadings.
- **Density & Negative Space:** Very High density inside the docked window, balanced by deep-space openness in the central 3D viewport.
- **Visual Identity:** Hard sci-fi grand strategy—deep slate-teal translucent panels, crisp emerald borders, color-coded micro-icons (green food, red minerals, blue physics), compact sans-serif numerals.
- **Layering & Overlap:** Hover tooltip overlaps the `Build Queue` area cleanly with a sharp dark opaque card; multiple independent windows can dock along screen edges over the 3D galaxy.
- **Observable Interaction Behavior:** Visible mouse cursor hovering `Research Labs`, bottom tabs (`Planet Summary | Population | Armies | Corporate`), `Decisions`/`Resettle` actions, and top-right speed controls.
- **Strengths & Trade-offs:** *Strength:* Exceptional information density for desktop mouse+keyboard power users; keeping the planet visible in 3D grounds abstract tables in the game world. *Trade-off:* Tiny icon/text sizes (`10–12px` equivalents) and hover-dependent tooltips are hostile to touchscreens, living-room viewing distances, and narrow viewports.
- **Transferable Spatial Principles:** Keep persistent global telemetry in a compact top strip and dock deep management windows to one edge over the primary workspace; on web/mobile, convert dense hover tooltips into tap-to-inspect drawers and enforce minimum readable font sizes (XAG 101).
- **Web Implementation Approaches:** CSS Grid application shell (`grid-template-rows: auto 1fr auto`) with an independently scrollable docked drawer (`minmax(24rem, 38rem)`), internal CSS micro-grids, and Canvas/WebGL main viewport.
- **Where Vaelis Helps:** Internal `.vl-grid[vl-cols="4"]` for Districts/Buildings slots inside the docked drawer.
- **Where Native CSS / Specialized Tech Is Better:** Full-viewport fixed app shell, floating/docked window layering, compact telemetry ribbons, and responsive drawer/tab collapse.
- **Evidence Limitations:** Static frame does not show multi-window stacking, right-side Outliner (collapsed/absent in tutorial state), or UI scaling settings.

### G27 — *Sid Meier's Civilization VI*: City Production & Strategic HUD
- **Source URL:** `https://interfaceingame.com/screenshots/sid-meiers-civilization-vi-choose-production/`
- **Category:** G. Dense Tactical & Management Interfaces
- **Primary Player Activity:** Selecting the next unit, building, or district to produce in a city (`Xi'an`) while inspecting surrounding hex tiles, yields, and active research.
- **Information Hierarchy:** (1) Thin persistent top empire bar (Science `+2.8`, Culture `+1.4`, Faith `0`, Gold `15 +5.2`, `Reports`, `TURN 2 / 3940 BC`, clock, help/menu); (2) Full-bleed live hex map centered on `Xi'an` with clear dashed territory borders and floating city nameplate; (3) Top-left collapsible `WORLD TRACKER` showing active Tech (`Mining`, 5 turns) and Civic (`Code Of Laws`, 9 turns); (4) Right-docked full-height `CHOOSE PRODUCTION` drawer with 3 top mode tabs (`Production | Purchase | Purchase`), active queue banner (`BUILDER 5/33`), collapsible sections (`DISTRICTS AND BUILDINGS`, `UNITS`), right-aligned turn counts (`11`, `4`, `5`), and a high-contrast light parchment hover tooltip (`WARRIOR` stats/cost); (5) Bottom-left minimap + map toggles; (6) Bottom-right city summary wheel (`Xi'an`, buildings/amenities/housing, `4 TURNS UNTIL GROWTH`).
- **Dominant Spatial Relationships:** Live interactive map framed by four edge-anchored strategy widgets (`Top Bar`, `Top-Left Tracker`, `Bottom-Left Minimap`, `Right Full-Height Production Drawer`).
- **Persistent / Contextual / Transient Regions:** *Persistent:* top empire bar, world tracker, minimap. *Contextual:* right `CHOOSE PRODUCTION` drawer and bottom-right city summary appear when a city is selected. *Transient:* light parchment `WARRIOR` hover tooltip.
- **Alignment & Grouping:** Right drawer uses crisp full-width rows with left icon, bold label, and right-aligned turn duration (`5 ⏱`), making build-time comparison effortless; high-contrast parchment tooltip immediately separates transient detail from the dark navy drawer.
- **Density & Negative Space:** High density across 4 perimeter modules, yet the central ~65% of the viewport remains open to inspect surrounding terrain and resources.
- **Visual Identity:** Illustrated maritime-cartography strategy—parchment fog-of-war with sea-monster ink art, deep royal-blue/gold beveled panels, crisp sans-serif telemetry, and high-contrast light tooltips.
- **Layering & Overlap:** Right drawer slides cleanly over the right map edge; parchment tooltip floats left of the cursor without obscuring the hovered row's name or icon.
- **Observable Interaction Behavior:** Visible cursor hovering `Warrior`, 3 drawer mode tabs (`Production` / Gold Purchase / Faith Purchase), `X` close on drawer, and minimap filter buttons.
- **Strengths & Trade-offs:** *Strength:* High-contrast dark-drawer + light-tooltip polarity makes hover details pop instantaneously; docking production on the right keeps the selected city centered in view. *Trade-off:* Right drawer plus bottom-right city panel can crowd horizontally on narrow displays (`<= 1024px`).
- **Transferable Spatial Principles:** Use a contextual slide-in right drawer for list-heavy selection tasks over a live spatial canvas, and invert surface polarity (or add strong border contrast) on transient inspection tooltips so they never blend into the drawer beneath.
- **Web Implementation Approaches:** Full-viewport CSS Grid/positioned shell with a slide-in right `<aside>` (`width: clamp(19rem, 24vw, 24rem)`, `overflow-y: auto`) that transforms into a bottom sheet on tablets/mobile.
- **Where Vaelis Helps:** Minimal—primarily native CSS app-shell positioning and scrollable drawer flex/grid rows.
- **Where Native CSS / Specialized Tech Is Better:** Edge-anchored strategy HUDs, slide-in drawers, high-contrast popovers, and Canvas/WebGL hex map rendering.
- **Evidence Limitations:** Static frame does not show multi-item production queues or console/touch adaptations.

### G28 — *XCOM 2*: Tactical Fire Weapon Overlay
- **Source URL:** `https://interfaceingame.com/screenshots/xcom-2-fire-weapon/`
- **Category:** G. Dense Tactical & Management Interfaces
- **Primary Player Activity:** Evaluating exact hit probability (`85%`), crit probability (`50%`), expected damage (`3-5`), and modifier breakdowns before confirming a high-stakes tactical shot.
- **Information Hierarchy:** (1) Dramatic over-the-shoulder 3D framing linking shooter (left) to alien Sectoid target (center) with diegetic targeting reticle (`85%`) and top-center segmented enemy health bar + flanking shield badge; (2) Top-right urgent mission timer (`Converter Overload: 3 Turns until destroyed`) + evacuate icon; (3) Bottom-center symmetrical **tactical confirmation dock**: prominent `>> Fire Weapon <<` primary button at top, `HIT 85% | DAMAGE: 3-5 | CRIT 50%` big summary row in middle, 6 numbered ability icons (`1–6`) at bottom, flanked symmetrically by left `HIT` breakdown (`AIM +65%`, `WEAPON RANGE +20%`) and right `CRIT` breakdown (`FLANKING TARGET +50%`); (4) Bottom-left soldier name (`Moon Lee`) and bottom-right weapon/ammo pips.
- **Dominant Spatial Relationships:** Centered bottom command dock + world-anchored target reticle + top-right turn-pressure alert—keeping the entire firing line visually dramatic and legible.
- **Persistent / Contextual / Transient Regions:** *Persistent:* mission timer, bottom ability bar, soldier/ammo corner badges. *Contextual:* `>> Fire Weapon <<` confirmation header, `HIT/CRIT` modifier wings, and target reticle appear during aiming.
- **Alignment & Grouping:** Brilliant symmetrical math disclosure: big summary percentages (`85%` left, `3-5` center, `50%` right) sit directly adjacent to their itemized left (`HIT`) and right (`CRIT`) modifier wings, so the player sees *both* the total and *why* it equals that total in one horizontal sweep.
- **Density & Negative Space:** Medium–High density—high tactical precision concentrated cleanly into the lower 20% of the viewport so 80% remains cinematic battlefield.
- **Visual Identity:** Tactical sci-fi resistance—sharp translucent dark-slate HUD, glowing cyan/green damage accents, crimson urgency alerts, tabular monospace/sans math.
- **Layering & Overlap:** Target reticle and `85%` badge float directly in 3D world space over the Sectoid's head, duplicated at the bottom dock so eyes never lose the odds regardless of where they look.
- **Observable Interaction Behavior:** Visible `>> Fire Weapon <<` confirmation trigger, `1–6` ability hotkeys, and target-cycling arrows (`<` / `>`) beside the dock.
- **Strengths & Trade-offs:** *Strength:* Textbook decision-support UI—unifying summary odds, itemized positive/negative modifiers, expected damage range, and confirm CTA into one scannable bottom dock eliminates guesswork. *Trade-off:* Flanking left/right breakdown wings make the bottom dock wide (~65% of screen), requiring vertical stacking or toggleable breakdown drawers on mobile widths.
- **Transferable Spatial Principles:** Whenever an action has probabilistic or multi-factor outcomes, present the headline total directly beside a concise itemized breakdown (`+65%`, `+20%`) so users trust the system and understand cause-and-effect.
- **Web Implementation Approaches:** Bottom-anchored 3-column CSS Grid (`minmax(12rem, 15rem) minmax(18rem, 24rem) minmax(12rem, 15rem)`) with `tabular-nums`, collapsing wings into an expandable accordion above the CTA on phones.
- **Where Vaelis Helps:** `.vl-container` + `.vl-grid[vl-cols="12"]` (`3/6/3` or native asymmetric tracks) for the 3-part tactical dock.
- **Where Native CSS / Specialized Tech Is Better:** Bottom-viewport fixed docking, world-space SVG targeting reticle, and mobile collapsible breakdown wings.
- **Evidence Limitations:** Static frame does not show cycling targets, negative cover penalties, or shot execution camera cuts.

### G29 — *Frostpunk*: Book of Laws (*Adaptation*)
- **Source URL:** `https://interfaceingame.com/screenshots/frostpunk-book-of-laws/`
- **Category:** G. Dense Tactical & Management Interfaces
- **Primary Player Activity:** Reviewing signed moral/survival policies and evaluating mutually exclusive or sequential policy branches in a radial governance tree.
- **Information Hierarchy:** (1) Top-left `GO BACK` pill + large subtle serif title (`Adaptation / Book of Laws`) and top-right `X CLOSE` pill; (2) Full-bleed dark frosted-ink canvas with a central heraldic emblem (`ADAPTATION`); (3) Radial star-graph of 6 policy branches radiating outward from center (`Emergency Shift → Extended Shift`, `Child Shelters → Medic Apprentices`, `Cemetery → Ceremonial Funerals`, `Radical Treatment → Overcrowding`, `Soup`, `Fighting Arena → Public House → Moonshine / Duelling Law`); (4) Clear multi-channel node states: signed laws glow cyan with ornate filigree and yellow `SIGNED` tags; available next laws (`Extended Shift`, `House of Pleasure`) appear as crisp uncolored line art; locked/unavailable laws (`Child Labour - All Jobs`) fade into low-contrast dark silhouettes.
- **Dominant Spatial Relationships:** Full-viewport radial hub-and-spoke decision graph with minimal top-edge exit controls.
- **Persistent / Contextual / Transient Regions:** *Persistent:* `GO BACK`, title, `CLOSE`, radial policy graph. *Contextual (not open in frame):* law-signing modal detailing Hope/Discontent consequences.
- **Alignment & Grouping:** Radial symmetry naturally separates 6 independent policy domains (Labor, Children, Dead, Healthcare, Food, Morale) while linear spokes clearly show escalation from mild to extreme laws.
- **Density & Negative Space:** Medium density; generous dark frosted-ash canvas prevents branches from colliding and reinforces the bleak moral weight of each choice.
- **Visual Identity:** Victorian steampunk-frost gravitas—engraved filigree frames, frosted ink-splatter vignette, refined serif display typography, glowing ice-cyan active states, and warm amber `SIGNED` badges.
- **Layering & Overlap:** Connecting lines layer cleanly beneath circular medallions; `SIGNED` text badges sit consistently below each signed node so state is readable without relying on cyan color alone!
- **Observable Interaction Behavior:** Visible `GO BACK` and `CLOSE` buttons; clicking an available node opens its policy consequence sheet (not visible in still frame).
- **Strengths & Trade-offs:** *Strength:* Multi-channel state encoding (glow + ornate filigree + explicit `SIGNED` text badge vs. clean wireframe vs. faded silhouette) is an exemplary accessibility and clarity model. *Trade-off:* Radial coordinate graphs become cramped on small portrait mobile screens unless converted into a tabbed/collapsible branch list or pannable SVG viewport.
- **Transferable Spatial Principles:** Encode node progression states across at least 3 channels (shape/ornament, contrast/luminance, and explicit text label like `SIGNED`) so unlocked, available, and locked states are unmistakable without color alone.
- **Web Implementation Approaches:** Responsive SVG radial graph with interactive `<button>`/focusable `<g>` nodes and a `<dialog>` inspection sheet; provide a structured accordion/list fallback on narrow viewports (`< 48rem`).
- **Where Vaelis Helps:** Only for the structured mobile fallback list (`.vl-grid` / `.vl-flow`); the radial graph itself is SVG/Canvas.
- **Where Native CSS / Specialized Tech Is Better:** SVG radial coordinates and connecting spokes, pan/zoom viewport, ornate borders, and `<dialog>` policy sheets.
- **Evidence Limitations:** Static frame does not show the `Sign Law` consequence modal or pan/zoom behavior.
