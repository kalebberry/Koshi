# Individual Interface Studies — Part 1 (Categories A, B, C)

All 13 studies below are based on **direct visual inspection** of the linked `interfaceingame.com` 1920×1080 screenshots on `2026-12-17`. Static frames reveal visual composition, grouping, hierarchy, and visible key prompts; unobserved dynamic interactions (hover flyouts, scroll inertia, transitions) are explicitly flagged under *Evidence Limitations*.

---

## Category A: Inventory and Equipment

### A01 — *Destiny 2*: Character / Loadout
- **Source URL:** `https://interfaceingame.com/screenshots/destiny-2-character/`
- **Category:** A. Inventory and Equipment
- **Primary Player Activity:** Reviewing equipped Guardian gear, overall Power level, and core combat stats at a glance before swapping items.
- **Information Hierarchy:** (1) Full-height 3D Guardian centered in open space; (2) Flanking square gear-slot columns (Subclass + 3 Weapons + Ghost on left; 5 Armor slots + Clan Banner on right); (3) Cyan `POWER 17` figure and 3-icon stat summary tucked beside the armor rail; (4) Top horizontal navigation (`CLAN`, `COLLECTIONS`, `TRIUMPHS`, `CHARACTER`, `INVENTORY`) and player nameplate/XP bar; (5) Bottom-right control prompts (`S Toggle Subscreen`, `E Gear Stats`, `Esc Dismiss`).
- **Dominant Spatial Relationships:** Character-dominant radial framing—two narrow vertical slot rails bracket a wide central 3D showcase, leaving generous breathing room around the silhouette.
- **Persistent / Contextual / Transient Regions:** *Persistent:* top nav bar, player banner, 3D Guardian, 10 equipment slots, bottom-right legend. *Contextual/Transient (not open in static frame):* item tooltips and per-slot inventory flyouts.
- **Alignment & Grouping:** Strict vertical alignment of identical square slots on both rails; tiny grey reserve-pip indicators align to the outer edge of each slot to signal carried spares.
- **Density & Negative Space:** Low–Medium density; >50% of the viewport is atmospheric vignette background, prioritizing identity and calm scanning over simultaneous list exposure.
- **Visual Identity:** Clean futuristic sci-fi minimalism—crisp geometric sans-serif typography, slate-teal header band, desaturated olive-charcoal backdrop with subtle crest watermark, and selective cyan/rarity accents.
- **Layering & Overlap:** Weapon barrel subtly crosses toward the left rail's negative space; free-floating cursor sits above the 3D stage; subtle drop shadows separate square icons from the backdrop.
- **Observable Interaction Behavior:** Visible `Q`/`D` tab cycling, `S Toggle Subscreen`, `E Gear Stats`, `Esc Dismiss`, and a visible arrow pointer cursor confirming pointer/free-cursor targeting.
- **Strengths & Trade-offs:** *Strength:* Immediate visual pride in character appearance and effortless slot recognition. *Trade-off:* Hiding carried inventory behind hover/focus flyouts increases step count when comparing multiple items across slots.
- **Transferable Spatial Principles:** Progressive disclosure can turn a 10-slot RPG loadout into a calm, focal-driven screen when per-slot item counts are small.
- **Web Implementation Approaches:** CSS Grid 3-track stage (`auto minmax(0, 1fr) auto`) or positioned flanking rails over a `<canvas>`/Three.js or raster portrait stage, with Popover API / floating tooltips for slot flyouts.
- **Where Vaelis Helps:** `.vl-container[container-type="wide"]` for outer framing, `.vl-flow` for stacked slot rails, and `[vl-ratio="1/1"]` for uniform gear tiles.
- **Where Native CSS / Specialized Tech Is Better:** Native CSS Grid for exact rail-vs-stage sizing, Popover/Anchor Positioning for slot flyouts, and WebGL/Three.js if rendering a live 3D character.
- **Evidence Limitations:** Static frame does not show active hover tooltips, comparison overlays, or the subscreen (`S`) transition.

