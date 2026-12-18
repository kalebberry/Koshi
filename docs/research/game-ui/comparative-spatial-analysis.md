# Cross-Game Comparative Spatial Analysis & Transferable Principles

This analysis compares how our **29 directly inspected interfaces** solve equivalent spatial and interaction problems differently depending on genre, decision frequency, input model, and visual identity. The objective is a **vocabulary of spatial decisions**, never a set of mandatory templates or fixed column ratios.

---

## 1. Six Core Comparative Spatial Axes

### Axis 1: Character-Dominant vs. Inventory-Dominant Equipment Screens
| Approach | Inspected Examples | Spatial Allocation | Why It Fits Its Original Context |
| :--- | :--- | :--- | :--- |
| **Character-Dominant + Progressive Disclosure** | *Destiny 2* (`A01`) | Full-height 3D Guardian commands center stage; flanking rails hold 10 slots; inventory hides until hover/focus. | Fashion/identity is core to the looter-shooter fantasy, and per-slot carried capacity is tiny (9 spares per slot), making hover flyouts fast. |
| **Hybrid Split (Inventory + Character)** | *Zelda: TotK* (`A03`), *The Witcher 3* (`A05`), *Monster Hunter: World* (`A04`) | Browsable grid/matrix occupies one primary zone while the character model stays visible beside it. | Players need to browse dozens of items *and* verify visual/equip state immediately (e.g., crafting armor sets in `A04` or sorting weapons in `A03`). |
| **Data-Dominant (Zero Character Model)** | *Elden Ring* (`A02`) | 100% of the viewport goes to Slot Matrix + Detailed Inspector + Character Status table. | Build-craft hinges on exact numerical breakpoints (Equip Load `30.8/49.8`, scaling letters, 6 damage negations); a 3D model would starve tabular math. |

**Transferable Decision:** Never give a character portrait a large permanent column by default. Ask: *Is visual appearance a primary decision input on this screen (cosmetics, armor sets, identity), or is the player optimizing numeric trade-offs across a large catalog?*

---

### Axis 2: Compact Tactical Grids vs. Spacious Narrative Inventories
- **Compact Tabular / Matrix Density:** *Elden Ring* (`A02`), *Monster Hunter: World* (`A04`), *Stellaris* (`G26`), and *NieR:Automata* (`F22`) compress peer entries into tight icon matrices or single-line tabular rows so 15–40 items/stats stay simultaneously scannable without scrolling.
- **Spacious Tactile Grids & Cards:** *Zelda: TotK* (`A03`), *Honkai: Star Rail* (`E21`), and *Splatoon 2* (`F23`) use large padded cells, generous negative space, and large typography because they must remain effortlessly readable on 6–7 inch handheld/mobile displays and living-room TVs.
- **Why Both Are Valid:** High density serves mouse+keyboard or repeat build-craft power users who compare many values at once; spacious framing serves handheld/touch screens, living-room viewing distances, and lower-frequency narrative browsing.

---

### Axis 3: Persistent Inspectors vs. Contextual Overlays (Tooltips / Flyouts)
| Model | Inspected Examples | Trade-off Observed |
| :--- | :--- | :--- |
| **Persistent Docked Inspector** | *Elden Ring* (`A02`), *Monster Hunter: World* (`A04`), *Cyberpunk 2077* (`B09`), *Honkai: Star Rail* (`E21`), *NieR:Automata* (`F22`) | Zero hover-target jitter; eye always knows where to look while stepping through a list with keyboard/D-pad; costs permanent horizontal width. |
| **Contextual Floating Tooltip** | *Diablo IV* (`B06`), *Hades Mirror* (`B08`), *Stellaris* (`G26`), *Civilization VI* (`G27`) | Preserves maximum canvas/map/list real estate until an item is focused; **fragile on touchscreens** (no hover) unless converted to tap-to-inspect sheets. |
| **Hybrid (Docked Summary + Floating Detail)** | *Civilization VI* (`G27`), *XCOM 2* (`G28`) | Right drawer or bottom dock stays persistent for high-frequency selection, while a high-contrast tooltip or modifier wing surfaces deeper stats on focus. |

---

### Axis 4: Full-Screen Menus vs. Layered Gameplay Overlays
- **Full-Screen Atmospheric Menus:** *Destiny 2* (`A01`), *The Witcher 3* (`A05`, `E18`), *Cyberpunk 2077* (`B09`), *Dragon Age: The Veilguard* (`C12`, `E20`), *NieR:Automata* (`F22`). Used when players pause combat for multi-minute planning, reading, or character creation.
- **Layered Over Paused/Live Gameplay:** *Hades* (`B08`, `F24`), *Elden Ring* (`A02`), *Stellaris* (`G26`), *Civilization VI* (`G27`), *XCOM 2* (`G28`). Used when world context matters during the decision—e.g., seeing remaining HP/Death Defiance in *Hades* (`F24`), seeing hex terrain around *Xi'an* in *Civ VI* (`G27`), or seeing the firing line in *XCOM 2* (`G28`).
- **HUD Restraint Under Time Pressure:** *Ghost of Tsushima* (`D14`), *Hollow Knight* (`D16`), *God of War Ragnarök* (`D17`), and *Returnal* (`D15`) strip away every panel that isn't needed *this second*, anchoring vitals strictly to outer safe areas (or placing reload/charge directly on the central reticle in `D15`).

