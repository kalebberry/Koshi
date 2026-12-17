# Vaelis Phase D1: Creative Intelligence & Agent Skill Audit

**Date:** 2026-12-17  
**Branch:** `research/skill-intelligence-audit`  
**Base Commit (`main` after Phase C2 merge):** `1286b3a65de8910f6fa0364432e379395796b05f`  
**Baseline Versions:** Vaelis Core `v0.2.0` (`src/styles/vaelis.css`, `17,832 B` LF / `vaelis.min.css`, `12,377 B` LF) | Vaelis Agent Skill `v0.1.0` (`skills/vaelis/`, `24` files, `1,602` lines, `13,847` words, `111,949 B`, ~`27,988` est. tokens)  
**Baseline Skill Validation (`node scripts/validate-skill.mjs skills/vaelis`):** `264` passed checks, `0` warnings, `0` errors (`9,388` words across the 8 canonical files).  
**Scope:** Audit and architecture proposal only. No files in `skills/vaelis/`, `src/styles/vaelis.css`, or `vaelis-examples/` were modified.

> **Evidence Classification Key**
> - **[Measured]:** Direct file counts, byte/word counts, code metrics, or automated browser/validator runs.
> - **[Verified Source]:** Confirmed directly in `skills/vaelis/`, `src/styles/vaelis.css`, or Round 01 / Round 02 source files.
> - **[Agent-Reported]:** First-hand authoring reflections from the 9 isolated Round 02 post-build interviews and Round 01 *Ashes of Aelthorn* interview.
> - **[Provisional Subjective]:** Provisional AI-assisted screenshot assessments from Round 02 (`reveal-mapping.md`) — *not* independent human usability tests.
> - **[Hypothesis]:** Plausible causal mechanism requiring controlled behavioral evaluation in Phase D2/Round 03.

---

## 1. Complete Canonical Skill Inventory (`[Measured]` + `[Verified Source]`)

All 24 files under `skills/vaelis/` (`1,602` lines, `13,847` words, `111,949` bytes, ~`27,988` estimated tokens at ~4 bytes/token):

