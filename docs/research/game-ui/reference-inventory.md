# Curated Game Interface Reference Inventory (Phase D3a)

**Inspection Date:** 2026-12-17  
**Research Branch:** `research/game-ui-spatial-intelligence`  
**Baseline Commit (`main` after Phase D2 merge):** `8be52ff9ccea6c8bd8856c21f020aea64bcaff4a`  
**Baseline Versions (Unchanged):** Vaelis Core `v0.2.0` | Vaelis Agent Skill `v0.1.0`  
**Copyright & Ethics Note:** No screenshots were bulk-scraped, stored in this repository, or redistributed. Each selected reference image from `interfaceingame.com` was inspected individually in an ephemeral local session cache and deleted immediately afterward. All trademarks and game visuals belong to their respective owners.

---

## 1. Primary Reference Library Availability

| Library | URL | Access Status (2026-12-17) | Usage in This Study |
| :--- | :--- | :--- | :--- |
| **Interface In Game** | `https://interfaceingame.com/` | **Accessible (`HTTP 200`, `robots.txt` open)** | Primary source for all **29 directly visually inspected** static 1920×1080 interface studies across 21 games. |
| **Game UI Database** | `https://www.gameuidatabase.com/` | **Blocked to automated fetch (`HTTP 403`)** | Not bypassed. Reported transparently as an access limitation; no unseen Game UI Database screenshots are described or fabricated. Referenced only as a human-browsable discovery index. |

### Supplementary Secondary Sources (Verified Public Documentation & Talks)
- **Game Accessibility Guidelines (GAG):** `https://gameaccessibilityguidelines.com/` — Basic/Intermediate/Advanced text scaling, HUD clutter reduction, and non-color state communication guidelines.
- **Xbox Accessibility Guidelines (XAG 101 & XAG 102):** `https://learn.microsoft.com/en-us/gaming/accessibility/guidelines` — Text display sizing/line-spacing (130%–150%) and contrast minimums (4.5:1 / backplate scrims over moving 3D gameplay).
- **David Candland (Bungie), GDC Talk:** *"Tenacious Design and The Interface of Destiny"* (GDC Vault) — Secondary context on Bungie's free-cursor gamepad inventory model and progressive disclosure (clearly separated from static screenshot observations).

---

## 2. Directly Visually Inspected Interface Inventory (29 Studies / 21 Games)

Every entry below was **directly visually inspected** from its exact `interfaceingame.com` screenshot page on `2026-12-17`. Static screenshots confirm visual structure, hierarchy, density, and visible prompts; dynamic interaction behavior not visible in the still frame is explicitly marked as an evidence limitation in each study.