---

### Axis 5: Symmetric Interfaces vs. Expressive Asymmetric Compositions
- **Deliberate Symmetry:** *Devil May Cry 5* (`F25` centered axis + full-bleed ribbon), *Hades Mirror* (`B08` ornate centered frame), *XCOM 2* (`G28` symmetric `HIT` / `CRIT` wings), *Frostpunk* (`G29` radial 6-spoke governance tree), *Horizon FW* (`B07` 6 equal discipline pillars). Symmetry here communicates balance, ritual gravity, or equal-tier category weight.
- **Deliberate Asymmetry & Breakout:** *Hades Boons* (`F24` Zagreus breaking out of the left frame beside 3 aligned cards), *Splatoon 2* (`F23` tilted signage + wave masks framing a strictly aligned 6-card shelf), *Valorant* (`C11` massive off-center character silhouette bracketed by unequal functional rails), *NieR:Automata* (`F22` protruding active chip slice in a vertical capacity bar).
- **Critical Observation:** Even the most expressive game UIs (`F23`, `F24`, `F22`) **quarantine decorative asymmetry and overlap to framing chrome and focal artwork**, while keeping repeated interactive data (prices, stats, choice rows, slots) strictly aligned for instant scanning.

---

### Axis 6: Fixed Workspaces vs. Flexible / Progressive Information Regions
- **Fixed Multi-Zone Workspaces:** *Elden Ring* (`A02`), *Monster Hunter: World* (`A04`), *The Witcher 3 Quests* (`E18`), *NieR:Automata* (`F22`). Every pane has a predictable permanent home—fast for muscle memory on 16:9 desktop/TV, but demands deliberate multi-tier reorganization (not naive vertical stacking) on tablets and phones.
- **Progressive / Toggleable Regions:** *Horizon FW Skills Hub* (`B07` 6 doors → tree), *Dragon Age: The Veilguard* (`C12` presets → `Customize`), *Horizon FW Map* (`E19` collapsible gradient filter rail), *Civilization VI* (`G27` slide-in production drawer). Progressive disclosure keeps initial screens calm and translates far more naturally across viewport sizes.

---

## 2. Ten Transferable Spatial & Interaction Principles (Non-Prescriptive)

1. **Allocate width by browsing/math demand, not equal column fractions.** Wide catalogs (`A04`, `E21`), detailed stat tables (`A02`), and live spatial canvases (`E19`, `G26`, `G27`) need fluid primary space while flanking status/loadout rails need bounded widths.
2. **Quarantine expressive ornament outside the interactive scanning zone.** Break frames with character art (`F24`) or tilt signage (`F23`), but keep comparison rows, prices, and stat deltas strictly aligned.
3. **Use hairline rules and tabular numerals before heavy boxed cards.** *Elden Ring* (`A02`) and *NieR:Automata* (`F22`) prove that 1px dividers + right-aligned `tabular-nums` outperform card-inside-card boxing in dense RPG inspectors.
4. **Separate actionable checklists from optional narrative prose.** *The Witcher 3* (`E18`) and *Honkai: Star Rail* (`E21`) put the immediate next objective above or beside lore prose so repeat users never hunt through paragraphs.
5. **Encode progression and equipment states across multiple channels.** *Frostpunk* (`G29`: glow + filigree + `SIGNED` text), *Diablo IV* (`B06`: node shape + crimson vein + `3/5` rank), and *Overwatch 2* (`C10`: opacity + role badge) never rely on color alone.
6. **Visualize finite budgets spatially when capacity is a core constraint.** *NieR:Automata*'s proportional memory bar (`F22`) and *God of War Ragnarök*'s 5-segment boss bar (`D17`) turn abstract numbers into instant spatial intuition.
7. **Stack 3–4 short text+stat choices horizontally rather than in narrow vertical columns.** *Hades Boons* (`F24`) aligns right-hand green deltas vertically so players compare 3 builds in under 3 seconds.
8. **Pair headline probabilistic/stat totals with itemized modifiers.** *XCOM 2* (`G28`) displays `85%` beside `AIM +65% / RANGE +20%` so users immediately understand *why* a value changed.
9. **Protect contrast over dynamic/bright art with translucent scrims or polarity inversion.** *Horizon FW* (`E19` horizontal edge gradient), *Returnal* (`D15` dark malfunction strips), *DMC5* (`F25` full-bleed teal focus ribbon), and *Civ VI* (`G27` light parchment tooltip over dark navy drawer) prevent text washout.
10. **Match HUD persistence to cognitive urgency.** Suppress secondary panels during peak focus (`D14`, `D16`), move micro-second feedback near the focal reticle (`D15`), and keep primary actions (`LOCK IN`, `CONTINUE`, `Stop Navigation`, `Fire Weapon`) anchored consistently at the end of the scanning path (`C10`, `C11`, `E21`, `G28`).
