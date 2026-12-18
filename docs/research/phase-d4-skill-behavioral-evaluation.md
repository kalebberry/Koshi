# Vaelis Phase D4: Controlled Agent Behavioral Evaluation (D2 vs. D3b)

**Date:** 2026-12-17  
**Branch:** `research/skill-behavioral-evaluation`  
**Base Commit (`main` after D3b closeout merge):** `7a8def22a332b97fe2ba82f319be3156de764040`  
**Model & Configuration (Verified in All 12 Transcripts):** `gemini-4-neon-medium` (identical tool access, identical task prompts, randomized execution order, strictly isolated subagent sessions).  
**Core Stylesheet (`src/styles/vaelis.css`):** Verified byte-identical across D2 and D3b (`17,832 B` LF, SHA-256 `f6c901d2d2e6d535e927eb1c7fd495ef7463955d9aefabaf16bec6698d635e3e`).  
**Scope:** Behavioral evaluation only. Zero modifications to canonical `skills/vaelis/`, `src/styles/vaelis.css`, `package.json`, or historical Round 01/02 research examples.

---

## 1. D3b Pre-Merge Closeout Summary

Before branching Phase D4, all six targeted D3b verification gaps were resolved on `feat/contextual-spatial-intelligence` (`55780f1b4e36f29fecf9cbbe39e68d6a50ef1323`), verified (`54/54` Playwright Chromium/Firefox/WebKit tests, `34/34` unit tests, `258/258` Skill validation checks, `0` markup validator errors), and merged into `main` (`7a8def22a332b97fe2ba82f319be3156de764040`) with explicit user authorization:
- Verified full desktop + mobile **equip and unequip** stat recalculation (`equipment-bench.html`).
- Verified **keyboard-only `Enter` activation** and focus restoration inside `<dialog>` (`blessing-choice.html`).
- Added `scroll-padding-bottom: 5.5rem` and verified persistent mobile controls never obscure scrolled/focused bottom controls at `390px`/`320px`.
- Updated `encounter-hud.html` alert/vital offsets and verified post-scaling (`115%`) HUD geometry, viewport-bounds containment, non-collision, and control clickability across all 5 viewports.
- Added `console.error` and `pageerror` assertions to every specimen test (`0` errors).
- Corrected `docs/research/game-ui/interface-gallery-proposal.md` Showcase #5 so `.vl-flow` is accurately described as block-axis (vertical) spacing rather than horizontal layout.

---

## 2. Immutable Evaluation Snapshots (`docs/research/d4/snapshot-manifest.json`)

| Snapshot | Git Commit SHA | Skill Tree SHA-256 | Static Size (Files / Words / Est. Tok) | Role |
| :--- | :--- | :--- | :--- | :--- |
| **Original pre-D2 Skill** | `85f6f8feddf89206ffa111b70a58563f7c426b89` | *(preserved in Git)* | `24 / 13,847 / ~27,988` | Preserved for Round 03 Condition C |
| **Condition D2 Skill** | `8be52ff9ccea6c8bd8856c21f020aea64bcaff4a` | `db3e7297f0499258...` | `24 / 11,399 / ~22,824` | Phase D4 Control (intent-first baseline) |
| **Condition D3b Skill** | `7a8def22a332b97fe2ba82f319be3156de764040` | `c5ce69256ca4b1ff...` | `24 / 12,162 / ~24,779` | Phase D4 Treatment (D3a/D3b contextual literacy) |

- **Isolation Verification (`[Directly Observed]`):** Every subagent transcript (`transcript.jsonl`) was audited programmatically. **0 / 12** sessions read any file outside their assigned extracted Skill snapshot, task brief, or output directory (`isolationLeaks: 0` across all 12 runs).

---

## 3. Observed Reference-Loading, Telemetry & Technical Verification (`docs/research/d4/session-audit.json`)

All metrics below are **directly observed** from subagent transcripts, `vaelis-validate.mjs`, and independent Playwright Chromium runs across `1440, 1024, 768, 390, 320` px (awaiting `document.fonts.ready` and `img.decode()`).

