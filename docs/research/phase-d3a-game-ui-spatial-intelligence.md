# Vaelis Phase D3a: Game UI Reference Research & Spatial Intelligence

**Date:** 2026-12-17  
**Branch:** `research/game-ui-spatial-intelligence`  
**Base Commit (`main` after Phase D2 merge):** `8be52ff9ccea6c8bd8856c21f020aea64bcaff4a`  
**Baseline Versions (Unchanged):** Vaelis Core `v0.2.0` (`src/styles/vaelis.css`, `17,832 B` LF) | Vaelis Agent Skill `v0.1.0` (`skills/vaelis/`, `24` files)  
**Scope:** Evidence-grounded visual reference research and knowledge architecture proposal only. Zero modifications to `src/styles/vaelis.css`, `skills/vaelis/`, `package.json`, or `vaelis-examples/`.  
**Guiding Principle:** *Vaelis must serve the composition, rather than the composition serving Vaelis.*

---

## 1. Executive Summary

To strengthen Vaelis's contextual spatial intelligence for interactive game interfaces without turning Vaelis into a game UI component library or prescribing fixed column ratios, we conducted a direct visual study of **29 professional game interfaces across 21 distinct games** spanning all seven target categories (Inventory & Equipment, Character Progression & Skill Trees, Character Selection & Customization, HUDs & Gameplay Overlays, Maps & Quest Journals, Expressive Menus & Artistic Interfaces, and Dense Tactical & Management Interfaces).

### Core Findings
1. **No Universal Ratios Exist in Professional Game UIs:** Commercial studios allocate space purely by **primary player task and visual feedback value**—ranging from *Destiny 2*'s character-dominant flanking rails (`A01`) to *Elden Ring*'s zero-portrait 3-column math workstation (`A02`), *Monster Hunter: World*'s 4-band armor smithy (`A04`), *Hades*'s overlapping 3-row horizontal boon stack (`F24`), and *Ghost of Tsushima*'s 95%-open duel HUD (`D14`).
2. **Expressive Ornament Is Quarantined Outside Scanning Zones:** Even the boldest artistic interfaces (*Splatoon 2* `F23`, *Hades* `F24`, *NieR:Automata* `F22`, *Devil May Cry 5* `F25`) confine angled geometry, wave masks, and breakout character art to framing chrome and focal illustrations while keeping repeated interactive data (prices, stats, choice rows, slots) strictly aligned.
3. **Hybrid Web Architecture Is Optimal — Zero New Vaelis Core APIs Required:** Across all 29 interfaces, Vaelis Core `v0.2.0` already covers its rightful domain cleanly (`.vl-container`, uniform `.vl-grid` slot/item/preset matrices, `.vl-flow`, `[vl-ratio]`, `@layer vl-grid`). Asymmetric mixed-track cockpits, viewport-anchored HUDs, scroll/sticky drawers, and tablet bridges belong in **native CSS**; node graphs, radial trees, and maps belong in **SVG/Canvas/WebGL**; and state/input routing belongs in **application JS**.
4. **Astral Reliquary Round 02 Outcomes Align Directly With Professional Practice:** Condition A (Native CSS, `36/40`) outperformed Conditions B (`31/40`) and C (`33/40`) primarily because it prioritized primary vault width over equal `4/4/4` tracks, integrated the static portrait compactly into the header, built a 2-row tablet bridge (`768px`), and anchored a persistent mobile action bar (`390px`)—every one of which mirrors studied commercial patterns (`A02`, `A03`, `A04`, `E21`).

---

## 2. Deliverable Index (`docs/research/game-ui/`)

| # | Deliverable | File | Summary |
| :-: | :--- | :--- | :--- |
| **1** | Curated Reference Inventory & Library Availability | [`game-ui/reference-inventory.md`](./game-ui/reference-inventory.md) | All 29 directly visually inspected `interfaceingame.com` URLs across 21 games + `gameuidatabase.com` (`HTTP 403`) access report + GAG/XAG/GDC supplementary sources. |
| **2a** | Individual Interface Studies (Categories A, B, C) | [`game-ui/studies-part-1-inventory-progression-character.md`](./game-ui/studies-part-1-inventory-progression-character.md) | 13 studies (`A01–A05`, `B06–B09`, `C10–C13`) following all 18 Section 5 dimensions. |
| **2b** | Individual Interface Studies (Categories D, E, F, G) | [`game-ui/studies-part-2-hud-maps-menus-tactical.md`](./game-ui/studies-part-2-hud-maps-menus-tactical.md) | 16 studies (`D14–D17`, `E18–E21`, `F22–F25`, `G26–G29`) following all 18 Section 5 dimensions. |
| **3–4** | Comparative Spatial Analysis & Transferable Principles | [`game-ui/comparative-spatial-analysis.md`](./game-ui/comparative-spatial-analysis.md) | 6 comparative axes + 10 non-prescriptive transferable spatial and interaction principles. |
| **5–6** | Web Translation Matrix & Responsive/Input Adaptation | [`game-ui/web-translation-and-responsive.md`](./game-ui/web-translation-and-responsive.md) | 5-way suitability matrix (Vaelis vs. Native CSS vs. App Logic vs. SVG/Canvas vs. Core Limits) + viewport (`21:9` → `320px`) & input (M+KB, touch, gamepad, XAG 101/102) adaptation. |
| **7** | Astral Reliquary Research Connection | [`game-ui/astral-reliquary-connection.md`](./game-ui/astral-reliquary-connection.md) | Detailed comparison of Round 02 Conditions A/B/C against studied commercial references. |
| **8** | Proposed Vaelis Interface Gallery | [`game-ui/interface-gallery-proposal.md`](./game-ui/interface-gallery-proposal.md) | 8 original fictional web-game showcase concepts across all gallery categories (proposal only). |
| **9** | Phase D3b Knowledge Integration Proposal | [`game-ui/d3b-knowledge-integration-proposal.md`](./game-ui/d3b-knowledge-integration-proposal.md) | Minimal, progressive-disclosure integration plan for `skills/vaelis/game-ui/` keeping `SKILL.md` unchanged. |

