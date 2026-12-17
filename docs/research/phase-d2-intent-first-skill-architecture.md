# Vaelis Phase D2: Intent-First Skill Architecture & Round 03 Evaluation Proposal

**Date:** 2026-12-17  
**Branch:** `feat/skill-intelligence-v2`  
**Base Commit (`main` after Phase D1 merge):** `85f6f8feddf89206ffa111b70a58563f7c426b89`  
**Versions (Unchanged per Scope Restrictions):** Core `v0.2.0` | Skill `v0.1.0`  
**Core CSS Byte Identity Confirmed:** `src/styles/vaelis.css` = `17,832 B` (LF), SHA-256 `f6c901d2d2e6d535e927eb1c7fd495ef7463955d9aefabaf16bec6698d635e3e` (byte-identical to C2 baseline).  
**Guiding Principle:** *Vaelis must serve the composition, rather than the composition serving Vaelis.*

---

## 1. Before-and-After Measurements (`[Measured]`)

> **Measurement Note:** Token estimates below (`bytes / 4`) are **estimated static file sizes**, not measured live agent context consumption across a session. Smaller file size is not treated as an automatic improvement in creative quality.

| Metric | Baseline (Pre-D2) | Revised (Post-D2) | Delta |
| :--- | ---: | ---: | ---: |
| **Total Skill Files (`skills/vaelis/`)** | 24 | 24 | 0 |
| **Total Lines** | 1,602 | 1,195 | -407 (-25.4%) |
| **Total Words (All 24 Files)** | 13,847 | 11,399 | -2,448 (-17.7%) |
| **Canonical 8-File Words (`validate-skill.mjs`)** | 9,388 | 6,626 | -2,762 (-29.4%) |
| **Total Bytes** | 111,949 B | 91,294 B | -20,655 B (-18.5%) |
| **Estimated Total Package Tokens (~4 B/tok)** | ~27,988 | ~22,824 | -5,164 (-18.5%) |
| **Primary `SKILL.md` (Lines / Words / Est. Tokens)** | 92 / 838 / ~1,741 | 64 / 601 / ~1,247 | -28 lines / -28.4% |
| **Authoritative `api-contracts.md` (Words / Est. Tokens)** | 1,400 / ~2,738 | 1,460 / ~2,919 | +60 words (all 8 C1/C2 contracts reconciled) |
| **`game-ui/patterns.md` + `specimens.md` (Words)** | 596 | 897 | +301 words (contextual spatial intelligence added) |
| **`validate-skill.mjs` Checks (Passed / Warnings / Errors)** | 264 / 0 / 0 | 243 / 0 / 0 | 0 errors, 0 warnings |

*(The check count moved from 264 to 243 strictly because deduplicated files contain fewer redundant relative Markdown links and code blocks to check; zero technical assertion categories were removed or weakened.)*

### Typical Reference-Loading Paths (Estimated Static Tokens)

| Task Type | Files Loaded | Pre-D2 Est. Tokens | Post-D2 Est. Tokens |
| :--- | :--- | ---: | ---: |
| **Minor / Fast-Path Edit** | `SKILL.md` + `api-contracts.md` | ~4,479 | **~4,166** |
| **New Editorial / Portfolio Site** | `SKILL.md` + `compose-and-refine.md` + `composition-guide.md` + `api-contracts.md` + `editorial/critique.md` | ~10,371 | **~7,874** |
| **New Game UI / Interactive Workspace** | `SKILL.md` + `compose-and-refine.md` + `api-contracts.md` + `game-ui/{index,patterns,interaction}.md` | ~7,861 | **~7,270** |
| **Layout Triage / Debugging** | `SKILL.md` + `diagnose-and-fix.md` + `anti-patterns.md` + `api-contracts.md` | ~9,706 | **~6,494** |

---

## 2. Reconciled Contracts, Deduplication & Preserved Guidance

### All 8 C1/C2 Contract Inconsistencies Resolved (`references/api-contracts.md` as Single Source of Truth)
1. **Explicit `vl-offset="custom"` + `--vl-offset`:** Documented nonnegative integer recommendation, nested-grid `--vl-offset: initial` isolation, and observed cross-engine browser degradation (missing/negative -> line 1; fractional -> CSS Values 4 rounding; invalid -> `auto`; `offset + span > N` -> implicit tracks) without recommending invalid inputs.
2. **Full-bleed container width:** Clarified `container-type="full-bleed"` sets `width: 100%` (parent-relative width with internal `padding-inline`, no `100vw` viewport breakout).
3. **Debug visualizer (`vl-debug`):** Documented accurate non-12-col, custom, subgrid, and collapsed labels plus the pure-CSS boundary vs. unlayered native CSS overrides.
4. **Direct-child `.vl-composition > .vl-grid` collapse scope:** Documented explicitly in `api-contracts.md`, `architectural-laws.md`, and `diagnose-and-fix.md`.
5. **Subgrid mobile gap customization:** Documented `--vl-subgrid-gap: 0` for flush-bordered cards in `api-contracts.md`, `diagnose-and-fix.md`, and `curated-specimens.md`.
6. **Native CSS integration (`@layer vl-grid`):** Elevated native CSS and hybrid authoring (mixed fixed/fluid tracks, tablet `@media` bridges, native Flexbox pill strips) across `SKILL.md`, `compose-and-refine.md`, `composition-guide.md`, and `game-ui/`.
7. **Standalone consumer markup validator (`vaelis-validate.mjs`):** Integrated into `SKILL.md`, `api-contracts.md`, `compose-and-refine.md`, `diagnose-and-fix.md`, `anti-patterns.md`, and `README.md`, with explicit static-analysis limitations and screenshot `img.decode()` / `document.fonts.ready` guidance.
8. **Readable & minified distributions:** Documented `vaelis.css` (`17,832 B` LF / `2,941 B` Brotli) and `vaelis.min.css` (`12,377 B` LF / `2,485 B` Brotli with full MIT notice) in `SKILL.md`, `api-contracts.md`, `architectural-laws.md`, and `README.md`.