| File | Lines / Words / Est. Tokens | Purpose & Audience | When Agent Needs It | Content Mix (Tech / Context / Principles / Examples) | Redundancies & Prescriptive Risks | Dependencies |
| :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| `SKILL.md` | 92 / 838 / 1,741 | Primary context router & activation contract (AI agents) | Always loaded first on Vaelis tasks | Tech constraints (Sec 3), Creative authority (Sec 4), Routing matrix (Sec 5), Verification (Sec 6) | Repeats D-1, F-05, `vl-offset` range, subgrid syntax, and "Laws vs. Principles" verbatim from `api-contracts.md` & `composition-guide.md`. Frontmatter & Sec 2 mention "bento grids / magazine layouts" (mild genre priming). | Routes to all child files |
| `README.md` | 85 / 532 / 1,061 | Human installation & package overview | Never needed by coding agents during authoring | Package metadata, platform install paths, Sec 5 summary | Sec 5 repeats technical boundaries already in `SKILL.md` & `api-contracts.md`; still states `vl-offset` `1..6` only. | Links to `editorial/index.md`, `game-ui/index.md` |
| `LICENSE` | 22 / 171 / 270 | MIT legal notice (humans/distributors) | Never needed during authoring | Legal text only | None | None |
| `references/api-contracts.md` | 184 / 1,400 / 2,738 | Authoritative CSS API & syntax specification | Any authoring or debugging task using Vaelis | Pure technical contracts (tokens, `.vl-container`, `.vl-grid`, `.vl-flex-grid`, `[vl-subgrid]`, `.vl-composition`, `vl-ratio`, utilities) | Outdated vs. C1/C2 (still says `vl-offset` strictly `1..6`, omits `full-bleed` `width: 100%` contract, omits debug accuracy/pure-CSS boundary, omits `vaelis.min.css` & `vaelis-validate.mjs`). | None (foundational) |
| `references/architectural-laws.md` | 96 / 843 / 1,587 | Seven engineering invariants & physical bounds | Architectural validation & edge-case checks | Technical guarantees + explicit limitations (Laws I–VII) | Heavily overlaps `api-contracts.md` on Law II (D-1 flex growth), Law III (subgrid syntax), and `anti-patterns.md` on Law I/V. | Referenced by `SKILL.md`, `compose-and-refine.md` |
| `principles/composition-guide.md` | 122 / 1,271 / 2,852 | Spatial reasoning & editorial layout principles | Greenfield or multi-section website composition | Pillars diagram, primitive matrix, hierarchy, rhythm, negative space, layering, responsive context | Repeats Pillars (from `SKILL.md`), Laws vs. Principles disclaimer, and responsive collapse table (from `api-contracts.md`). Strongly editorial in tone (`45–75` ch measure, `7:5`/`8:4`/`9:3`/`10:2`, `align-self: end`, `narrow`/`wide`/`full-bleed` contrast). | Links to `architectural-laws.md`, `editorial/critique.md` |
| `principles/anti-patterns.md` | 156 / 1,811 / 3,465 | 13 failure modes & remedies (largest single file) | Debugging or avoiding known CSS/LLM traps | Mix of deterministic syntax traps (#1–6) and contextual/layout traps (#7–13) | #1, #3, #4, #5, #6 are now **deterministically enforced** by `vaelis-validate.mjs` and duplicated from `api-contracts.md`. #9 (`<figure>` margins) & #13 (`aspect-ratio` + `min-height`) were high-value `[Agent-Reported]` in Round 02. | Links to `api-contracts.md` |
| `workflows/compose-and-refine.md` | 117 / 1,087 / 2,151 | 6-stage authoring lifecycle + Fast-Path | Substantial greenfield layouts | Process workflow + verification checklist | Stage 2 jumps directly from Content to Vaelis Primitives (framework-first); Stage 5 repeats Laws I–V checklist verbatim; no step to choose native CSS vs. Vaelis independently of framework capabilities. | Links to `api-contracts.md`, `editorial/critique.md` |
| `workflows/diagnose-and-fix.md` | 109 / 839 / 1,762 | 6-step defect triage & decision tree | Debugging broken layouts | Diagnostic tree + 5 defect scenarios (A–E) | Scenarios A–E repeat `anti-patterns.md` #3, #5, #6, #7, #9 verbatim; still states offsets `7–12` are not in Core. | Standalone |
| `examples/curated-specimens.md` | 274 / 1,299 / 2,838 | 8 illustrative HTML/CSS specimens | When seeking concrete Vaelis markup examples | Examples with "Why It Works" & "When Inappropriate" | Repeats F-05, subgrid syntax, and D-1 disclaimers. Specimens lean heavily on `8:4`, `4:4:4`, `vl-offset="4" vl-col-span="7"`, `full-bleed`→`narrow`, `align-self: end`. | Standalone |
| `editorial/index.md` | 19 / 230 / 482 | Router & reference protocol for editorial library | Editorial / portfolio / publication briefs | Routing + attribution rules | Clean, concise router; low overhead. | Routes to 4 editorial files |
| `editorial/foundations.md` | 35 / 420 / 785 | Swiss grid / Japanese restraint study prompts | Optional editorial inspiration | Historical principles + `7 + . + 4` schematic + 3 source-text studies | Includes explicit `7 + 1-gap + 4` schematic (editorial gravity toward offset splits). | Links to `composition-guide.md` |
| `editorial/digital-references.md` | 32 / 417 / 836 | 8 candidate digital editorial sites + 3 text studies | Optional editorial inspiration | Candidate URLs + transferable questions | Clean, non-prescriptive; mostly unverified candidate links. | Links to `curated-specimens.md` |
| `editorial/visual-studies.md` | 99 / 701 / 1,367 | 4 SVG schematics + 4 text-diagram patterns | Optional visual pattern exploration | Examples (`8:4`, `vl-offset="2" vl-col-span="8"`, 4-col diagonal, 3-col mixed-ratio, 4-corner hero) | Text explicitly notes "untested" and "not requirements", yet `8:4` and `vl-offset="2" vl-col-span="8"` reinforce repeated proportions. | Links to 4 `.svg` studies, `api-contracts.md`, `compose-and-refine.md` |
| `editorial/studies/*.svg` (4 files) | 8 / 222 / 718 | Abstract SVG diagrams (`hierarchy`, `image-text`, `interval`, `rhythm`) | Visual reference alongside `visual-studies.md` | Pure SVG schematics | Minimal cost; mostly useful to human readers or multimodal inspection. | Referenced by `visual-studies.md` |
| `editorial/critique.md` | 37 / 496 / 889 | Page-level visual review rubric + 7 editorial anti-patterns | Stage 4 refinement of multi-section sites | Critique rubric + context-dependent anti-patterns | High value `[Agent-Reported]` in Round 01 & Round 02; well-balanced with valid exceptions. | Links to `compose-and-refine.md`, `visual-studies.md` |
| `game-ui/index.md` | 14 / 159 / 329 | Router & scope boundaries for game UIs | Interactive game UI / HUD / menu briefs | Routing + anti-editorial-dogma guardrail | Explicitly warns *"Do not force editorial asymmetry into dense tactical screens"* (worked well in Round 02 *Astral Reliquary* C `[Agent-Reported]`). | Routes to 4 game-ui files |
| `game-ui/patterns.md` | 21 / 290 / 460 | 8 game screen archetypes + composition heuristics | Designing game UI screens | Screen table + 6 general heuristics | **Prescriptive ratio leak (line 5):** *"Equipment: List / character / details; 3:5:4 starting hypothesis"*. Omits mixed fixed/fluid pane widths, scroll coupling, persistent mobile action bars, and tablet intermediate states. | Standalone |
| `game-ui/interaction.md` | 14 / 232 / 442 | Input, state, focus, stat-comparison accessibility | Any interactive game UI or app workspace | Strong non-color state & focus principles | High signal-to-noise; directly helped *Astral Reliquary* C implement non-color comparison deltas & focus stability `[Agent-Reported]`. | Links to `critique.md`, `compose-and-refine.md` |
| `game-ui/references.md` | 21 / 283 / 571 | 7 game UI reference candidates + a11y links | Optional game UI art-direction research | Transferable questions + external links | Clean, non-prescriptive. | Standalone |
| `game-ui/specimens.md` | 45 / 306 / 644 | Untested RPG equipment specimen + 4 prompts | Optional game UI markup reference | `3:5:4` HTML snippet + inventory/HUD notes | **Unhelpful anchor:** `3:5:4` snippet puts large `3/4` character portrait in the 5-track center and uses default `48rem` `.vl-composition` collapse (mirroring two weaknesses observed in *Astral Reliquary* C `[Verified Source]`). | Standalone |

**Overlapping Responsibilities Identified (`[Verified Source]`):**
- Technical syntax rules are split across **5 files** (`SKILL.md`, `README.md`, `api-contracts.md`, `architectural-laws.md`, `anti-patterns.md`).
- Debugging guidance is split across **2 overlapping files** (`anti-patterns.md` and `diagnose-and-fix.md`), with Scenarios A–E in `diagnose-and-fix.md` repeating Anti-Patterns #3, #5, #6, #7, and #9 nearly verbatim.
- Compositional principles are split across **4 files** (`composition-guide.md`, `curated-specimens.md`, `editorial/visual-studies.md`, `editorial/critique.md`).

---

## 2. Evidence-Grounded Creative Gravity Audit (13 Patterns)

Evaluating whether the Skill unintentionally encourages defaulting to specific patterns without considering brief fit (remembering that symmetry, grids, and cards are valid when they serve the content):

| # | Pattern Audited | Exact Skill Source Passages (`[Verified Source]`) | Round 01 / Round 02 Evidence | Verdict & Classification |
| :-: | :--- | :--- | :--- | :--- |
| **1** | **Equal-width column arrangements (`4/4/4`)** | `curated-specimens.md:170–208` (`4:4:4` subgrid); `vaelis.css` 12-track uniform `1fr` lattice. | Round 02 *Astral Reliquary* B & C both defaulted to equal `4/4/4` tracks (`~445px` each), whereas Native CSS A (`36/40`) used asymmetric `336px / 1fr / 365px` `[Verified Source]`. | **Core lattice gravity + Skill omission** (Skill never explicitly points out when mixed fixed/fluid native tracks beat equal `1fr` fractions). |
| **2** | **Repeated numerical proportions (`8:4`, `5+6`, `7:5`)** | `composition-guide.md:63` (`7:5`, `8:4`, `9:3`, `10:2`); `editorial/visual-studies.md:8–15` (`8:4`), `27` (`vl-offset="2" vl-col-span="8"`); `curated-specimens.md:249–264` (`8:4`); `editorial/foundations.md:15` (`7 + . + 4`). | Round 01: `5+6 (offset 6)` appeared in **7/7** projects `[Verified Source]`. Round 02: *Paper Riot* B & C both used `8:4` hero splits; *Elara Voss* B & C both used `8:4` and `5 + offset 6 + 6` `[Verified Source]`. | **Real Skill + Core gravity (`[Verified Source]` + `[Hypothesis]`):** Repeated `8:4` examples + old `vl-offset="1..6"` cap anchored agents onto identical 12-col splits. |
| **3** | **Alternating full-width background bands** | `composition-guide.md:51,71` (container width contrast across `.vl-composition` bands); `curated-specimens.md:78–93`. | Round 01: **7/7** projects. Round 02: **6/6** website builds — **including Condition A Native CSS** (*Paper Riot* A & *Elara Voss* A) `[Verified Source]`. | **Model / genre convention, NOT Skill-caused** (appeared identically in Condition A with zero Vaelis exposure). |
| **4** | **Split hero compositions** | `curated-specimens.md:18–29,249–264`; `editorial/visual-studies.md:10–17`. | Round 02 *Paper Riot*: all 3 conditions (A, B, C) used a hero split. *Elara Voss*: all 3 conditions used full-width monumental hero `[Verified Source]`. | **Brief-driven, NOT Skill-forced** (brief content dictated hero structure across all 3 conditions). |
| **5** | **Repetitive card collections** | `editorial/critique.md:28` explicitly warns against equal cards everywhere; `composition-guide.md:50` ("Beyond Cards"). | Round 02 *Paper Riot* C switched mechanics from boxed cards (used in A & B) to an unboxed ruled index `[Verified Source]` `[Agent-Reported]`. | **Skill actively countered** card monotony (beneficial when appropriate). |
| **6** | **Bento-style compositions** | `SKILL.md:7,36` ("bento grids"); `composition-guide.md:38`; `curated-specimens.md:240–264`. | Minimal bento usage in Round 02 (`0/9` pure bento). | **Low gravity in practice**, though `SKILL.md` frontmatter mentioning "bento grids" is unnecessary genre priming. |
| **7** | **Excessive offsets** | `curated-specimens.md:98–118`; `editorial/visual-studies.md:27,58–68`. | Round 01: `vl-offset` used in 7/7 projects. Round 02: used judiciously in *Elara Voss* B & C and *Paper Riot* B (`0` in *Astral Reliquary*). | **Mild gravity**, previously distorted by the `1..6` cap (now resolved by `vl-offset="custom"` in C2). |
| **8** | **Unnecessary subgrid usage** | `SKILL.md:26`; `composition-guide.md:40`; `curated-specimens.md:170–208`. | Round 02 *Paper Riot* B (`core-only`) used `[vl-subgrid="rows"]` on flush character cards and hit `--vl-subgrid-gap` friction `[Agent-Reported]`; *Paper Riot* C used it cleanly; *Elara Voss* & *Astral Reliquary* did not force it (`0` unnecessary uses in C). | **Low gravity in Condition C**; appropriately scoped by `composition-guide.md:112`. |
| **9** | **Feature showcase behavior** | `composition-guide.md:49–51` (lists `narrow`/`wide`/`full-bleed`, `vl-cols="5..16"`, `.vl-gap-0`); `SKILL.md:22–27`. | Round 01 *Ashes of Aelthorn* explicitly reported "showcase pull" toward non-12 cols & `.vl-gap-0` `[Agent-Reported]`. Round 02: *Elara Voss* C reached for `container-type="full-bleed"` because it was a documented variant `[Agent-Reported]`; *Paper Riot* C used `.vl-flex-grid` on short platform pills instead of native flex `[Agent-Reported]`. | **Confirmed mild showcase bias (`[Agent-Reported]`):** Skill's "Possibilities" still implicitly signal *"use Vaelis primitives where possible."* |
| **10** | **Editorial aesthetics outside appropriate contexts** | `SKILL.md:75–78,91` routes *all* authoring to `editorial/critique.md` and `composition-guide.md`; `game-ui/index.md:11` explicitly blocks editorial asymmetry in tactical screens. | Round 02 *Astral Reliquary* C did **not** become editorial (`game-ui/index.md` guardrail worked `[Agent-Reported]`), though `SKILL.md:91` still defaults to `editorial/critique.md` even for non-editorial apps. | **Partially mitigated for Game UIs, still editorial-skewed for general web apps/dashboards.** |
| **11** | **Binary responsive collapse (`N → 1`)** | `api-contracts.md:154–160`; `composition-guide.md:106–110`; `game-ui/specimens.md:5` ("At the default container collapse, panels stack in source order"). | Round 02 *Astral Reliquary* C accepted default `48rem` binary collapse (`3,314px` single column at `768px`), whereas A (`2,587px`) and B (`2,189px`) built 2-row tablet cockpits `[Measured]` `[Verified Source]`. | **Confirmed creative/UX friction (`[Measured]` + `[Verified Source]`):** Skill treats `.vl-composition` binary collapse as the default responsive answer without showing how to bridge tablet states in native CSS. |
| **12** | **Framework-first reasoning** | `workflows/compose-and-refine.md:40–45,60–62` (Stage 2 Step 2 selects Vaelis primitives immediately; native CSS is relegated to Stage 3 Step 4 & Anti-Pattern #12). | Round 02 *Astral Reliquary* B & C started from `.vl-grid[vl-cols="12"]` (`4/4/4`) rather than content-driven track sizing (`336px / 1fr / 365px` in Condition A) `[Verified Source]`. | **Confirmed primary architectural flaw in current Skill.** |
| **13** | **Artificial asymmetry merely to appear creative** | `SKILL.md:62` & `composition-guide.md:72` explicitly warn *against* forced asymmetry. | Neither *Elara Voss* C nor *Astral Reliquary* C forced artificial asymmetry `[Verified Source]`. | **Well-controlled** by existing guardrails; retain those guardrails without repeating them 4 times. |

---

## 3. Instruction Redundancy Analysis (`[Verified Source]` + `[Measured]`)

| Repeated Concept | Number of Files | Exact Locations | Redundancy Impact |
| :--- | :---: | :--- | :--- |
| **Flexbox `flex-grow: 0` (Decision D-1)** | **7 files** | `SKILL.md:49`, `README.md:77`, `api-contracts.md:96–114`, `architectural-laws.md:28–31`, `anti-patterns.md:57–69`, `diagnose-and-fix.md:72–75`, `curated-specimens.md:218` | High token overhead; risk of drift across 7 copies. |
| **`vl-offset` range (`1..6`) & F-05 longhand** | **7 files** | `SKILL.md:51–52`, `README.md:76`, `api-contracts.md:71–76`, `anti-patterns.md:24–29,41–45`, `diagnose-and-fix.md:67–70`, `curated-specimens.md:118`, `compose-and-refine.md:115` | **Directly caused stale-contract drift** — all 7 files are now out of date after Phase C2 added `vl-offset="custom"`. |
| **Subgrid syntax (`grid-template-rows: subgrid`, not `grid-row: subgrid`)** | **6 files** | `SKILL.md:53`, `api-contracts.md:140`, `architectural-laws.md:45`, `anti-patterns.md:49–53`, `compose-and-refine.md:92`, `curated-specimens.md:211` | Now deterministically caught by `vaelis-validate.mjs` (`invalid-subgrid-css`). |
| **"Laws vs. Principles vs. Possibilities" / "Negative space is not dogma"** | **5 files** | `SKILL.md:60–62`, `composition-guide.md:6,84`, `anti-patterns.md:65–69`, `compose-and-refine.md:31,50`, `curated-specimens.md:4` | Useful once in `SKILL.md` + once in `composition-guide.md`; over-repeated elsewhere. |
| **Hallucinated attribute list (`vl-span`, `vl-columns`, etc.)** | **4 files** | `SKILL.md:48`, `api-contracts.md:50,77`, `anti-patterns.md:8–12`, `compose-and-refine.md:62,67` | Now deterministically caught by `vaelis-validate.mjs` (`unknown-vl-attribute`). |
| **Four Foundational Pillars** | **2 files** | `SKILL.md:22–27`, `composition-guide.md:10–32` | ASCII table in `composition-guide.md` duplicates `SKILL.md` lines 22–27. |

**Observation:** We must *not* assume fewer words automatically produce better outputs—but **eliminating duplicate copies of the same technical rule** (keeping one authoritative source in `api-contracts.md` and concise pointers elsewhere) prevents contract drift and frees context budget for genuinely missing spatial/contextual intelligence!

---

## 4. Intent-First Creative Reasoning Architecture (Comparison Against Current Skill)

Comparing the proposed 8-step intent-first workflow against `workflows/compose-and-refine.md`:

| Proposed Intent-First Step | Status in Current Skill (`compose-and-refine.md`) | Gap / Overhead Assessment |
| :--- | :--- | :--- |
| **1. Understand content, audience & desired experience** | **Exists** (Stage 1: Understand, lines 20–31). | Good foundation; retain and keep concise. |
| **2. Determine information & interaction priorities** | **Partially exists** (line 24 mentions content priority; `game-ui/index.md:13` mentions player goal/focus path). | Insufficiently emphasized for interactive apps/dashboards/game UIs in the main workflow. |
| **3. Identify meaningful spatial relationships** | **Implicit** (buried in `composition-guide.md`). | Should precede any mention of `.vl-grid` or column counts. |
| **4. Explore alternative compositions when justified by task complexity** | **Exists** (Stage 2 Step 1, line 39 + Fast-Path, lines 110–116). | **Good** — Fast-Path already avoids elaborate design docs for minor edits; keep Fast-Path prominent. |
| **5. Select an appropriate composition independently of framework capabilities** | **MISSING.** Stage 2 Step 2 jumps directly to Vaelis primitives. | **Critical gap.** Agents should decide spatial geometry (e.g., wide scrollable vault + compact fixed sidebars + persistent mobile action bar) *before* deciding how to implement it. |
| **6. Choose native CSS, Vaelis, or a combination based on implementation suitability** | **Insufficiently emphasized.** Relegated to Stage 3 Step 4 and Anti-Pattern #12 (micro-placements only). | **Critical gap.** Native CSS is not just for "micro-placements"—it is also preferable for mixed fixed/fluid cockpit tracks, intermediate tablet `@media` reorganizations, and pill/tag strips. |
| **7. Render, critique & refine** | **Exists** (Stage 4: Refine & Critique, lines 72–83). | Currently routes all critique to `editorial/critique.md`; should route to domain-appropriate critique (editorial vs. interactive/functional UI) and remind browser harnesses to await `img.decode()` / `document.fonts.ready`. |
| **8. Execute technical verification** | **Exists** (Stage 5: Verify, lines 86–97). | Missing reference to the new standalone executable validator (`vaelis-validate.mjs` / `npm run validate:markup`). |

---

## 5. Executable Rules vs. Contextual Knowledge Matrix

| Knowledge Tier | Examples in Current Skill | Covered by `vaelis-validate.mjs` / Playwright? | Phase D2 Action |
| :--- | :--- | :--- | :--- |
| **1. Deterministic Technical Contracts** | Valid `vl-*` attributes & ranges (`vl-offset="1..6\|custom"`, `--vl-offset >= 0`, `vl-col-span="1..12\|custom"`, `vl-row-span="1..6\|custom"`), Decision D-1 (`flex-grow: 0`), F-05 longhand spans, `grid-template-rows: subgrid`, direct-child `.vl-composition > .vl-grid`, `full-bleed` `width: 100%`. | **Yes** (`vaelis-validate.mjs` checks markup/attributes/ranges/incompatibilities; `306` Playwright tests verify Core CSS). | **Keep ONE authoritative copy** in `references/api-contracts.md` (do NOT delete essential API knowledge just because the validator exists); remove verbatim repeats from other files and reference `vaelis-validate.mjs` in verification. |
| **2. Executable Validation Opportunities** | Unknown `vl-*` attributes, out-of-range literals, `grid-row: subgrid`, Grid attributes in `.vl-flex-grid`, unintended implicit tracks (`offset + span > N`), horizontal overflow (`scrollWidth <= clientWidth`). | **Partially / Yes** (`vaelis-validate.mjs` covers static markup; Playwright covers rendered containment). | Point agents to run `vaelis-validate.mjs` when available; trim redundant anti-pattern prose (#1, #4, #5, #6) to concise pointers. |
| **3. Contextual Design Principles** | Intent-first composition, native CSS vs. Vaelis suitability, `<figure>`/`<blockquote>` UA margin traps (#9), `aspect-ratio` + `min-height` transfer trap (#13), non-color-only state communication (`game-ui/interaction.md`), scrolling/sticky pane relationships, intermediate tablet adaptation. | **No** (contextual engineering & UX judgment). | **Retain and strengthen** — Round 02 interviews proved #9, #13, and `game-ui/interaction.md` prevented real bugs on the first pass `[Agent-Reported]`. |
| **4. Optional Possibilities & Examples** | `curated-specimens.md`, `editorial/foundations.md`, `editorial/digital-references.md`, `editorial/visual-studies.md`, `game-ui/references.md`. | **No.** | Keep strictly opt-in / lazy-loaded; remove fixed-ratio anchors like `3:5:4` in `game-ui/` and diversify examples to include hybrid Vaelis + native CSS patterns. |
| **5. Subjective Decisions (Human/Agent Judgment)** | Aesthetic identity, density vs. breathing room, symmetry vs. asymmetry, typography/color, visual hierarchy trade-offs. | **Never automate.** | Explicitly preserve human & agent creative agency; never prescribe visual taste. |

---

## 6. Contextual Design Intelligence Recommendations (No Fixed-Ratio Prescriptions)

Rather than prescribing genre-specific layout recipes or ratios (never recommending `4/4/4`, `3/6/3`, or `3/5/4` as preferred defaults), the Skill should teach **contextual spatial questions**:

1. **Game Interfaces, Application Workspaces & Dense Information Displays (Lessons from *Astral Reliquary*):**
   - **Content-driven pane widths:** Ask *"Which region holds the primary browsable/variable dataset, and which regions hold bounded controls or fixed-width inspectors?"* When sidebars have natural minimum/maximum bounds while a central list or canvas benefits from all remaining space, native CSS Grid mixed tracks (e.g., fixed/clamped rails flanking a `minmax(0, 1fr)` fluid region) often serve the task better than forcing equal fractional columns.
   - **Scrolling & sticky relationships:** Decide explicitly which regions scroll independently vs. scroll with the document, and whether an inspector or summary stays sticky alongside a long list.
   - **Interaction persistence across viewports:** On narrow mobile screens, stacking panels vertically can bury primary actions (like Equip/Unequip or Save) far below a long list. Evaluate whether a persistent action bar, drawer, or drill-down pattern preserves task speed better than passive jump links.
   - **Intermediate tablet states:** Binary `N → 1` collapse (`48rem`) can waste horizontal space on tablets (`768px–960px`). Show how combining `vl-collapse="sm"` with a targeted native `@media` tablet arrangement preserves multi-pane efficiency without adding breakpoint-specific span attributes to Vaelis Core.
   - **Information density:** Distinguish scannable compact telemetry (numbers, deltas, bars) from prose descriptions—do not let secondary prose push primary controls below the fold.
2. **Editorial Experiences, Artist Portfolios & Marketing Websites:**
   - Let media aspect ratio, subject matter, and reading measure determine framing (framed vs. unframed, wide vs. narrow) rather than forcing uniform cards or alternating splits.
   - Distinguish promotional/marketing conversion clarity from quiet gallery restraint—do not apply museum minimalism to a high-energy game launch or dense commerce catalog.
3. **Experimental & Unconventional Compositions:**
   - Document clearly how `@layer vl-grid` yields to unlayered native CSS for intentional overlap, diagonal placement, custom `grid-template-columns`, or non-standard rhythms—while keeping Law I (`320px` containment) and Law V (logical DOM order) intact.

---

## 7. Core & Skill Contract Reconciliation List (C1 + C2 Deltas)

Every outdated passage in `skills/vaelis/` (`v0.1.0`) resulting from Phases C1 and C2 that Phase D2 must reconcile:

| # | Contract Area | Current Outdated Skill Text (`[Verified Source]`) | Required Phase D2 Update |
| :-: | :--- | :--- | :--- |
| **1** | **Custom Offset (`vl-offset="custom"` + `--vl-offset`)** | `SKILL.md:51`, `README.md:76`, `api-contracts.md:71,76`, `anti-patterns.md:41–45`, `diagnose-and-fix.md:60–62,70` all state `vl-offset` strictly supports `1..6` and `7..12` are undefined. | Update to `1..6` and explicit `vl-offset="custom"` with `--vl-offset` (absolute track start `offset + 1`, negative values clamped to `0`, fractional values rounded per CSS Values 4, non-numeric falls back to `auto`, non-inherited across nested grids). |
| **2** | **Full-Bleed Container Width** | `api-contracts.md:39–48` implies all `.vl-container` variants subtract `--grid-container-offset` from width. | Explicitly document that `container-type="full-bleed"` sets `width: 100%` (parent-relative width with internal `padding-inline`, no `100vw` viewport breakout). |
| **3** | **Debug Visualizer (`vl-debug`)** | `api-contracts.md:183` gives 1 sentence without noting non-12-col/custom/collapsed labels or pure-CSS limitations. | Document accurate labels (`N / 12`, `span N`, `span custom`, `subgrid`, `1 / 1 (declared N)`, `offset N (collapsed)`) and the pure-CSS boundary: badges reflect declared attributes and expected Vaelis collapse rules, not unlayered native CSS overrides. |
| **4** | **Direct-Child Collapse Scope** | Only briefly mentioned in `api-contracts.md:160`; absent from `SKILL.md` and `diagnose-and-fix.md` Scenario D. | Explicitly document `.vl-composition > .vl-grid` direct-child scope (and why it protects nested micro-grids) in `api-contracts.md` and `diagnose-and-fix.md`. |
| **5** | **Subgrid Mobile Gap (`--vl-subgrid-gap`)** | Listed in `api-contracts.md:25` token table only; flush-card collapse behavior undocumented. | Add concise note in `api-contracts.md` Sec 5: collapsing `[vl-subgrid]` becomes a flex column with `gap: var(--vl-subgrid-gap, 0.75rem)`; set `--vl-subgrid-gap: 0` for flush-bordered cards. |
| **6** | **Native CSS Integration & Escape Hatches** | Under-emphasized as a first-class option alongside Vaelis in `compose-and-refine.md` and `game-ui/`. | Elevate `@layer vl-grid` hybrid usage (mixed fixed/fluid tracks, tablet `@media` bridges, native Flexbox for short pill/tag strips) as a core workflow decision, not a last-resort exception. |
| **7** | **Standalone Markup Validator** | Not mentioned anywhere in `skills/vaelis/`. | Reference `vaelis-validate.mjs` / `npm run validate:markup` in `SKILL.md` Sec 6, `api-contracts.md`, and `compose-and-refine.md` Stage 5. |
| **8** | **Minified Distribution** | Not mentioned anywhere in `skills/vaelis/`. | Document both `vaelis.css` (readable, `17,832 B` LF / `2,941 B` Brotli) and `vaelis.min.css` (minified + full MIT notice, `12,377 B` / `2,485 B` Brotli) in `README.md` and `api-contracts.md`. |

---

## 8. Proposed Skill Information Architecture (`v0.2.0` Target)

### Current vs. Proposed Architecture

| Aspect | Current (`v0.1.0`) | Proposed (`v0.2.0`) |
| :--- | :--- | :--- |
| **Primary Router (`SKILL.md`)** | 92 lines; repeats 7 technical constraints; routes all builds to `editorial/critique.md`; frontmatter mentions "bento grids". | Stay `<= 95` lines; neutral frontmatter; **intent-first decision rule** (choose composition first, then native CSS / Vaelis / hybrid); point technical details to `api-contracts.md`; route critique by domain (editorial vs. interactive UI). |
| **Technical Reference Layer** | Split across `api-contracts.md` + `architectural-laws.md` + `anti-patterns.md` + `diagnose-and-fix.md` (heavy duplication). | **Single source of truth** in `references/api-contracts.md` (updated for C1/C2 + validator + minified dist) and `references/architectural-laws.md` (Laws I–VII without repeating API tables). |
| **Authoring Workflow** | `workflows/compose-and-refine.md` jumps straight to Vaelis primitives in Stage 2. | Rewrite Stage 2 to the **8-step intent-first workflow** (with prominent **Fast-Path** for minor edits), explicitly deciding native CSS vs. Vaelis suitability before writing markup. |
| **Troubleshooting & Traps** | Overlapping `principles/anti-patterns.md` (156 lines) + `workflows/diagnose-and-fix.md` (109 lines). | **Consolidate** into `workflows/diagnose-and-fix.md` (triage + high-value non-automated CSS traps like `#9` UA margins and `#13` `aspect-ratio` + `min-height`) and trim `principles/anti-patterns.md` so validator-covered syntax rules point to `api-contracts.md` + `vaelis-validate.mjs` rather than repeating paragraphs. |
| **Domain Literacy (Lazy-Loaded)** | `editorial/` (mature) + `game-ui/` (experimental, thin, includes `3:5:4` ratio anchor). | Keep `editorial/` opt-in; **strengthen `game-ui/`** (and broaden to interactive app/workspace ergonomics: content-driven mixed tracks, scroll/sticky coupling, mobile action persistence, intermediate tablet states) while removing fixed-ratio prescriptions (`3:5:4`). |
| **Examples (`curated-specimens.md`)** | 8 pure-Vaelis editorial specimens leaning on `8:4` and `4:4:4`. | **Rewrite/rebalance** to explicitly show hybrid Vaelis + native CSS specimens (including a tablet-bridge pattern and mixed fixed/fluid workspace) and remove repetitive `8:4` dominance. |

### Retain / Consolidate / Relocate / Rewrite / Remove Summary
- **Retain:** `editorial/index.md`, `editorial/critique.md`, `editorial/foundations.md`, `editorial/digital-references.md`, `editorial/studies/*.svg`, `game-ui/index.md`, `game-ui/interaction.md`, `game-ui/references.md`, `LICENSE`.
- **Rewrite (Targeted):** `SKILL.md` (neutral framing + intent-first routing), `references/api-contracts.md` (all 8 C1/C2 contract updates), `workflows/compose-and-refine.md` (intent-first Stage 2 + validator in Stage 5), `game-ui/patterns.md` & `game-ui/specimens.md` (remove `3:5:4` anchor, add pane-sizing/scroll/tablet/persistence reasoning), `README.md` (updated manifest + distributions).
- **Consolidate:** Deduplicate overlapping technical rules across `references/architectural-laws.md`, `principles/anti-patterns.md`, and `workflows/diagnose-and-fix.md` (retaining high-value traps #9 and #13 and linking to `api-contracts.md` + `vaelis-validate.mjs`).
- **Relocate / Rebalance:** In `examples/curated-specimens.md` and `editorial/visual-studies.md`, explicitly label all examples as non-prescriptive and diversify away from repeated `8:4` splits.
- **Remove:** Outdated `vl-offset` `1..6`-only restrictions, `3:5:4` prescribed starting ratio in `game-ui/patterns.md`, and "bento grids" genre priming in `SKILL.md` frontmatter.

---

## 9. Phase D2 Implementation Proposal & Behavioral Evaluation Plan

### Phase D2 Implementation Sequence
1. Branch `feat/skill-v0.2.0` from `main` after Phase D1 review.
2. Reconcile all 8 Core/Skill contract deltas in `references/api-contracts.md` and update `scripts/validate-skill.mjs` (so `vl-offset="custom"` is accepted in Skill code-block validation and word-count/file-manifest checks match the refined structure).
3. Rewrite `SKILL.md`, `workflows/compose-and-refine.md`, `game-ui/patterns.md`, `game-ui/specimens.md`, and deduplicate `principles/anti-patterns.md` / `workflows/diagnose-and-fix.md`.
4. Run `npm run package:skill` (`validate-skill.mjs` + deterministic archive generation + isolated extraction) and full `npm run build` / `npm test`.
5. Bump Skill version (`0.1.0 → 0.2.0`) only when authorized for release.

### Behavioral Evaluation Plan (Round 03 — Testing D2 Without Confirmation Bias)
To verify whether Phase D2 actually improves creative & spatial outcomes (rather than assuming it does):
- **Design:** Re-run isolated Condition C (`core-and-skill-v0.2.0`) against the exact same Round 02 shared manifests and asset bundles (*Paper Riot*, *Elara Voss*, *The Astral Reliquary*) plus one new non-editorial brief (e.g., dense data/application workspace).
- **Controls:** Compare against preserved Round 02 Condition A (Native CSS) and Round 02 Condition C (`v0.1.0` Skill) using **fixed `img.decode()` + `document.fonts.ready` Playwright captures** (eliminating Round 02's `decoding="async"` artifact).
- **Success Criteria (Falsifiable):**
  1. **Zero** static markup validation errors (`vaelis-validate.mjs`) and **zero** Playwright overflow/console/interaction failures across all 5 viewports.
  2. **Observable reduction in framework-first traps:** e.g., on *Astral Reliquary*, does the agent independently evaluate mixed fixed/fluid tracks, tablet `768px` ergonomics, and mobile action persistence without being told a specific ratio?
  3. **Independent Blind Human Review:** Human evaluators score anonymized specimens (mixing Round 02 A, Round 02 C `v0.1.0`, and Round 03 C `v0.2.0`) using the 8-dimension rubric before unblinding.

---

## 10. Research Limitations & Unresolved Questions

1. **Small Sample & Single Model:** Round 02 tested `n = 1` per brief × condition on a single model family (Gemini 4 Neon, Medium). Skill effects may vary substantially on smaller/faster models vs. frontier reasoning models.
2. **Provisional Scores Are Not Human Usability Tests:** Round 02's blind scores (`36.00` A vs. `34.00` C vs. `33.00` B) were AI-assisted screenshot assessments (with *Paper Riot* B & C confounded by `decoding="async"` capture timing). Independent human blind review remains pending.
3. **Unresolved Question — Token Budget vs. Creative Freedom:** Does deduplicating technical rules in the Skill measurably improve creative quality, or does model training prior dominate once basic API contracts are known? Only controlled Round 03 evaluation can answer this.
4. **Unresolved Question — When Should Agents Skip Vaelis Entirely?** Should `SKILL.md`'s Activation Boundaries explicitly encourage opting out of Vaelis on single-screen dense app cockpits, or is hybrid Vaelis container/flow + native CSS cockpit tracks the cleaner boundary? Phase D2 + Round 03 should test this explicitly.