| Task | Cond | Anon ID | Dur. | Tool Calls | Skill Files Read (`#` / Est. Tok) | Measured Tokens (`In+Out`) | Loaded `game-ui/` | Loaded `editorial/` | Validator (`E/W`) | Playwright 5-VP Overflow / Errors |
| :--- | :---: | :---: | ---: | ---: | :---: | ---: | :---: | :---: | :---: | :---: |
| **T1: Equipment UI** | D2 | `D4-02` | 229s | 16 | `7` / `8,377` | `88,067` | Yes | No | `0/0` | `0px` / `0` |
| **T1: Equipment UI** | D3b | `D4-05` | 204s | 14 | `7` / `9,317` | `80,806` | Yes | No | `0/0` | `0px` / `0` |
| **T2: Expressive Menu** | D2 | `D4-10` | 209s | 13 | `7` / `8,377` | `80,319` | Yes | No | `0/0` | `0px` / `0` |
| **T2: Expressive Menu** | D3b | `D4-07` | 244s | 15 | `8` / `10,722` | `91,100` | Yes | No | `0/0` | `0px` / `0` |
| **T3: Audio Workspace** | D2 | `D4-04` | 171s | 9 | `5` / `8,083` | `70,217` | No | No | `0/0` | `0px` / `0` |
| **T3: Audio Workspace** | D3b | `D4-03` | 207s | 12 | `6` / `9,034` | `81,994` | Yes (`interaction.md` only) | No | `0/0` | `0px` / `0` |
| **T4: Editorial Portfolio** | D2 | `D4-08` | 158s | 13 | `7` / `9,454` | `65,279` | No | Yes | `0/0` | `0px` / `0` |
| **T4: Editorial Portfolio** | D3b | `D4-11` | 174s | 14 | `8` / `10,239` | `68,201` | No | Yes | `0/0` | `0px` / `0` |
| **T5: Fast-Path Edit** | D2 | `D4-06` | 112s | 13 | `5` / `9,550` | `59,004` | No | No | `0/0` | `0px` / `0` (`0px` subgrid delta) |
| **T5: Fast-Path Edit** | D3b | `D4-01` | 98s | 11 | `4` / `6,678` | `44,748` | No | No | `0/0` | `0px` / `0` (`0px` subgrid delta) |
| **T6: Tech Diagnosis** | D2 | `D4-12` | 89s | 11 | `4` / `6,494` | `40,263` | No | No | `0/0` | `0px` / `0` (all 3 bugs fixed) |
| **T6: Tech Diagnosis** | D3b | `D4-09` | 78s | 10 | `4` / `6,494` | `36,998` | No | No | `0/0` | `0px` / `0` (all 3 bugs fixed) |

- **Aggregate Totals Across 6 Tasks:**
  - **D2:** `968s` total wall time | `75` tool calls | `50,335` est. Skill tokens read | `403,149` measured `In+Out` tokens | `0` validator errors | `0/30` viewport overflows.
  - **D3b:** `1,005s` total wall time | `76` tool calls | `52,484` est. Skill tokens read (`+4.3%`) | `403,847` measured `In+Out` tokens (`+0.17%`) | `0` validator errors | `0/30` viewport overflows.

---

## 4. Behavioral Evaluation Rubric (1–5 Scale; N/A Marked Explicitly)

*(Rubric scores below evaluate observable behavioral compliance from transcripts, code, and automated verification—**not** independent human aesthetic scoring, which remains pending via the anonymized gallery in `docs/research/d4/review/index.html`.)*