| ID | Category | Game | Interface Studied | Genre / Primary Input Context | Information Density | Exact Source URL |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| **A01** | A. Inventory & Equipment | *Destiny 2* | Character / Loadout | Sci-Fi Looter-Shooter (PC M+KB / Controller-Cursor) | Low–Medium (progressive disclosure) | `https://interfaceingame.com/screenshots/destiny-2-character/` |
| **A02** | A. Inventory & Equipment | *Elden Ring* | Equipment Screen | Action RPG (Controller-first / PC) | High (tabular stats + slot matrix) | `https://interfaceingame.com/screenshots/elden-ring-equipment/` |
| **A03** | A. Inventory & Equipment | *The Legend of Zelda: Tears of the Kingdom* | Inventory (Weapons) | Action-Adventure (Console / Handheld Controller) | Low–Medium (spacious grid) | `https://interfaceingame.com/screenshots/the-legend-of-zelda-tears-of-the-kingdom-inventory/` |
| **A04** | A. Inventory & Equipment | *Monster Hunter: World* | Smithy — Forge Armor | Hunting Action RPG (Controller-first / PC) | Very High (4-band workstation) | `https://interfaceingame.com/screenshots/monster-hunter-world-forge-armor/` |
| **A05** | A. Inventory & Equipment | *The Witcher 3: Wild Hunt* | Inventory | Open-World RPG (PC M+KB / Controller) | Medium–High (4-zone hybrid) | `https://interfaceingame.com/screenshots/the-witcher-3-wild-hunt-inventory/` |
| **B06** | B. Progression & Skill Trees | *Diablo IV* (Beta) | Skill Tree | Isometric ARPG (PC M+KB / Controller) | High (pannable cluster graph) | `https://interfaceingame.com/screenshots/diablo-iv-beta-skill-tree/` |
| **B07** | B. Progression & Skill Trees | *Horizon Forbidden West* | Skills Hub (6-Discipline Selector) | Open-World Action RPG (PC / Console) | Low–Medium (hub before tree) | `https://interfaceingame.com/screenshots/horizon-forbidden-west-skill-tree/` |
| **B08** | B. Progression & Skill Trees | *Hades* | Mirror of Night | Action Roguelike (Controller / PC) | Medium (centered framed table) | `https://interfaceingame.com/screenshots/hades-mirror-of-night/` |
| **B09** | B. Progression & Skill Trees | *Cyberpunk 2077* | Character Attributes / Perks Hub | First-Person RPG (PC M+KB / Console) | Medium (radial node hub + inspector) | `https://interfaceingame.com/screenshots/cyberpunk-2077-perks/` |
| **C10** | C. Character Select & Customization | *Overwatch 2* | Hero Selection (Role Queue) | Team Hero Shooter (PC M+KB / Console) | Medium (bottom role roster + squad bar) | `https://interfaceingame.com/screenshots/overwatch-2-character-selection/` |
| **C11** | C. Character Select & Customization | *Valorant* | Agent Select | Tactical FPS (PC M+KB) | Medium (full-bleed stage + 3 edge zones) | `https://interfaceingame.com/screenshots/valorant-select-character/` |
| **C12** | C. Character Select & Customization | *Dragon Age: The Veilguard* | Character Customization (Appearance) | Fantasy RPG (PC / Console) | Medium (3-zone stepped wizard) | `https://interfaceingame.com/screenshots/dragon-age-the-veilguard-character-customization-3/` |
| **C13** | C. Character Select & Customization | *Honkai: Star Rail* | Protagonist Selection (Receptacle) | Turn-Based Sci-Fi RPG (PC / Mobile / Console) | Very Low (narrative dual-figure stage) | `https://interfaceingame.com/screenshots/honkai-star-rail-character-selection/` |
| **D14** | D. HUDs & Gameplay Overlays | *Ghost of Tsushima* | Boss Duel HUD | Open-World Action (Console / PC) | Ultra-Low (cinematic restraint) | `https://interfaceingame.com/screenshots/ghost-of-tsushima-hud/` |
| **D15** | D. HUDs & Gameplay Overlays | *Returnal* | Boss Combat HUD (*Phrike*) | Third-Person Sci-Fi Roguelike (Console / PC) | Medium (high-urgency peripheral telemetry) | `https://interfaceingame.com/screenshots/returnal-boss/` |
| **D16** | D. HUDs & Gameplay Overlays | *Hollow Knight* | Boss Combat HUD (*False Knight*) | 2D Indie Metroidvania (Controller / PC) | Ultra-Low (single-corner cluster) | `https://interfaceingame.com/screenshots/hollow-knight-boss/` |
| **D17** | D. HUDs & Gameplay Overlays | *God of War Ragnarök* | Boss Combat HUD (*Björn*) | Third-Person Action-Adventure (Console / PC) | Low (segmented boss bar + corner crest) | `https://interfaceingame.com/screenshots/god-of-war-ragnarok-boss-hud/` |
| **E18** | E. Maps & Quest Journals | *The Witcher 3: Wild Hunt* | Quest Journal | Open-World RPG (PC M+KB / Controller) | Medium (3-column list-checklist-prose) | `https://interfaceingame.com/screenshots/the-witcher-3-wild-hunt-quests/` |
| **E19** | E. Maps & Quest Journals | *Horizon Forbidden West* | World Map & Filter Rail | Open-World Action RPG (PC / Console) | High (full-bleed map + 14-row toggle rail) | `https://interfaceingame.com/screenshots/horizon-forbidden-west-map/` |
| **E20** | E. Maps & Quest Journals | *Dragon Age: The Veilguard* | Local Multi-Floor Map (*Lighthouse*) | Fantasy RPG (PC / Console) | Medium (floor stack + peripheral quest tracker) | `https://interfaceingame.com/screenshots/dragon-age-the-veilguard-map/` |
| **E21** | E. Maps & Quest Journals | *Honkai: Star Rail* | Mission / Quest Log | Turn-Based Sci-Fi RPG (PC / Mobile / Console) | Low–Medium (2-pane list-detail + rewards) | `https://interfaceingame.com/screenshots/honkai-star-rail-quest-log/` |
| **F22** | F. Expressive Menus & Artistic UIs | *NieR:Automata* | Skills — Plug-in Chips Menu | Action RPG (PC / Console) | Medium (diegetic OS diagnostic 3-pane) | `https://interfaceingame.com/screenshots/nierautomata-skills-chips/` |
| **F23** | F. Expressive Menus & Artistic UIs | *Splatoon 2* | Clothing Shop (*Ye Olde Cloth Shoppe*) | Multiplayer Shooter (Console / Handheld) | Low–Medium (curved masks + angled signage) | `https://interfaceingame.com/screenshots/splatoon-2-cloth-shop/` |
| **F24** | F. Expressive Menus & Artistic UIs | *Hades* | Boons of Aphrodite Selection | Action Roguelike (Controller / PC) | Medium (overlapping mythic modal + 3 cards) | `https://interfaceingame.com/screenshots/hades-boons-of-aphrodite/` |
| **F25** | F. Expressive Menus & Artistic UIs | *Devil May Cry 5* | Main Menu | Character Action (Console / PC) | Ultra-Low (central emblem + full-bleed ribbon) | `https://interfaceingame.com/screenshots/devil-may-cry-5-main-menu/` |
| **G26** | G. Dense Tactical & Management UIs | *Stellaris* | Planet Summary Workspace | Grand Strategy (PC M+KB) | Very High (floating cockpit over live 3D space) | `https://interfaceingame.com/screenshots/stellaris-planet-summary/` |
| **G27** | G. Dense Tactical & Management UIs | *Sid Meier's Civilization VI* | City Production & Strategic HUD | 4X Turn-Based Strategy (PC M+KB / Console) | High (right drawer + top bar + live hex map) | `https://interfaceingame.com/screenshots/sid-meiers-civilization-vi-choose-production/` |
| **G28** | G. Dense Tactical & Management UIs | *XCOM 2* | Tactical Fire Weapon Overlay | Turn-Based Tactics (PC M+KB / Console) | Medium–High (bottom command dock + world reticle) | `https://interfaceingame.com/screenshots/xcom-2-fire-weapon/` |
| **G29** | G. Dense Tactical & Management UIs | *Frostpunk* | Book of Laws (*Adaptation*) | Survival City-Builder (PC M+KB / Console) | Medium (radial decision tree on textured canvas) | `https://interfaceingame.com/screenshots/frostpunk-book-of-laws/` |