### A02 — *Elden Ring*: Equipment Screen
- **Source URL:** `https://interfaceingame.com/screenshots/elden-ring-equipment/`
- **Category:** A. Inventory and Equipment
- **Primary Player Activity:** Managing equipped weapons, armor, talismans, and quick-slots while auditing exact numeric combat stats and equip-load thresholds.
- **Information Hierarchy:** (1) Left 5-column equipment slot matrix with active slot title (`Right Hand Armament 1 / Longsword`); (2) Center detailed item inspector (weapon art, FP cost, weight, 2-column `Attack Power` / `Guarded Damage Negation` tables, `Attribute Scaling`, `Attributes Required`, `Passive Effects`); (3) Right `Character Status` column (`Level`, `Runes Held`, 8 attributes, `HP/FP/Stamina`, `Equip Load 30.8/49.8 Med. Load`, `Poise`, `Discovery`); (4) Bottom-left controller legend.
- **Dominant Spatial Relationships:** Three-column analytical workstation (`Slot Matrix | Item Inspector | Character Status`) with zero 3D character model competing for space.
- **Persistent / Contextual / Transient Regions:** *Persistent:* header, slot matrix, character status rail, bottom legend. *Contextual:* center item inspector updates for whichever slot is focused.
- **Alignment & Grouping:** Crisp 5-column square slot grid grouped vertically by equipment class (Right Armaments, Left Armaments, Armor, Talismans, Quick Items); right-aligned tabular numbers across all stat tables separated by thin hairline dividers.
- **Density & Negative Space:** High density—over 40 numeric values visible simultaneously, kept legible through disciplined dark scrim contrast, hairline rules, and generous column gutters.
- **Visual Identity:** Somber gothic-medieval minimalism—classic serif typography (`Garamond`-like), warm bronze/parchment text on a semi-transparent dark vignette over the dimmed game world.
- **Layering & Overlap:** Entire interface floats as a unified dark translucent veil over the live world without heavy boxed cards; hairline dividers replace heavy borders.
- **Observable Interaction Behavior:** Visible Xbox prompts (`A:OK`, `B:Back`, `X:Remove`, `Y:Switch view (right)`, `R3:Simple view`, `View:Help`) indicating view-toggling for the right/center columns.
- **Strengths & Trade-offs:** *Strength:* Zero wasted pixels for build-craft math; every damage type, scaling letter, and equip-load tier is visible without drilling into sub-menus. *Trade-off:* High cognitive density and no visual preview of how armor looks on the character.
- **Transferable Spatial Principles:** Hairline dividers and right-aligned tabular numerals allow dense multi-table RPG inspectors to remain scannable without enclosing every group in heavy cards.
- **Web Implementation Approaches:** Mixed-track CSS Grid (`minmax(18rem, 24rem) minmax(0, 1.4fr) minmax(15rem, 19rem)`) with `font-variant-numeric: tabular-nums` and nested 2-column stat tables.
- **Where Vaelis Helps:** Outer `.vl-container[container-type="wide"]`, `.vl-grid[vl-cols="5"]` for the slot matrix, and `[vl-ratio="1/1"]` for uniform slots.
- **Where Native CSS / Specialized Tech Is Better:** Mixed asymmetric pane widths, tabular stat rows, intermediate tablet breakpoints, and hairline-divided sub-tables.
- **Evidence Limitations:** Static frame does not show active item-swap comparison deltas (blue/red stat previews) or the `Simple view` toggle state.

### A03 — *The Legend of Zelda: Tears of the Kingdom*: Inventory (Weapons)
- **Source URL:** `https://interfaceingame.com/screenshots/the-legend-of-zelda-tears-of-the-kingdom-inventory/`
- **Category:** A. Inventory and Equipment
- **Primary Player Activity:** Browsing and selecting weapons from a finite capacity grid while inspecting Link's appearance and item lore.
- **Information Hierarchy:** (1) Left dark panel topped by a high-contrast cream category tab bar (`Weapons`) holding a 5-column square grid with glowing yellow selection border; (2) Right open stage with Link standing against a blurred world backdrop, minimal top telemetry (hearts, stamina wheel, rupees); (3) Bottom-right translucent description box (`Decayed Master Sword`, attack power `1`, prose); (4) Full-width cream bottom action bar (`Rotate`, `Sort`, `Select`, `Back`).
- **Dominant Spatial Relationships:** Asymmetric 2-zone split (bounded browsing panel on left, open character + contextual caption stage on right).
- **Persistent / Contextual / Transient Regions:** *Persistent:* top-left tab strip, hearts/rupees, bottom action footer, 3D Link. *Contextual:* bottom-right item description card updates with focused cell.
- **Alignment & Grouping:** Rigid 5-column grid of generously padded square tiles with bottom-right power badges; crisp top-and-bottom cream framing bands anchor the floating dark panels.
- **Density & Negative Space:** Low–Medium density; large square cells and generous empty space around Link make it effortless to read on a 7-inch handheld screen or living-room TV.
- **Visual Identity:** Tactile modern fantasy—warm ivory/cream bars with subtle gold wave-pattern trim, high-contrast charcoal panels, bold italic sans-serif titles, and luminous amber focus borders.
- **Layering & Overlap:** The translucent description box intentionally overlaps Link's lower torso/legs without obscuring his upper body or equipped gear.
- **Observable Interaction Behavior:** Visible `L`/`R` shoulder category cues, `R-Stick Rotate`, `Y Sort`, `A Select`, `B Back`.
- **Strengths & Trade-offs:** *Strength:* Extremely legible across both TV and handheld distances; unmistakable active-cell glow. *Trade-off:* Only one item's details are visible at a time; no simultaneous multi-stat comparison table.
- **Transferable Spatial Principles:** Pairing a bounded, high-contrast grid panel with an open character stage and an overlapping bottom-anchored caption box scales cleanly down to small/handheld displays.
- **Web Implementation Approaches:** Two-column CSS Grid (`minmax(0, 1fr) minmax(0, 1.1fr)`) with a persistent sticky footer bar and `position: relative` / `position: absolute` caption overlay on the character stage.
- **Where Vaelis Helps:** `.vl-grid[vl-cols="5"]` for the inventory cells, `.vl-container` for outer bounds, `[vl-ratio="1/1"]` for tiles.
- **Where Native CSS / Specialized Tech Is Better:** Sticky bottom action bar, overlapping caption positioning over the character stage, and handheld/mobile drawer adaptation.
- **Evidence Limitations:** Static screenshot shows an early-game sparse inventory (1 weapon) and does not show the contextual action popup (`Equip` / `Drop`) triggered on `A Select`.