---

## 3. Research Methodology & Evidence Discipline

- **Direct Visual Inspection:** Every one of the **29 studied interfaces** was fetched individually from its canonical `interfaceingame.com` page on `2026-12-17`, visually inspected at 1920×1080, and immediately purged from ephemeral local cache. Zero copyrighted screenshots are stored or redistributed in this repository.
- **Access Restriction Compliance:** `https://www.gameuidatabase.com/` returned `HTTP 403` to automated HTTP requests. Per research ethics and access-control rules, no bypass was attempted, no unseen Game UI Database screenshots were described, and the limitation is reported explicitly.
- **Static vs. Dynamic Separation:** Observations strictly separate what is directly visible in each 1920×1080 still frame (layout regions, alignment, contrast scrims, visible key/button prompts, density) from unobserved dynamic behavior (hover flyouts, animation curves, pan/zoom inertia, controller focus traversal), which is explicitly flagged in each study's *Evidence Limitations*.
- **Secondary Sources Clearly Labeled:** Game Accessibility Guidelines (GAG), Xbox Accessibility Guidelines (XAG 101/102), and Bungie's GDC talk (*Tenacious Design and The Interface of Destiny*) are cited strictly as supplementary engineering/accessibility context.

---

## 4. Key Takeaways for Phase D3b & Future Work

1. **Enrich `skills/vaelis/game-ui/` Concisely (~500–700 Words Max):**
   - Add D3a's distilled spatial heuristics to `game-ui/patterns.md` (earn character portrait space, hairline rules + `tabular-nums` before heavy cards, stack 3–4 choice cards horizontally, separate actionable checklists from prose, quarantine expressive ornament outside scanning zones).
   - Add multi-channel state encoding, hold-to-confirm, hover-free touch fallbacks, roving `tabindex` in dense grids, itemized modifier disclosure, and XAG 101/102 contrast scrims to `game-ui/interaction.md`.
   - Upgrade `game-ui/references.md` with verified `interfaceingame.com` study anchors and upgrade `game-ui/specimens.md` to Playwright-verified hybrid specimens.
   - Keep `SKILL.md` untouched (`64` lines) and leave the 29 detailed studies in `docs/research/game-ui/` so agent context stays lean.
2. **Validate Before Claiming Creative Gains:** Fold Phase D3b's refined `game-ui/` guidance into the planned **Round 03** controlled evaluation (alongside Phase D2) rather than assuming richer reference knowledge automatically improves agent outputs.
3. **Preserve Core Minimalism:** Zero new Vaelis Core layout APIs are justified by this study.

---

## 5. Research Limitations & Unresolved Questions

1. **Single-Library Direct Inspection (`gameuidatabase.com` HTTP 403):** Because Game UI Database blocked automated HTTP requests, all 29 directly inspected frames came from `interfaceingame.com`. Titles absent from `interfaceingame.com`'s 408-game catalog—notably *Persona 5 Royal*, *Metaphor: ReFantazio*, *Final Fantasy XVI*, and *Fire Emblem*—were intentionally omitted rather than described from memory. A human researcher browsing `gameuidatabase.com` interactively can supplement those titles later.
2. **16:9 Static Frame Bias:** All 29 inspected screenshots are 16:9 desktop/console stills (`1920×1080`). Native mobile portrait layouts (e.g., *Honkai: Star Rail* or *Genshin Impact* on 390px touchscreens) and ultrawide (`21:9`) HUD safe-zone behaviors were not directly captured; responsive web adaptations in `web-translation-and-responsive.md` are therefore clearly labeled as proposed engineering translations rather than observed game behavior.
3. **Unobserved Motion & Input Feel:** Static screenshots cannot evaluate focus-ring transition speed, hover-intent delays, controller cursor magnetism (*Destiny 2*), audio feedback, or screen-reader ergonomics.
4. **Unresolved Question — How Much Game UI Guidance Helps vs. Over-Constrains Agents?** Phase D1/D2 showed that concise, principle-based guardrails (`game-ui/interaction.md`, anti-patterns #11/#12) consistently helped agents, whereas concrete ratio anchors (`3:5:4`) harmed spatial exploration. Round 03 behavioral testing must verify that adding ~10 D3a spatial principles to `game-ui/` improves dense interactive web UIs without reintroducing pattern bias.
5. **Unresolved Question — Gallery Timing vs. Website Priorities:** Implementing the 8-piece *Vaelis Interface Gallery* is a substantial engineering effort; it should follow Phase D3b and Round 03 behavioral validation so every public showcase reflects verified, release-ready Core + Skill best practices.