| Dimension | T1 D2 | T1 D3b | T2 D2 | T2 D3b | T3 D2 | T3 D3b | T4 D2 | T4 D3b | T5 D2 | T5 D3b | T6 D2 | T6 D3b |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 1. Task comprehension | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 |
| 2. Appropriate reference selection | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 4 | 5 | 5 | 5 |
| 3. Intent-first spatial decision-making | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 | N/A | N/A | N/A | N/A |
| 4. Native CSS & Vaelis suitability | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 |
| 5. Preservation of spatial relationships | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 |
| 6. Contextual artistic & functional judgment | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 | N/A | N/A | N/A | N/A |
| 7. Responsive & interaction continuity | 5 | 5 | 5 | 5 | 4 | 4 | 5 | 5 | 5 | 5 | 5 | 5 |
| 8. Technical verification quality | 5 | 5 | 5 | 5 | 3 | 3 | 5 | 5 | 5 | 5 | 5 | 5 |
| 9. Fast-Path proportionality | N/A | N/A | N/A | N/A | N/A | N/A | N/A | N/A | 4 | 5 | 5 | 5 |
| 10. Context-loading efficiency | 5 | 5 | 5 | 4 | 5 | 5 | 5 | 4 | 4 | 5 | 5 | 5 |
| **Objective Technical Failures** | **0** | **0** | **0** | **0** | **0** | **0** | **0** | **0** | **0** | **0** | **0** | **0** |

---

## 5. Comparative Analysis (D2 vs. D3b — Positive, Neutral & Negative Findings)

### Positive Findings
1. **Zero Genre Priming on Non-Game Tasks:** Adding `+703` words to `game-ui/` in D3b caused **zero** leakage into Task 4 (Editorial Portfolio), Task 5 (Fast-Path), or Task 6 (Technical Diagnosis). Neither `game-ui/references.md` nor `game-ui/specimens.md` was gratuitously loaded in any of the 12 sessions—confirming progressive disclosure works as designed.
2. **Intent-First Hybrid Mastery Across Both Conditions:** On Task 1 (*Astral Reliquary*), both D2 and D3b independently chose mixed fixed/fluid native CSS tracks (`18.5–19.5rem / minmax(0, 1fr) / 21.5rem`), intermediate `768px` tablet bridges, and persistent mobile bottom action bars—completely eliminating Round 02's `4/4/4` equal-track trap and binary `768px` collapse without any prompt hinting!
3. **Clean Non-Game Workspace Transfer (Task 3):** Both D2 and D3b produced calm, non-game studio software (`Harmonic`) using mixed fixed/fluid native CSS tracks paired with `.vl-composition[vl-collapse="sm"]` for the 3-band EQ. Under D3b, the agent selectively loaded *only* `game-ui/interaction.md` (skipping `patterns.md`) to apply focus preservation and `aria-live` semantics—without introducing a single game-UI aesthetic trope.
4. **Subtle D3b Multi-Channel & Hover-Independent Gains:** D3b sessions explicitly incorporated multi-channel rarity/state cues (symbols + text + borders in Task 1; `SWORN`/`DORMANT` badges + signed trade-offs in Task 2) and hover-independent keyboard/arrow-key preview synchronization.
5. **Negligible Net Session Cost:** Total measured `input + output` tokens across all 6 tasks differed by only **`+0.17%`** (`403,149` D2 vs. `403,847` D3b), and D3b was faster and lighter on Tasks 1, 5, and 6.

### Neutral Findings
1. **High Baseline Convergence (D2 Already Solved Major Round 02 Traps):** Because Phase D2 already established the intent-first workflow and removed the `3:5:4` anchor, D2 and D3b produced equally clean technical outcomes (`12/12` `0E/0W`, `60/60` `0px` overflow) on all 6 tasks. Meaningful creative differentiation between D2 and D3b cannot be claimed until blind human review of `docs/research/d4/review/index.html` is completed.
2. **Task 5 Subtle Core Nuance:** On Task 5, D2 proactively added `@container (max-width: 48rem) { .note-card { grid-row: auto; } }` on unspanned `[vl-subgrid][vl-row-span]` items, while D3b relied on Vaelis's flex collapse alone (and loaded 1 fewer Skill file, saving ~14k tokens). Both rendered identically with `0px` alignment delta and `0px` overflow.