### A04 — *Monster Hunter: World*: Smithy — Forge Armor
- **Source URL:** `https://interfaceingame.com/screenshots/monster-hunter-world-forge-armor/`
- **Category:** A. Inventory and Equipment
- **Primary Player Activity:** Comparing full armor sets and individual pieces by crafting materials, defense, elemental resistances, decoration slots, and set-bonus skills before forging.
- **Information Hierarchy:** (1) Far-left 3D Hunter preview in the smithy; (2) Center-left tabular armor matrix (`Sets` list × 5 `Parts` icon columns under `Low / High / Master Rank` tabs); (3) Center-right isolated 3D helm preview stacked above `Required Materials` (required vs. owned counts) and `Required Cost (24000 z)`; (4) Far-right tabbed `Equipment Info` inspector (`Defense 170`, `Slots`, 5 elemental resistances, `Skills`, `Set Bonus Skills`); (5) Bottom multi-row controller legend.
- **Dominant Spatial Relationships:** Dense 4-column specialized workstation (`3D Character | Matrix Catalog | Crafting Requirements | Stat & Skill Inspector`).
- **Persistent / Contextual / Transient Regions:** *Persistent:* breadcrumb (`Smithy > Forge Equipment`), zenny counter (`675453 z`), 3D Hunter, armor matrix, bottom legend. *Contextual:* both right-hand panels (Materials + Equipment Info) update dynamically for the highlighted cell.
- **Alignment & Grouping:** Matrix aligns each armor set row cleanly across 5 body-part columns (with green `E` equipped badges and red unavailable icons); right inspector uses tight horizontal key-value rows with icon-coded elements and segmented skill-level pips.
- **Density & Negative Space:** Very High density—nearly zero unused space, justified by complex multi-variable crafting decisions where players compare materials, slots, and skills simultaneously.
- **Visual Identity:** Ornate high-fantasy craftsmanship—deep charcoal panels with emerald/gold filigree headers, crisp sans-serif telemetry, and color-coded status indicators (red/green resistance deltas, gold currency).
- **Layering & Overlap:** Dark semi-opaque panels sit cleanly beside the live 3D Hunter without overlapping the character silhouette.
- **Observable Interaction Behavior:** Visible `LB/RB` rank tabs, `LT/RT` inspector sub-pages (5 page dots), `RS Sort`, `X Preview`, `Y Wishlist`, `RS Rotate Character`, `LS Compare`, `Select Skill Info`.
- **Strengths & Trade-offs:** *Strength:* Exceptional power-user efficiency—eliminates back-and-forth menu hopping during complex build planning. *Trade-off:* Visually overwhelming on narrow screens; requires large display resolution to keep 4 simultaneous columns legible.
- **Transferable Spatial Principles:** Splitting "what it costs" (materials) from "what it does" (stats/skills) into adjacent contextual columns works on wide desktops, but on narrower viewports must collapse into tabbed sub-views rather than 4 cramped vertical stacks.
- **Web Implementation Approaches:** Desktop 4-track native CSS Grid (`minmax(14rem, 1fr) minmax(22rem, 1.3fr) minmax(15rem, 0.9fr) minmax(16rem, 1fr)`) with tabbed inspector consolidation at tablet/mobile widths.
- **Where Vaelis Helps:** `.vl-container[container-type="full-bleed"]` or `wide`, internal `.vl-grid[vl-cols="5"]` for armor-part cells.
- **Where Native CSS / Specialized Tech Is Better:** Asymmetric 4-track workstation sizing, synchronized matrix scrolling, and responsive tab-consolidation state in JS.
- **Evidence Limitations:** Static frame does not show the `LS Compare` overlay or `Skill Info` modal breakdown.

### A05 — *The Witcher 3: Wild Hunt*: Inventory
- **Source URL:** `https://interfaceingame.com/screenshots/the-witcher-3-wild-hunt-inventory/`
- **Category:** A. Inventory and Equipment
- **Primary Player Activity:** Sorting carried gear and equipping weapons, armor, consumables, and horse tack while monitoring carry weight, Vitality, and Toxicity.
- **Information Hierarchy:** (1) Top persistent bar (`9/60` weight, `194` crowns, `INVENTORY` header with sibling screen arrows, `LEVEL 2` XP bar, `X` close); (2) Far-left tabbed inventory pane split into `Weapons` and `Armor` sub-grids + quick-sort buttons; (3) Center-left offensive/consumable slot column (`Steel/Silver`, `Bolts/Ranged`, `Consumables`, `Bombs`, `Pockets`); (4) Center-right full-height 3D Geralt model; (5) Far-right defensive armor slots + Roach horse gear + `Vitality`/`Toxicity` gauges; (6) Bottom action bar (`R Drop`, `Space Unequip`, `C Player Stats`, `Mousewheel Description size`).
- **Dominant Spatial Relationships:** Four-zone hybrid combining a browsable inventory grid on the left with a character-centered paperdoll flanking Geralt on the right.
- **Persistent / Contextual / Transient Regions:** *Persistent:* top bar, inventory grid, all equipment slots, Geralt preview, bottom action legend. *Contextual (not open in frame):* hover item tooltip and `C Player Stats` drawer.
- **Alignment & Grouping:** Functional split of equipment slots around the character—offensive/active items on Geralt's left, defensive armor and horse gear on his right—reducing visual crowding around the 3D model.
- **Density & Negative Space:** Medium–High density; dark smoky background gives breathing room beneath sparse early-game slots while leaving room for large hover tooltips.
- **Visual Identity:** Dark medieval fantasy—muted bronze hairline frames, crisp condensed uppercase headers, high-contrast white/gold numerals, and realistic painted item icons.
- **Layering & Overlap:** Geralt's drawn sword subtly overlaps the lower consumable/bomb slot border, adding depth without obstructing slot icons.
- **Observable Interaction Behavior:** Visible mouse cursor, `[Q] Quick Sort Items`, `[F] Sort Items`, `R Drop`, `Space Unequip`, `C Player Stats`, and `Description size` toggle.
- **Strengths & Trade-offs:** *Strength:* Keeps both browsable inventory and full paperdoll + character visible simultaneously without feeling cramped at 1080p. *Trade-off:* Relies on transient hover tooltips for item stats, so side-by-side comparison requires hovering or opening `Player Stats`.
- **Transferable Spatial Principles:** Splitting paperdoll slots semantically (offense vs. defense) around a character model creates balanced rhythm and leaves vertical room for compact status gauges.
- **Web Implementation Approaches:** CSS Grid (`minmax(18rem, 1.3fr) minmax(8rem, 0.6fr) minmax(10rem, 0.8fr) minmax(8rem, 0.6fr)`) with `overflow-y: auto` on the left inventory grid.
- **Where Vaelis Helps:** `.vl-container[container-type="wide"]` and `.vl-grid[vl-cols="2"]` for paired equipment slot groups.
- **Where Native CSS / Specialized Tech Is Better:** Asymmetric 4-track layout, floating hover tooltips, and tablet/mobile reorganization.
- **Evidence Limitations:** Static screenshot does not show an active hover tooltip or item-comparison delta card.