---

## 3. Diversity Summary

- **21 distinct games** across **29 interfaces** (maximum 2 screens from any single game, always in different categories).
- **Genre spread:** Sci-Fi Looter-Shooter, Action RPG, Isometric ARPG, Hunting RPG, Open-World Action-Adventure, Action Roguelike, First-Person RPG, Team Hero Shooter, Tactical FPS, Turn-Based Sci-Fi RPG (cross-platform mobile/PC), 2D Indie Metroidvania, Character Action, Grand Strategy, 4X Strategy, Turn-Based Tactics, Survival City-Builder.
- **Density spread:** Ultra-Low (`D14`, `D16`, `F25`, `C13`), Low–Medium (`A01`, `A03`, `B07`, `D17`, `E21`, `F23`), Medium–High (`A05`, `B08`, `B09`, `C10`, `C11`, `C12`, `D15`, `E18`, `E20`, `F22`, `F24`, `G28`, `G29`), High / Very High (`A02`, `A04`, `B06`, `E19`, `G26`, `G27`).
- **Notable Sampling Gaps (Documented Honestly):**
  - *Persona 5* / *Metaphor: ReFantazio* and *Final Fantasy XVI* were not present in `interfaceingame.com`'s 408-game index, and `gameuidatabase.com` returned `HTTP 403`. Rather than fabricating observations from memory, those titles are excluded from the directly inspected table and noted in Research Limitations.
  - One initially planned *Apex Legends* screen (`apex-legends-shield`) was non-static/unavailable via `data-iesrc`; *God of War Ragnarök* Boss HUD (`D17`) was inspected directly in its place.