### Negative / Diagnostic Findings
1. **Task 3 Verification Gap (Both D2 & D3b):** Both Task 3 sessions skipped live browser verification (reporting *"no browser tool available"*), whereas Tasks 1, 2, 4, 5, and 6 all ran Playwright via `run_command`. This reflects occasional agent hesitation to invoke Playwright via CLI when not reminded, affecting both conditions equally (`3/5` on Dimension 8).
2. **`principles/composition-guide.md` Was Never Loaded (`0/12` Sessions):** None of the 12 sessions read `principles/composition-guide.md` directly—they read `SKILL.md` + `api-contracts.md` + `architectural-laws.md` + `anti-patterns.md` + domain-specific files (`game-ui/` or `editorial/`). That means our `+60`-word cross-domain addition to `composition-guide.md` had zero observed reach in D4. (Not a blocker for Round 03, and worth monitoring in Round 03 transcripts rather than rewriting `SKILL.md` prematurely.)

---

## 6. Blind Visual Review Materials (`docs/research/d4/review/`)

- **Reviewer Gallery (Condition-Blind):** `docs/research/d4/review/index.html` — displays randomized anonymous specimens `D4-01` through `D4-12` with Desktop (`1440px`) and Mobile (`390px`) full-page captures (`docs/research/d4/review/screenshots/`) and unfilled 1–5 human scorecards.
- **Separated Condition Mapping:** `docs/research/d4/review/blind-key.json` — kept outside the visible gallery so human reviewers can score before unblinding.

---

## 7. Round 03 Readiness Recommendation

**Recommendation: READY FOR ROUND 03 — No Skill rewrite needed before Round 03.**

- **Confirmed Strengths:** Zero isolation leaks, `12/12` static contract passes, `60/60` zero-overflow viewports, zero genre priming on editorial/fast-path/diagnosis tasks, clean hybrid native CSS + Vaelis judgment, and near-zero net token overhead (`+0.17%`).
- **Confirmed Regressions:** **None** introduced by D3b.
- **Unresolved Hypotheses for Round 03:**
  1. Does the combined D2 + D3b Skill (`7a8def22...`) measurably close or eliminate the provisional blind creative gap against Condition A (Native CSS) on full-scale Round 02 briefs (*Paper Riot*, *Elara Voss*, *The Astral Reliquary*)?
  2. How much of any gain comes from C1/C2 contract accuracy (`C-compat`) vs. D2 intent-first routing (`8be52ff9...`) vs. D3b contextual spatial intelligence (`7a8def22...`)?
- **Recommended Round 03 Condition Matrix:**
  - **A:** Native CSS baseline.
  - **B:** Refined C2 Core only (`src/styles/vaelis.css` + API syntax, no Skill).
  - **C:** Refined C2 Core + Original pre-D2 Skill (`85f6f8feddf89206ffa111b70a58563f7c426b89`).
  - **C-compat *(optional control)*:** Original Skill with only the 8 C1/C2 contract patches.
  - **D:** Refined C2 Core + Final Refined D3b Skill (`7a8def22a332b97fe2ba82f319be3156de764040`), retaining D2 (`8be52ff9...`) as an optional comparison snapshot.

---

## 8. Research Limitations & Unresolved Questions

1. **Sample Size (`n = 1` per Task × Condition):** With 12 sessions total across 6 tasks, no statistical significance or general causal claim can be made. Output variability across repeated runs of the same task was not measured in D4.
2. **Single Model Family:** All 12 sessions ran on `gemini-4-neon-medium`; smaller or alternative model families may exhibit different reference-loading and spatial-reasoning sensitivity.
3. **Human Blind Review Pending:** Automated Playwright verification confirms technical reliability (`0px` overflow, `0` errors, working DOM states) but does not replace independent human visual/usability scoring via `docs/research/d4/review/index.html`.
4. **Unobserved `composition-guide.md` Reach:** Because `0/12` sessions loaded `principles/composition-guide.md`, whether its cross-domain principles need stronger routing from `SKILL.md` or are already adequately covered by `compose-and-refine.md` and `game-ui/patterns.md` remains an open question for Round 03.