---

## Category B: Character Progression and Skill Trees

### B06 — *Diablo IV* (Beta): Skill Tree
- **Source URL:** `https://interfaceingame.com/screenshots/diablo-iv-beta-skill-tree/`
- **Category:** B. Character Progression and Skill Trees
- **Primary Player Activity:** Planning and allocating skill points along branched combat clusters while inspecting rank scaling and prerequisites.
- **Information Hierarchy:** (1) Top centered tab switcher (`Arbre des compétences` / `Parangon (niv. 50)`) + close button; (2) Full-bleed diagonal node-cluster graph with glowing crimson unlocked veins vs. dark locked paths and `3/5`, `5/5`, `0/5` rank counters; (3) Floating contextual tooltip card (`Écorchement`) anchored near the focused node showing category tag (`De base`), resource generation, damage values, weapon requirement, and red locked status; (4) Top-left point/gold summary box and top-right keyword search filter (`Recherche par mot-clé`); (5) Bottom-center `ATTRIBUTION DES COMPÉTENCES` drawer trigger and `REMBOURSER TOUT` (Refund All) button.
- **Dominant Spatial Relationships:** Full-viewport interactive graph canvas with lightweight corner-anchored HUD overlays and a floating contextual inspector.
- **Persistent / Contextual / Transient Regions:** *Persistent:* top tabs, point/gold box, keyword search, bottom refund/assign controls. *Contextual:* floating skill tooltip card.
- **Alignment & Grouping:** Diamond hub nodes anchor radial clusters (Basic, Core, Defensive, etc.) connected by a thick central diagonal spine; node shape differentiates active skills (squares) from passive modifiers (diamonds/circles).
- **Density & Negative Space:** High graph complexity balanced by dark gothic stone negative space around the diagonal spine, preventing edge crossings.
- **Visual Identity:** Dark gothic ARPG—carved stone filigree, deep crimson active conduits, serif headers, muted parchment copy with highlighted numeric values.
- **Layering & Overlap:** Tooltip card floats cleanly over unused canvas space to the right of the active cluster; top/bottom chrome frames the pannable canvas.
- **Observable Interaction Behavior:** Visible keyword filter dropdown, top tab switcher, refund-all button, and collapsible bottom assignment bar; pan/zoom implied by cropped upper/lower clusters (not directly observable in still frame).
- **Strengths & Trade-offs:** *Strength:* Node shape + conduit color + numeric `X/Y` counters communicate unlock state without relying on color alone; keyword search solves large-tree discovery. *Trade-off:* Large pannable graphs are difficult to navigate on small touchscreens or pure keyboard without search/jump controls.
- **Transferable Spatial Principles:** Combine a spatial node graph with a keyword filter and shape-coded node types so players can both explore visually and locate specific synergies rapidly.
- **Web Implementation Approaches:** SVG or Canvas/WebGL pan-zoom viewport for edges and nodes, paired with an HTML/CSS overlay layer for the top bar, search filter, and accessible tooltip/inspector panel.
- **Where Vaelis Helps:** Minimal—only for structured chrome or side-drawer inspection layouts if docked.
- **Where Native CSS / Specialized Tech Is Better:** SVG/Canvas for diagonal conduits and pan/zoom graph coordinates; CSS Anchor Positioning / floating panels for tooltips; JS for graph state and search filtering.
- **Evidence Limitations:** Static frame (French localization) does not show pan/zoom smoothness, keyword highlight state, or keyboard/controller traversal order.