### Repeated Technical Rules Consolidated
- Decision D-1 (`flex-grow: 0`), F-05 longhand spans, `vl-offset` bounds, `grid-template-rows: subgrid`, and hallucinated attribute lists were previously duplicated across **4–7 files**. All now live authoritatively in `references/api-contracts.md` with concise pointers elsewhere.
- **Preserved High-Value Guidance:** Retained `<figure>`/`<blockquote>` UA margin traps (`anti-patterns.md` #11), `aspect-ratio` + `min-height` multi-axis transfer mechanics (`anti-patterns.md` #12), focus stability & non-color state communication (`game-ui/interaction.md`), `editorial/critique.md`, and the Fast-Path workflow.
- **Removed Prescriptive Anchors:** Removed `3:5:4` starting ratio from `game-ui/patterns.md` and `game-ui/specimens.md` (without replacing it with another preferred ratio) and removed "bento grids / magazine layouts" genre priming from `SKILL.md`.

---

## 3. Regression & Validation Report

- **Core CSS Byte Identity:** `src/styles/vaelis.css` verified byte-identical (`17,832 B`, SHA-256 `f6c901d2...`).
- **Unit Tests (`npm run test:unit`):** **`34 / 34` passed** (`17` grid-math + `7` compositions + `10` consumer markup validator).
- **Skill Validation & Packaging (`npm run package:skill`):** **`243 / 243` checks passed**, `0` warnings, `0` errors; deterministic `vaelis-skill-v0.1.0.zip` and `.tar.gz` built, extracted in isolation, and re-validated (`243 / 243` passed).
- **Astro Check & Production Build (`npm run build`):** `astro check` (`0` errors, `0` warnings, 1 pre-existing deprecation hint) and `astro build` (`8 / 8` routes built cleanly).
- **Research Baseline Integrity:** Zero modifications to `vaelis-examples/` or Round 02 blind scores.

---

## 4. Phase D3 Recommendations

1. **Deeper Domain Literacy:** Expand `editorial/` and `game-ui/` (or add a compact `workspaces/` module) only where behavioral evidence from Round 03 demonstrates real gaps—covering dense data tables, multi-panel web apps, and unconventional/experimental portfolios without introducing ratio recipes.
2. **Specimen Redevelopment:** Add browser-tested hybrid specimens (verified by Playwright) across editorial, marketing, portfolio, and interactive UI domains, replacing any remaining untested sketches.
3. **Version & Release Alignment:** After Round 03 validation, bump Core and Skill versions together and expose `vaelis.min.css` and `vaelis-validate.mjs` prominently on the public download page.

---

## 5. Controlled Round 03 Behavioral Evaluation Proposal (Not Yet Executed)

To test whether the Phase D2 intent-first Skill actually improves spatial and creative outcomes without claiming improvement prematurely:

### Experimental Conditions
| Condition | Stack | Purpose |
| :--- | :--- | :--- |
| **A — Native CSS** | Plain HTML, native CSS, vanilla JS | Unbiased baseline control (can reuse/compare against preserved Round 02 A + run on any new brief). |
| **B — Refined Core Only** | Refined Core (post-C2 `vaelis.css`) + `api-contracts.md` syntax only, no Skill | Measures Core C1/C2 improvements (`full-bleed`, `vl-offset="custom"`, `vl-debug`) without Skill guidance. |
| **C — Refined Core + Original Skill (`v0.1.0`)** | Refined Core + immutable baseline `skills/vaelis/` (`85f6f8f`) | Measures original Skill behavior on refined Core. **Compatibility limitation:** original Skill does not mention `vl-offset="custom"`, `vaelis-validate.mjs`, or `full-bleed` `width: 100%`—document this explicitly so contract awareness isn't conflated with creative intelligence. |
| **C-compat — Refined Core + Compatibility-Only Skill *(optional control)*** | Original Skill with *only* the 8 C1/C2 contract patches (no intent-first rewrite) | Cleanly isolates the effect of C1/C2 contract accuracy from the effect of D2's intent-first architecture. |
| **D — Refined Core + Refined Skill (D2)** | Refined Core + `feat/skill-intelligence-v2` Skill | Tests the full Phase D2 intent-first Skill architecture. |

### Protocol Controls
- **Identical Briefs & Assets:** Reuse Round 02's fixed content manifests, raster assets, and `reliquary-data.js` (*Paper Riot*, *Elara Voss*, *The Astral Reliquary*) plus optionally one new dense workspace brief; preserve Round 02 results untouched as historical evidence.
- **Equivalent Execution:** Same model, reasoning configuration, independent isolated subagent sessions (zero cross-session leakage), and comparable tool budgets.
- **Fixed Verification & Capture Harness:** Run `vaelis-validate.mjs` (for B/C/D) plus Playwright across `1440, 1024, 768, 390, 320` awaiting `Promise.all(imgs.map(i => i.decode()))` and `document.fonts.ready` before full-page screenshots (eliminating Round 02's `decoding="async"` artifact).
- **Blind Human Evaluation:** Randomize anonymous IDs in a blind comparison gallery with unfilled 8-dimension human scorecards before unblinding; report descriptive results honestly without claiming statistical significance from `n = 1` per cell.
