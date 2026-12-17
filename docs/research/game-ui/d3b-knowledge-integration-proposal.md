# Phase D3b Knowledge Integration Proposal

> **Status:** Proposal only. **Do not modify canonical `skills/vaelis/` files during Phase D3a.**  
> **Core Constraint:** Keep `SKILL.md` concise (`~60–70` lines), preserve progressive disclosure and model independence, and avoid context bloat, duplicated rules, genre priming, or new showcase pressure.

---

## 1. Integration Mapping: Where Each D3a Finding Belongs

| D3a Research Finding | Target Destination in Phase D3b | Rationale |
| :--- | :--- | :--- |
| **Data-dominant vs. character-dominant allocation** (earn character portrait space; hairline rules + `tabular-nums` before heavy cards; stack 3–4 choice cards horizontally; separate actionable checklists from lore prose; visualize finite budgets spatially) | **`skills/vaelis/game-ui/patterns.md`** (targeted additions — ~120–180 words) | Directly upgrades screen-architecture reasoning without prescribing any fixed column ratios. |
| **Expressive ornament quarantine** (keep rotations, wave masks, and breakout art on framing chrome while keeping interactive data strictly aligned) | **`skills/vaelis/game-ui/patterns.md`** (1 concise bullet) | Prevents agents from either making game UIs blandly corporate or breaking scanability with tilted/overlapping data tables. |
| **Multi-channel state encoding** (`SIGNED` + glow + ornament; node shape + rank counter), **hold-to-confirm** on irreversible spends, **hover-free touch fallbacks** (tap-to-inspect sheets), **roving `tabindex`** in dense slot grids, **XAG 101/102** contrast scrims & `rem` text scaling, and **itemized modifier disclosure** (`85%` beside `+65% / +20%`) | **`skills/vaelis/game-ui/interaction.md`** (targeted additions — ~120–160 words) | Fits `interaction.md`'s exact responsibility (input, state, legibility, accessibility) and stays concise. |
| **Verified `interfaceingame.com` visual study anchors** (replacing or annotating unverified candidate links in `game-ui/references.md` with verified `interfaceingame.com` URLs + clear inspection date + `gameuidatabase.com` human-discovery note) | **`skills/vaelis/game-ui/references.md`** (update table, keep ~25–30 lines) | Upgrades `references.md` from unverified landing-page links to verified interface study prompts while staying strictly opt-in. |
| **Browser-tested hybrid game UI specimens** (e.g., 1 verified Equipment Cockpit with tablet bridge + mobile persistent bar, 1 verified 3-Choice Horizontal Boon Modal, 1 verified Safe-Area HUD Overlay) | **`skills/vaelis/game-ui/specimens.md`** (replace untested sketches with Playwright-verified hybrid patterns) | Eliminates untested markup sketches and demonstrates real Vaelis + native CSS boundaries. |
| **Broader application-workspace principles** (mixed fixed/fluid tracks, persistent docked drawers vs. hover tooltips, intermediate tablet states, persistent mobile action bars, high-contrast tooltip polarity) | **`skills/vaelis/principles/composition-guide.md`** (1–2 brief cross-domain notes, NOT duplicated paragraphs) | Helps non-game dashboards, editors, and SaaS workspaces benefit from D3a findings without forcing them to load `game-ui/`. |
| **Primary router (`skills/vaelis/SKILL.md`)** | **NO structural expansion** (0 new lines; keep `<= 65` lines) | `SKILL.md` already routes game UI / interactive workspace tasks cleanly to `game-ui/index.md` via progressive disclosure. Adding game-UI details to `SKILL.md` would violate neutrality and cause genre priming. |
| **Individual 29 game studies, comparative tables, Gallery proposal, and Astral Reliquary post-mortem** | **Remain in `docs/research/game-ui/`** (research archive only — **NOT** bundled into `skills/vaelis/`) | Protects agent context budgets! Agents need distilled transferable principles, not 15,000 words of commercial game breakdowns. |

---

## 2. Retention & Consolidation Plan for Existing `skills/vaelis/game-ui/`

- **`game-ui/index.md`:** Retain as-is (13 lines, crisp scope boundaries and anti-editorial-dogma guardrail).
- **`game-ui/patterns.md`:** Retain all Phase D2 contextual layout decisions (mixed tracks, fold priority, scroll/sticky coupling, tablet intermediate states, mobile action persistence) and enrich with ~5 concise D3a spatial principles (character-image-earns-space, hairline-vs-cards, horizontal 3–4 choice stacking, checklist-vs-prose separation, ornament quarantine). Target size: `<= 45` lines (`~550–600` words).
- **`game-ui/interaction.md`:** Retain all existing non-color, focus-stability, and comparison guidance; add concise bullets on multi-channel progression states, hold-to-confirm, hover-free touch fallbacks, roving `tabindex` in grids, and XAG 101/102 contrast scrims over dynamic backgrounds. Target size: `<= 25` lines (`~350–400` words).
- **`game-ui/references.md`:** Upgrade candidate links to verified `interfaceingame.com` screen categories/titles while preserving the copyright/originality rule (*"Use original art direction, not replicas of reference games"*).
- **`game-ui/specimens.md`:** Upgrade during Phase D3b to **browser-verified** hybrid specimens (verified via `vaelis-validate.mjs` + Playwright across `1440/768/390/320`), explicitly showing both Vaelis-assisted views and a native-CSS HUD example.

---

## 3. Guardrails for Phase D3b Implementation

1. **Context Budget Ceiling:** Total growth across `skills/vaelis/game-ui/` should stay under **+500–700 words** (~150–200 est. tokens per loaded file), keeping the Game UI loading path well under `~8,000` estimated static tokens.
2. **Zero Ratio Recipes:** Never add fixed ratios (`3:5:4`, `4:4:4`, `2:7:3`, etc.) to any Skill file.
3. **Zero Vaelis Core Changes:** Phase D3a confirmed **zero** Core CSS defects or missing primitives blocking game UI translation; Core `v0.2.0` stays untouched.
4. **Test Before Claiming Improvement:** Any Phase D3b updates should be evaluated in the planned **Round 03** controlled behavioral comparison alongside Phase D2 before bumping versions or claiming creative gains.