### B07 — *Horizon Forbidden West*: Skills Hub (6-Discipline Selector)
- **Source URL:** `https://interfaceingame.com/screenshots/horizon-forbidden-west-skill-tree/`
- **Category:** B. Character Progression and Skill Trees
- **Primary Player Activity:** Choosing which of six playstyle disciplines (`Warrior`, `Trapper`, `Hunter`, `Survivor`, `Infiltrator`, `Machine Master`) to drill into before spending skill points.
- **Information Hierarchy:** (1) Top persistent menu bar (`INVENTORY`, `SKILLS`, `MAP`, `QUESTS`, `NOTEBOOK`) with `Q`/`E` cues and right-side currency/skill-point/level telemetry; (2) Six full-height vertical painted brushstroke banners side by side; (3) Focused pillar (`HUNTER 0/34`) illuminates with a full character silhouette illustration and expanded center-aligned description text, while the five unfocused pillars recede in low contrast; (4) Bottom-left contextual tutorial callout (`Skip Tutorial`) and `Esc Close`.
- **Dominant Spatial Relationships:** Six equal-width vertical columns acting as a full-bleed category gateway before entering a dense node graph.
- **Persistent / Contextual / Transient Regions:** *Persistent:* top navigation bar, resource counters, bottom-left close prompt. *Contextual:* active pillar expands visually with illustration and role summary. *Transient:* onboarding tutorial box.
- **Alignment & Grouping:** Symmetric 6-column vertical rhythm with centered emblem + title + `0/N` progress fraction on each banner.
- **Density & Negative Space:** Low–Medium density; hides 192 individual skills behind 6 clear thematic doors, eliminating initial overwhelm.
- **Visual Identity:** Post-apocalyptic tribal-tech—textured dark canvas, hand-painted vertical color washes (crimson, indigo, ochre, teal, magenta, cobalt), crisp geometric sans-serif headings.
- **Layering & Overlap:** Active ochre hunter illustration breaks slightly above the icon baseline; tutorial card floats bottom-left over the lower banner wash.
- **Observable Interaction Behavior:** Visible `Q`/`E` tab keys, `R Skip Tutorial`, `Esc Close`, and mouse-click prompt (`tap LMB to open it`).
- **Strengths & Trade-offs:** *Strength:* Dramatic, memorable gateway that communicates total progression (`0/34`) and playstyle identity before exposing complex node trees. *Trade-off:* Adds an extra navigation level compared to a single unified canvas.
- **Transferable Spatial Principles:** Two-stage progressive disclosure (thematic hub → detailed graph) prevents choice paralysis when progression spans 100+ nodes.
- **Web Implementation Approaches:** 6-column CSS Grid (`.vl-grid[vl-cols="6"]` or native CSS Grid) with smooth hover/focus expansion and horizontal scroll or 2×3 grid collapse on tablets/mobile.
- **Where Vaelis Helps:** `.vl-grid[vl-cols="6"]` with `.vl-gap-3` or `vl-gap-4` inside `.vl-container[container-type="full-bleed"]` maps directly to the 6-pillar desktop hub.
- **Where Native CSS / Specialized Tech Is Better:** Painted mask textures, focus-dimming sibling transitions (`:has()`), and intermediate 3×2 tablet / 2×3 mobile grid adaptation.
- **Evidence Limitations:** Static screenshot shows the 6-discipline gateway hub rather than the inner node-graph screen.

### B08 — *Hades*: Mirror of Night
- **Source URL:** `https://interfaceingame.com/screenshots/hades-mirror-of-night/`
- **Category:** B. Character Progression and Skill Trees
- **Primary Player Activity:** Upgrading permanent run-to-run stats using Darkness and toggling between paired alternate talents.
- **Information Hierarchy:** (1) Centered ornate dark-gold mirror frame titled `MIRROR OF NIGHT` over the dimmed bedroom world; (2) Ten stacked horizontal rows inside the mirror, each aligning `[Toggle Switch] [Icon] [Talent Name] [Current Bonus] [Upgrade Button / Cost or MAX]`; (3) Top-right Darkness balance (`25`) and bottom-center key/reset controls; (4) Floating dark-gold contextual tooltip (`OLYMPIAN FAVOR`) anchored right of the focused row.
- **Dominant Spatial Relationships:** Centered single-column tabular modal with a docked external tooltip—no branching graph at all.
- **Persistent / Contextual / Transient Regions:** *Persistent:* mirror frame, 10 talent rows, currency balance, reset/close buttons. *Contextual:* right-hand description tooltip follows row focus.
- **Alignment & Grouping:** Strict vertical column alignment across all 10 rows so icons, talent names, bold values (`+50%`, `3`, `+40%`), and `MAX`/cost buttons scan effortlessly down the page.
- **Density & Negative Space:** Medium density; dense enough to show all 10 talents without scrolling, framed by dramatic illustrated skulls/crystals and dimmed world margins.
- **Visual Identity:** Mythic underworld comic-art—heavy ink linework, glowing amethyst crystals, antique gold borders, serif title + condensed uppercase row labels.
- **Layering & Overlap:** Tooltip card overlaps the right ornate frame edge without covering any talent row or cost button.
- **Observable Interaction Behavior:** Visible row-level toggle buttons (left column), upgrade buttons (`50` Darkness vs. `MAX` disabled state), bottom reset button (`1` Key), and `X` close.
- **Strengths & Trade-offs:** *Strength:* Zero pan/zoom friction; every upgrade, current value, and cap status (`MAX`) is visible in one glance and trivial to navigate with D-pad, keyboard, or touch. *Trade-off:* Only works when progression is linear/paired rather than deeply branching.
- **Transferable Spatial Principles:** Not every progression system needs a node graph—a tightly aligned tabular list with inline values and a contextual description card is dramatically faster to scan and far easier to make responsive/accessible.
- **Web Implementation Approaches:** Centered container + CSS Grid row template (`auto auto minmax(0, 1fr) auto auto`) with `subgrid` or consistent column tracks, plus a sticky/anchored description card.
- **Where Vaelis Helps:** `.vl-container[container-type="narrow"]` or `default` for the centered frame, and `.vl-grid` / `subgrid` for row alignment.
- **Where Native CSS / Specialized Tech Is Better:** Ornate frame borders (`border-image`/CSS masks), intrinsic `auto`/`1fr` tabular columns, and mobile inline-accordion expansion for row descriptions.
- **Evidence Limitations:** Static frame does not show toggling to alternate green talents or the reset confirmation dialog.

### B09 — *Cyberpunk 2077*: Character Attributes / Perks Hub
- **Source URL:** `https://interfaceingame.com/screenshots/cyberpunk-2077-perks/`
- **Category:** B. Character Progression and Skill Trees
- **Primary Player Activity:** Reviewing core character attributes (`Body`, `Reflexes`, `Technical Ability`, `Intelligence`, `Cool`), spending Attribute Points, and opening sub-perk trees.
- **Information Hierarchy:** (1) Top persistent bar (`2 LEVEL`, `2 STREET CRED`, 5 main tabs with `1`/`3` keys, `37/200` weight, `€$ 786`); (2) Left-side floating resource callouts (`1 ATTRIBUTE POINTS AVAILABLE`, `1 PERK POINTS AVAILABLE`); (3) Center pentagonal radial cluster of 5 beveled attribute cards wired via circuit traces to a central `LEVEL 2` diamond, with focused `REFLEXES` expanding two sub-tree pills (`Handguns`, `Blades`, `Assault`) above it; (4) Right-side floating inspector panel (`REFLEXES - LVL 6/20`, stat bonuses, `F HOLD TO ACQUIRE`, `LMB OPEN PERKS`); (5) Bottom-right prompts.
- **Dominant Spatial Relationships:** Asymmetric 3-zone radial stage (`Left Resource Rail | Center Radial Hub | Right Contextual Inspector`).
- **Persistent / Contextual / Transient Regions:** *Persistent:* top bar, left available-points counter, 5 radial attribute nodes, bottom prompts. *Contextual:* right inspector card and sub-skill pills attached to the focused node.
- **Alignment & Grouping:** Symmetric pentagonal geometry around the central `LEVEL` core, contrasted with clean left-aligned telemetry in the flanking zones.
- **Density & Negative Space:** Medium density; generous dark crimson-navy vignette around the pentagonal hub keeps the sharp red/cyan neon geometry immediately legible.
- **Visual Identity:** High-contrast cyberpunk HUD—beveled chamfered corners (`clip-path`), glowing cyan active states against muted crimson inactive nodes, monospace micro-code accents, condensed uppercase typography.
- **Layering & Overlap:** Circuit trace lines layer beneath the central diamond and attribute polygons; sub-tree pills (`Handguns`, `Blades`, `Assault`) dock cleanly above the active node.
- **Observable Interaction Behavior:** Visible `F (Hold) Purchase` (deliberate hold-to-confirm prevents accidental point spending), `LMB Open Perks`, `Esc Close`, and `1`/`3` tab navigation.
- **Strengths & Trade-offs:** *Strength:* Strong thematic identity and immediate grasp of all 5 core build pillars + available points. *Trade-off:* Pentagonal coordinate placement does not naturally reflow on narrow viewports without switching to a linear or 2-column grid.
- **Transferable Spatial Principles:** Hold-to-confirm on irreversible progression spends protects players from misclicks; separating a radial hub from a fixed-position right inspector keeps reading location stable while focus moves around the ring.
- **Web Implementation Approaches:** CSS Grid 3-column shell (`auto minmax(0, 1fr) minmax(18rem, 22rem)`) with an SVG/CSS-positioned radial hub in the center that degrades to a clean `.vl-grid` stack on narrow screens.
- **Where Vaelis Helps:** Outer `.vl-container[container-type="wide"]` and fallback `.vl-grid` for narrow-viewport attribute cards.
- **Where Native CSS / Specialized Tech Is Better:** `clip-path` chamfered frames, radial coordinate positioning + SVG circuit traces, and deliberate hold-to-confirm JS interaction.
- **Evidence Limitations:** Static frame shows the top-level Attribute hub, not the nested Perk tree screen opened via `Open Perks`.

---

## Category C: Character Selection and Customization

### C10 — *Overwatch 2*: Hero Selection (Role Queue)
- **Source URL:** `https://interfaceingame.com/screenshots/overwatch-2-character-selection/`
- **Category:** C. Character Selection and Customization
- **Primary Player Activity:** Selecting a hero within an assigned role (`Support`) under a countdown timer while coordinating with 4 teammates' picks.
- **Information Hierarchy:** (1) Top-left bold italic mode/map header (`QUICK PLAY / ATTACK / ESPERANÇA`) and top-right selected hero name (`+ ZENYATTA`); (2) Center-bottom `PREPARE TO ATTACK 14` countdown above 5 glowing hexagonal teammate portraits with role badges; (3) Bottom 3-group role-segmented hero roster (`Tank` dimmed, `Damage` dimmed, `Support` active in full color with orange highlight on `ZENYATTA`); (4) Bottom-center high-contrast orange `CONTINUE` CTA and corner prompts (`F1 HERO DETAILS`, `ENTER CHAT`, `ESC BACK`).
- **Dominant Spatial Relationships:** Full-bleed blurred map stage with all interactive controls anchored in a layered bottom-third band (`Squad Row → Role-Grouped Roster → Primary CTA`).
- **Persistent / Contextual / Transient Regions:** *Persistent:* mode/map header, countdown, 5-player squad bar, role-grouped roster, `CONTINUE` CTA, bottom prompts. *Contextual:* top-right hero name and highlighted portrait; *Transient:* left-side voice-chat toast.
- **Alignment & Grouping:** Strict role grouping (`Tank | Damage | Support`) with dimmed opacity clearly communicating locked/unavailable roles without hiding the full cast; 5 teammate hexagons center directly above the roster.
- **Density & Negative Space:** Medium density—35+ hero portraits fit cleanly into 2 compact rows along the bottom, preserving a bright atmospheric upper stage.
- **Visual Identity:** Energetic broadcast-esports modernism—italic condensed display typography, clean white framing lines, glowing team-blue hexagons, and unmistakable high-contrast orange primary CTA.
- **Layering & Overlap:** Entire UI floats over a shallow-depth-of-field live 3D map backdrop; active hero tile pops slightly above its neighbors with a warm glow and name badge.
- **Observable Interaction Behavior:** Visible countdown (`14`), `F1 HERO DETAILS` secondary inspection trigger, `ENTER CHAT`, `CONTINUE` lock-in, and dimmed unavailable role groups.
- **Strengths & Trade-offs:** *Strength:* Instant team-composition awareness and unmistakable role boundaries under time pressure. *Trade-off:* Light-on-bright background contrast on the voice-chat text (left) is weak without a darker backplate scrim.
- **Transferable Spatial Principles:** Grouping large rosters by functional role and dimming ineligible categories preserves spatial muscle memory while preventing invalid picks; always back floating text with a scrim over bright/dynamic backgrounds.
- **Web Implementation Approaches:** Full-viewport Flex/Grid stage (`grid-template-rows: auto 1fr auto`) with a 3-group Flexbox/Grid bottom roster and fixed primary CTA.
- **Where Vaelis Helps:** `.vl-grid` for uniform portrait tiles inside each role cluster, `[vl-ratio="1/1"]` for consistent thumbnails.
- **Where Native CSS / Specialized Tech Is Better:** Full-viewport vertical anchoring, role-cluster Flexbox wrapping, and translucent backdrop scrims.
- **Evidence Limitations:** Static frame does not show the 3D hero model animation after confirming or the `F1 HERO DETAILS` overlay.

### C11 — *Valorant*: Agent Select
- **Source URL:** `https://interfaceingame.com/screenshots/valorant-select-character/`
- **Category:** C. Character Selection and Customization
- **Primary Player Activity:** Picking and locking in a tactical Agent under a 71-second timer while checking teammate picks and reviewing the Agent's role and 4 abilities.
- **Information Hierarchy:** (1) Full-bleed heroic 3D Agent (`BREACH`) dominating the center stage; (2) Top-left map/mode (`MAP - ASCENT / UNRATED`) and oversized `71` countdown above a vertical 5-player left squad rail (`himlate Picking...`, `cherwood`, `sickeez Raze`, `ShAiXXX Cypher`, `flameureal`); (3) Right-side Agent identity (`Initiator / BREACH`), 5-tab strip (`INFO`, `C`, `Q`, `E`, `X`) with ability icons, and concise role summary; (4) Bottom-center `LOCK IN` button floating immediately above a single-row horizontal Agent portrait strip (showing locked Agents with padlock icons and dimmed states).
- **Dominant Spatial Relationships:** Full-bleed focal character stage bracketed by three lightweight peripheral zones (`Left Squad Rail`, `Right Ability Inspector`, `Bottom Roster + Lock-In`).
- **Persistent / Contextual / Transient Regions:** *Persistent:* map/timer, 5-player squad rail, bottom Agent strip, `LOCK IN` button. *Contextual:* center 3D Agent model and right-side role/ability summary update immediately on selection.
- **Alignment & Grouping:** Clear separation between team state (left vertical stack), personal selection (bottom horizontal strip), and kit evaluation (right floating inspector).
- **Density & Negative Space:** Medium density; generous sky/environment negative space makes the dramatic character silhouette the undisputed focal point.
- **Visual Identity:** Crisp tactical-editorial minimalism—oversized pale-lime display type (`BREACH`), razor-thin geometric borders, translucent glass tabs, and unmistakable padlock iconography for unowned Agents.
- **Layering & Overlap:** Breach's massive bionic shoulder overlaps behind the right-side `BREACH` title and ability strip, creating dramatic depth—though slightly reducing contrast behind `Initiator` and `INFO`.
- **Observable Interaction Behavior:** Visible `LOCK IN` primary action, `C/Q/E/X` ability tabs, locked-agent padlocks, and per-player voice-chat/picking indicators.
- **Strengths & Trade-offs:** *Strength:* Dramatic character presentation paired with instant inline ability inspection (no separate modal needed to read abilities). *Trade-off:* Overlapping text directly over bright character armor can dip below contrast thresholds without a subtle gradient scrim.
- **Transferable Spatial Principles:** Placing `LOCK IN` directly above the horizontal selection strip minimizes pointer travel between browsing and confirming; add a subtle dark gradient scrim behind text that overlaps hero art.
- **Web Implementation Approaches:** Full-viewport CSS Grid overlay (`grid-template-columns: 16rem 1fr 20rem`) layered atop a full-bleed character stage, with bottom-docked Flexbox roster strip.
- **Where Vaelis Helps:** `.vl-flow` for the vertical squad rail and `[vl-ratio="1/1"]` for uniform Agent tiles.
- **Where Native CSS / Specialized Tech Is Better:** Full-bleed layered stage composition, edge-anchored inspector overlays, and horizontal-scroll mobile roster strip.
- **Evidence Limitations:** Static frame does not show switching between `C/Q/E/X` ability tabs or post-lock-in state.

### C12 — *Dragon Age: The Veilguard*: Character Customization (Appearance)
- **Source URL:** `https://interfaceingame.com/screenshots/dragon-age-the-veilguard-character-customization-3/`
- **Category:** C. Character Selection and Customization
- **Primary Player Activity:** Choosing an appearance preset, setting character pronouns/gender identity, and deciding whether to enter deep facial/body customization within a 7-step creation wizard.
- **Information Hierarchy:** (1) Top centered 7-step progress stepper (`Lineage → Appearance → Class → Faction → Playstyle → Finalize → Summary`) with glowing active node; (2) Left-side control workspace (`APPEARANCE PRESETS` 5-card horizontal carousel with pagination dots + `IDENTITY` stepped selectors for `Pronouns` and `Gender`); (3) Center-right full-height 3D character preview standing on a stone plinth with a dark contextual explanation box floating near her knees; (4) Far-right secondary branch CTA (`APPEARANCE / CUSTOMIZE`, `F CUSTOMIZE`); (5) Bottom-left camera controls (`ZOOM IN/OUT`, `ROTATE`) and bottom-right wizard actions (`V CONTINUE`, `Esc BACK`).
- **Dominant Spatial Relationships:** Three-column wizard stage (`Left Controls | Center-Right 3D Character | Far-Right Drill-Down CTA`) anchored between a top step indicator and a bottom utility footer.
- **Persistent / Contextual / Transient Regions:** *Persistent:* 7-step top progress bar, 3D character preview, camera hints, `Continue`/`Back`. *Contextual:* dark helper tooltip explaining the focused `Gender` row (`Rook's gender reflects how she sees herself. Does not affect gameplay.`).
- **Alignment & Grouping:** Dotted leader lines connect `Pronouns` and `Gender` labels cleanly to their right-aligned horizontal option selectors; 5 vertical portrait presets use uniform framing with a glowing white-blue focus frame.
- **Density & Negative Space:** Medium density; generous deep-violet atmospheric backdrop keeps the wizard feeling calm and deliberate rather than crowded with 40 sliders up front.
- **Visual Identity:** High-fantasy regal elegance—refined serif/sans pairing, diamond-accented brass borders, luminous violet-indigo gradient atmosphere, and high-contrast white focus pill.
- **Layering & Overlap:** Contextual explanation box overlaps slightly into the character's lower frame without blocking face, hair, or outfit silhouettes.
- **Observable Interaction Behavior:** Visible `F CUSTOMIZE` drill-down, `V CONTINUE`, `Esc BACK`, mouse-wheel zoom, and right-drag rotate.
- **Strengths & Trade-offs:** *Strength:* Progressive disclosure shines—players can pick a preset and continue in seconds, or branch into `Customize` for granular sliders. *Trade-off:* Putting `CUSTOMIZE` on the far right separates it spatially from the presets on the left, increasing pointer travel on mouse.
- **Transferable Spatial Principles:** Multi-step character builders benefit from a persistent top stepper, preset-first progressive disclosure, and dotted-leader label-to-control alignment.
- **Web Implementation Approaches:** `.vl-container[container-type="wide"]` + 3-track CSS Grid (`minmax(22rem, 1.3fr) minmax(14rem, 1fr) minmax(14rem, 0.8fr)`) with `.vl-grid[vl-cols="5"]` for preset thumbnails and a semantic `<ol>` progress stepper.
- **Where Vaelis Helps:** `.vl-container`, `.vl-grid[vl-cols="5"]` for preset cards, and `[vl-ratio="3/4"]` for portrait frames.
- **Where Native CSS / Specialized Tech Is Better:** Asymmetric 3-track wizard stage, dotted leader lines, top stepper indicator, and tablet/mobile step-drawer adaptation.
- **Evidence Limitations:** Static frame shows the preset-gateway step, not the granular slider sub-screen inside `F CUSTOMIZE`.

### C13 — *Honkai: Star Rail*: Protagonist Selection (Receptacle)
- **Source URL:** `https://interfaceingame.com/screenshots/honkai-star-rail-character-selection/`
- **Category:** C. Character Selection and Customization
- **Primary Player Activity:** Making a single, permanent narrative choice between two protagonist receptacles (*Stelle* or *Caelus*).
- **Information Hierarchy:** (1) Full-bleed animated cosmic-purple backdrop with both full-height protagonists suspended in dynamic floating poses; (2) Two diegetic callout labels (`Activate Receptacle Stelle ♀` and `Activate Receptacle Caelus ♂`) tethered to each character via crisp white diagonal leader lines; (3) Highlighted dark pixelated frame around `Caelus` signaling active focus; (4) Subtle `UID` watermark bottom-left.
- **Dominant Spatial Relationships:** Pure narrative two-column visual composition with zero chrome, zero headers, and zero stat tables.
- **Persistent / Contextual / Transient Regions:** *Persistent:* both protagonists and their tethered labels. *Contextual:* high-contrast dark bounding box shifts to whichever protagonist is focused.
- **Alignment & Grouping:** Diagonal dynamic balance between the two figures; callout labels sit cleanly in the negative space beside each character's legs without colliding with silhouettes.
- **Density & Negative Space:** Very Low density—literally two interactive choices on the entire screen, letting art direction carry 100% of the emotional weight.
- **Visual Identity:** Anime sci-fi surrealism—floating luminous violet cubes, crisp geometric sans-serif labels, subtle glitch/pixelated focus container, and technical hairlines.
- **Layering & Overlap:** Diagonal SVG-like leader lines connect floating UI labels directly to anchor points on the characters' garments.
- **Observable Interaction Behavior:** Focused state box on `Caelus`; click/tap/confirm triggers activation (confirmation dialog not visible in this frame).
- **Strengths & Trade-offs:** *Strength:* Unforgettable, zero-friction onboarding moment that works equally well on desktop, console, and mobile screens. *Trade-off:* Only viable when options have zero statistical differences (pure identity choice).
- **Transferable Spatial Principles:** When a choice is purely expressive or binary (no stats to compare), stripping away chrome and anchoring labels directly to focal artwork creates maximum impact—just ensure clear focus states and touch targets.
- **Web Implementation Approaches:** Full-bleed responsive container with two interactive `<button>` regions positioned over a dual-figure artwork/canvas, using CSS/SVG leader lines on desktop and clean paired cards on narrow phones.
- **Where Vaelis Helps:** Optional `.vl-grid[vl-cols="2"]` fallback for narrow/accessible views; desktop stage is primarily art-directed positioning.
- **Where Native CSS / Specialized Tech Is Better:** Full-bleed art-directed positioning, SVG leader lines, and animated canvas/CSS particle backgrounds.
- **Evidence Limitations:** Static frame does not show the subsequent naming/confirmation modal or mobile aspect-ratio crop.
