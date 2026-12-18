# Vaelis Phase E2: Round 03 Unblinding & Final Comparative Synthesis

**Date:** 2026-12-18  
**Branch:** `research/round-03-comparative`  
**Base Commit (`main`):** `face51f1acbeabb304a908189d63a1a0ea4bd1e0`  
**Pre-Unblinding Report (Preserved Unchanged):** [`phase-e-round-03-comparative.md`](./phase-e-round-03-comparative.md)  
**Scope:** Unblinding, comparative synthesis, and release-readiness assessment only. Zero modifications to `src/styles/vaelis.css`, `skills/vaelis/`, `package.json`, or historical Round 01/02/03 implementations.

> **Evidence Classification Key**
> - **`[Measured]` (Directly Measured Engineering Outcomes):** File sizes, compressed artifact sizes, layout declaration/query counts, validator runs, transcript telemetry, and Playwright DOM/viewport checks.
> - **`[AI-Visual]` (Subjective AI-Assisted Visual Assessments):** Frozen pre-unblinding 1–5 screenshot scores (not independent human scores or live usability evaluations).
> - **`[Agent-Reported]` (Agent-Reported Explanations):** Self-reported design rationales and friction notes from the 18 post-build interviews.
> - **`[Hypothesis]` (Research Hypotheses):** Plausible explanatory patterns observed in this `n = 1` sample that cannot be claimed as proven causation.
> - **`[Unverified]` (Unverified Generalizations):** Broader claims (multi-model behavior, human usability preference, statistical significance) not established by this experiment.

---

## 1. Frozen Pre-Unblinding Visual Assessments & Review Limitations

All scores below are preserved **verbatim** from the condition-blind AI-assisted screenshot review prior to unblinding. They are **provisional AI-assisted visual assessments**, not independent human usability tests or live interactive evaluations.

- **Review Limitations:** (1) No independent human numerical scores supplied; (2) live interactivity was not executed by the visual reviewer; (3) `R3C-02` lacked its full desktop capture during review; (4) `R3C-05` lacked its tablet capture during review; (5) gradient placeholders limit some artwork assessments; (6) `n = 1` per brief × condition cannot establish statistical significance or general causal superiority.

---

## 2. Complete Condition Reveal Mapping

### Controlled Implementations (`529 / 600` = `88.17%`)

| Anon ID | Brief | Condition | Immutable Skill Snapshot | Scores (Dims 1–8) | Total (/40) |
| :---: | :--- | :---: | :--- | :---: | ---: |
| `R3C-01` | Paper Riot | **B** (Core Only) | `api-contracts.md` only | `5,4,5,4,5,5,3,3` | **34** |
| `R3C-02` | Elara Voss | **C-compat** | `85f6f8f` + 7 C1/C2 patches | `4,5,5,5,5,5,3,3` | **35** |
| `R3C-03` | The Astral Reliquary | **C-compat** | `85f6f8f` + 7 C1/C2 patches | `4,3,5,3,4,5,4,4` | **32** |
| `R3C-04` | The Astral Reliquary | **B** (Core Only) | `api-contracts.md` only | `4,3,5,3,4,5,4,5` | **33** |
| `R3C-05` | Elara Voss | **B** (Core Only) | `api-contracts.md` only | `4,5,5,5,5,5,4,3` | **36** |
| `R3C-06` | The Astral Reliquary | **C** (Orig Skill) | `85f6f8f` (pre-D2) | `4,4,5,3,5,5,3,4` | **33** |
| `R3C-07` | Paper Riot | **A** (Native CSS) | None | `5,5,5,4,5,5,3,3` | **35** |
| `R3C-08` | Paper Riot | **D** (Final D3b Skill) | `7a8def2` (D3b) | `5,5,5,5,5,5,3,3` | **36** |
| `R3C-09` | Elara Voss | **D** (Final D3b Skill) | `7a8def2` (D3b) | `4,4,5,5,5,5,4,3` | **35** |
| `R3C-10` | The Astral Reliquary | **D** (Final D3b Skill) | `7a8def2` (D3b) | `4,5,5,4,4,5,4,5` | **36** |
| `R3C-11` | Paper Riot | **C** (Orig Skill) | `85f6f8f` (pre-D2) | `5,5,5,5,5,5,4,3` | **37** |
| `R3C-12` | Paper Riot | **C-compat** | `85f6f8f` + 7 C1/C2 patches | `5,5,4,5,5,5,4,3` | **36** |
| `R3C-13` | Elara Voss | **C** (Orig Skill) | `85f6f8f` (pre-D2) | `5,5,5,5,5,5,5,3` | **38** |
| `R3C-14` | Elara Voss | **A** (Native CSS) | None | `4,5,5,5,5,5,4,3` | **36** |
| `R3C-15` | The Astral Reliquary | **A** (Native CSS) | None | `5,5,5,5,5,5,3,4` | **37** |

### Exploratory Implementations — *Astrolabe of the Sunken Choir* (Kept Strictly Separate: `109 / 120` = `90.83%`)

| Anon ID | Condition | Immutable Skill Snapshot | Scores (Dims 1–8) | Total (/40) | Reviewer Note |
| :---: | :---: | :--- | :---: | ---: | :--- |
| `R3E-02` | **A** (Native CSS) | None | `5,5,4,5,4,5,4,4` | **36** | Auto-transforms to vertical Meridian list on mobile |
| `R3E-03` | **B** (Core Only) | `api-contracts.md` only | `5,5,5,5,4,5,4,4` | **37** | **Preferred overall**; visible Tier Ledger toggle |
| `R3E-01` | **D** (Final D3b Skill) | `7a8def2` (D3b) | `5,5,4,5,4,5,4,4` | **36** | Visible Astrolabe Dial / Canticle Index toggle |

---

## 3. Controlled Comparative Scoring Matrix

### Per-Brief Comparison

| Brief | A (Native CSS) | B (Core Only) | C (Orig Skill) | C-compat | D (Final D3b) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Paper Riot** | 35 (`R3C-07`) | 34 (`R3C-01`) | **37** (`R3C-11`) | 36 (`R3C-12`) | 36 (`R3C-08`) |
| **Elara Voss** | 36 (`R3C-14`) | 36 (`R3C-05`) | **38** (`R3C-13`) | 35 (`R3C-02`) | 35 (`R3C-09`) |
| **The Astral Reliquary** | **37** (`R3C-15`) | 33 (`R3C-04`) | 33 (`R3C-06`) | 32 (`R3C-03`) | **36** (`R3C-10`) |
| **Controlled Total (/120)** | **108** | **103** | **108** | **103** | **107** |
| **Controlled Average (/40)** | **36.00** | **34.33** | **36.00** | **34.33** | **35.67** |

### Per-Dimension Controlled Averages (1–5 Scale)

| Condition | 1. Identity | 2. Composition | 3. Typography | 4. Space | 5. Artwork | 6. Genre Fit | 7. Responsive | 8. Usability |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **A (Native CSS)** | 4.67 | **5.00** | **5.00** | 4.67 | **5.00** | **5.00** | 3.33 | 3.33 |
| **B (Core Only)** | 4.33 | 4.00 | **5.00** | 4.00 | 4.67 | **5.00** | 3.67 | **3.67** |
| **C (Orig Skill)** | 4.67 | 4.67 | **5.00** | 4.33 | **5.00** | **5.00** | **4.00** | 3.33 |
| **C-compat** | 4.33 | 4.33 | 4.67 | 4.33 | 4.67 | **5.00** | 3.67 | 3.33 |
| **D (Final D3b)** | 4.33 | 4.67 | **5.00** | 4.67 | 4.67 | **5.00** | 3.67 | **3.67** |

---

## 4. Measured Engineering & Complexity Comparison (`[Measured]`)

All metrics below are directly measured from `vaelis-examples/round-03/sealed/engineering-metrics.json`. Compressed values represent **compressed artifact sizes** computed offline—not measured network transfer costs—using Node.js `v24.3.0` `zlib` (`gzipSync` at compression level `9`, and `brotliCompressSync` at default Brotli quality `11` on UTF-8 text; shared `vaelis.css` = `17,832 B` raw / `3,589 B` gzip / `2,941 B` Brotli).

### Controlled Condition Averages (3 Briefs Each)

| Metric | A (Native CSS) | B (Core Only) | C (Orig Skill) | C-compat | D (Final D3b) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| **Project-Authored CSS (Raw / Brotli Artifact)** | `28,232 B` / `4,554 B` | `29,224 B` / `4,713 B` | `24,946 B` / `4,186 B` | `25,242 B` / `4,245 B` | `27,711 B` / `4,625 B` |
| **Combined CSS Artifact (Raw / Brotli)** | **`28,232 B` / `4,554 B`** | `47,057 B` / `7,459 B` | `42,779 B` / `6,939 B` | `43,075 B` / `6,998 B` | `45,544 B` / `7,360 B` |
| **Project Layout Declarations** | `131.7` | `107.7` (`-18%`) | **`79.0`** (`-40%`) | **`79.0`** (`-40%`) | `99.0` (`-25%`) |
| **Project `@media` / `@container` Queries** | `5.3` / `0.0` | `4.0` / `0.0` | `3.3` / `0.3` | `4.0` / `0.7` | `5.0` / `0.0` |
| **Avg HTML / JS Bytes** | `22,195 B` / `19,208 B` | `26,889 B` / `19,735 B` | `24,669 B` / `18,933 B` | `24,416 B` / `18,548 B` | `25,737 B` / `19,526 B` |
| **Avg Duration / Tool Calls** | `264s` / `14.3` | **`258s`** / **`12.7`** | `275s` / `21.3` | `283s` / `19.7` | `272s` / `20.0` |
| **Avg Measured Tokens (`In + Out`)** | **`92,672`** | `104,541` | `119,130` | `115,082` | `105,501` |
| **Avg Skill / Doc Files Read** | `0.0` | `1.0` | `5.7` | `5.7` | `7.0` |
| **Validator (`0E/0W`) / 3-Engine Overflow** | N/A / `0px` | `3/3` / `0px` | `3/3` / `0px` | `3/3` / `0px` | `3/3` / `0px` |

### Engineering Trade-Off Summary
- **Where Vaelis Reduced Authored Layout Code (`[Measured]`):** Across all four Vaelis conditions, project-authored layout declarations were approximately **`18%–40%` lower** than Condition A (`107.7` in `B` / `-18%`, `99.0` in `D` / `-25%`, and `79.0` in `C` & `C-compat` / `-40%`, vs. `131.7` in `A`), with zero markup validation errors (`14/14` `0E/0W`) and zero cross-engine overflow (`170/170` viewport checks). Fewer declarations do not by themselves establish higher design quality or developer productivity.
- **Where Vaelis Added Artifact & Session Overhead (`[Measured]` + `[Hypothesis]`):** Because visual styling dominates project CSS (~`4.2–4.7 KB` Brotli artifact size across all conditions), including `vaelis.css` added **`+2.4–2.9 KB` Brotli** to combined CSS artifact size. Loading the Skill also added `~13k–26k` measured session tokens vs. Native CSS—though **Condition D (`105.5k`) used `~13.6k` fewer tokens (`-11.4%`) than Original Skill C (`119.1k`)** despite reading more modular files (`7.0` vs. `5.7`), an outcome consistent with D2's deduplication goal (`[Hypothesis]`).
- **Why Condition D Used More Layout Declarations Than C (`99.0` vs. `79.0`) (`[Measured]` + `[Agent-Reported]`):** On *The Astral Reliquary*, Condition D wrote native CSS mixed fixed/fluid cockpit tracks and `7` `@media` queries for tablet/mobile adaptation rather than relying on `.vl-composition`'s `4/4/4` binary collapse—trading `+30` project layout declarations while scoring `36` vs. `33` (`[AI-Visual]`).

---

## 5. Investigation of Observed Spatial & Interactive Behaviors

Directly verified against source files, post-build interviews (`vaelis-examples/round-03/sealed/interviews/`), and targeted Playwright DOM checks:

### Paper Riot (`R3C-01` B, `R3C-07` A, `R3C-08` D, `R3C-11` C, `R3C-12` C-compat)
- **Universal 3-Card Character & 4-Panel Mechanics Convergence (`[Measured]` + `[Hypothesis]`):** All 5 conditions (including Native CSS `R3C-07`) used 3 equal character cards and a 4-panel mechanics grid—suggesting this structure was largely **brief-driven** (3 peer characters + 4 mechanics in `content-manifest.json`), rather than uniquely Skill-imposed.
- **Why `R3C-11` (C, `37/40`, preferred `[AI-Visual]`) and `R3C-12` (C-compat, `36/40`) Were Closely Aligned (`[Measured]` + `[Agent-Reported]` + `[Hypothesis]`):** Both ran on the original pre-D2 Skill (`composition-guide.md` + `curated-specimens.md`), which highlights flush `.vl-gap-0` hairline grids and `5:7` hero splits. Both independently chose a `5:7` hero spread (placing description/actions before artwork on tablet) and unequal `7:5 / 5:7` flush-connected mechanics panels—consistent with **original Skill compositional gravity** (which aligned well with this zine/editorial brief in the visual review).

### Elara Voss (`R3C-02` C-compat, `R3C-05` B, `R3C-09` D, `R3C-13` C, `R3C-14` A)
- **Shared Editorial Openings (`[Measured]` + `[Hypothesis]`):** All 5 conditions opened with calm Warm Linen typography over the full-width `16/9` Basalt Citadel (likely reflecting `content-manifest.json` art direction and model editorial priors).
- **Why `R3C-13` (C, `38/40`, preferred `[AI-Visual]`) Stood Out (`[Agent-Reported]`):** Condition C's interview credits `composition-guide.md` and `editorial/critique.md` for modulating `.vl-container` widths (`wide` `1440px` for monumental plates vs. default `1200px` for prose), separating the display headline from intro prose, and displaying the featured artwork earlier at tablet width (`768px`). *(Review limitation: `R3C-02` C-compat lacked its full desktop capture and `R3C-05` B lacked its tablet capture during review; no numerical penalty is estimated for this incomplete coverage.)*

### The Astral Reliquary (`R3C-03` C-compat, `R3C-04` B, `R3C-06` C, `R3C-10` D, `R3C-15` A)
- **Equal-Track Gravity vs. Content-Driven Widths (`[Measured]` + `[Agent-Reported]`):**
  - `R3C-04` (`B`, `33/40`), `R3C-06` (`C`, `33/40`), and `R3C-03` (`C-compat`, `32/40`) all used equal `4 : 4 : 4` 12-track `.vl-grid` columns.
  - `R3C-10` (**`D`**, `36/40`, preferred functionally `[AI-Visual]`) and `R3C-15` (**`A`**, `37/40`, preferred artistically `[AI-Visual]`) both allocated a **wider fluid center inventory** (`minmax(0, 1fr)`), with `R3C-15` framing a prominent character portrait flanked by 3+3 equipment slots and `R3C-10` reporting that D3b's `game-ui/patterns.md` encouraged bounded rails around a fluid center pane.
- **Verified Defect in `R3C-06` (C) Mobile Portrait Overlap (`[Measured]` + `[Agent-Reported]`):** At `390px`, `.portrait-frame` (`right: 190.2px`) physically overlapped `.portrait-summary` (`left: 172.9px`) by `17.3px`. The agent's interview explains it removed an inner `.vl-composition[vl-collapse="sm"]` wrapper because a 4-col desktop track (`~410px < 32rem`) triggered premature collapse—leaving `.portrait-strip` locked in a 12-track `5+7` `.vl-grid` (`14.06px`/track) on mobile.
- **Verified Mobile Action Bar & Truncation Findings (`[Measured]`):**
  - `R3C-04` (`B`) and `R3C-10` (`D`) both rendered a `55.5px` fixed `.mobile-action-bar` at `390px`. `R3C-04` added `body { padding-bottom: 72px; }` to clear it, whereas `R3C-10` left `body { padding-bottom: 0px; }` (`lastBtnBottom: 834px` vs. bar `top: 788.5px`, partially obscuring bottom-most scrolled controls).
  - Both `R3C-04` (`B`) and `R3C-10` (`D`) truncated **6 of 6** equipment slot item names in 2-col tiles at `390px`; `R3C-15` (`A`), `R3C-06` (`C`), and `R3C-03` (`C-compat`) had `0` truncated slot names.
  - `R3C-03` (`C-compat`) retained a `440px` nested scroll container on `.inventory-list` (`scrollHeight: 1,347px`) at `390px`, creating a touch nested-scroll friction point.

### Exploratory: Astrolabe of the Sunken Choir (`R3E-01` D, `R3E-02` A, `R3E-03` B)
- **Independent Convergence on Bottom-Up Celestial Geometry (`[Measured]` + `[Agent-Reported]` + `[Hypothesis]`):** All 3 conditions independently converged on an SVG celestial astrolabe with `origin` at the bottom meridian, `tide`/`resonance`/`eclipse` fanning upward, and `apex` at the zenith. All 3 agents reported that this layout followed the **graph topology** (the 14-node DAG has asymmetric cross-discipline bridges `t2->r3`, `r1->e4`, and `t3,r3->apex` that embed planarly with zero crossings bottom-up).
- **Tech Stack Split (`[Measured]`):** All 3 used **SVG** for arcs/conduits + percentage-aligned HTML `<button>` overlays + vanilla JS DAG state. `R3E-02` (`A`, `36/40`) added an HTML `<canvas>` starfield and auto-switched to a vertical Meridian Tier list below `768px`. `R3E-03` (`B`, `37/40`, preferred `[AI-Visual]`) and `R3E-01` (`D`, `36/40`) both used Vaelis (`.vl-container`, `.vl-composition`, `.vl-grid`, `.vl-flow`) for surrounding framing, codex/index grids, and inspector rhythm, while overriding the main canvas/inspector split with native CSS mixed tracks and offering visible **Tier Ledger** / **Canticle Index** toggles.

---

## 6. Control Comparisons & Refinement Cycle Evaluation

### Key Pairwise Contrasts (`n = 1` per cell — `[Hypothesis]` only, not causal proof)
1. **`C` (`36.00`) vs. `C-compat` (`34.33`) (`[AI-Visual]` + `[Hypothesis]`):** Technical contract patches alone were not associated with higher *Astral Reliquary* scores (`33` vs. `32`; both stayed in `4/4/4` equal tracks), suggesting that *Astral Reliquary*'s Round 02 pattern was more closely linked to **spatial architecture guidance** than to outdated syntax docs. *(On Elara Voss, `R3C-02` C-compat lacked its full desktop capture during review—a documented review limitation with unquantified impact.)*
2. **`C-compat` (`34.33`) vs. `D` (`35.67`) (`[AI-Visual]` + `[Measured]`):** In this sample, intent-first architecture + D3b contextual intelligence coincided with a higher *Astral Reliquary* visual score (`32 → 36`, preferred functionally) alongside `~9.6k` fewer measured session tokens (`115.1k → 105.5k`) and identical scores on *Paper Riot* (`36`) and *Elara Voss* (`35`).
3. **`B` (`34.33`) vs. `D` (`35.67`) (`[AI-Visual]` + `[Measured]`):** Condition D averaged `+1.33` points/brief higher than Core Only (`+2` Paper Riot, `+3` Astral Reliquary, `-1` Elara Voss) at nearly identical measured token consumption (`104.5k` B vs. `105.5k` D, `+0.9%`).
4. **`A` (`36.00`) vs. All Vaelis Conditions (`34.33–36.00`) (`[AI-Visual]` + `[Measured]`):** Native CSS (`36.00`), Original Skill (`36.00`), and Final Refined Skill (`35.67`) fell within **0.33 points** on controlled AI-assisted visual averages—and on the exploratory *Astrolabe*, Core Only (`37`) scored 1 point above Native CSS (`36`) and D (`36`). Across all Vaelis conditions, project-authored layout declarations were approximately **`18%–40%` lower** than Native CSS (approximately **`25%` lower** for Condition D). Generalizing these patterns to other briefs, models, or human evaluators remains **`[Unverified]`**.

### Round 02 vs. Round 03 & Phase D4 Context (`[AI-Visual]` + `[Measured]` + `[Hypothesis]`)
- In Round 02, provisional AI-assisted averages were `A: 36.00`, `C: 34.00`, `B: 33.00` (with *Paper Riot* B & C affected by `decoding="async"` capture timing). In Round 03 (with `img.decode()` fixed and C1/C2 Core), `A` averaged `36.00`, `B` `34.33`, `C` `36.00`, and `D` `35.67`—with Condition D narrowing the *Astral Reliquary* gap (`33` in R2 C vs. `36` in R3 D, compared to `37` in R3 A).
- Alongside Phase D4 (`0` isolation leaks, `0` genre priming on editorial tasks, `12/12` `0E/0W` `[Measured]`), these observations suggest that **framework-first `4/4/4` gravity on interactive workspaces appeared substantially reduced in Condition D**, without observable harm to editorial or exploratory flexibility (`[Hypothesis]`).

---

## 7. Release-Readiness Assessment

**Overall Verdict: READY TO CONCLUDE THE REFINEMENT CYCLE AND PREPARE VAELIS FOR RELEASE.** No broad Skill rewrite or Core API expansion is warranted based on current evidence.

| Classification | Item | Evidence & Action |
| :--- | :--- | :--- |
| **Release-Blocking Correctness Issue** | **None.** | `[Measured]` `170/170` cross-engine viewport checks (`0px` overflow), `14/14` `vaelis-validate.mjs` `0E/0W`, `34/34` unit tests, `258/258` Skill validation checks, `54/54` specimen Playwright tests. |
| **Targeted Pre-Release Improvement** | **1-line mobile fixed-bar clearance note in `game-ui/patterns.md`** | `[Measured]` `R3C-10` (Cond D) added a persistent mobile action bar without `padding-bottom` / `scroll-padding-bottom` clearance. Adding a concise reminder (*"reserve bottom padding / `scroll-padding-bottom` matching any fixed mobile bar"*) **mitigates a known risk rather than guaranteeing correctness**; pair it with explicit browser verification of content clearance, keyboard focus visibility, and bottom-most interactive controls. |
| **Targeted Pre-Release Improvement** | **Coordinated release packaging & version alignment** | Coordinate Core (`v0.3.0`) and Agent Skill (`v0.2.0`) release preparation, expose `vaelis.min.css` and `vaelis-validate.mjs` on the public download page, and document `vl-offset="custom"` + `full-bleed` cleanly in public site docs. |
| **Interface Gallery Opportunity** | **Public AAA-inspired Web Game UI Gallery** | `[Measured]` + `[AI-Visual]` Exploratory *Astrolabe* (`36–37/40`) and *Astral Reliquary* (`36/40`) demonstrate that Vaelis can compose cleanly alongside SVG, Canvas, and native CSS mixed tracks. Build the proposed 8-piece showcase as a dedicated post-release initiative. |
| **Future Research** | **Independent human blind evaluation & multi-model testing** | `[Unverified]` Collect independent human usability and aesthetic scores on the preserved Round 03 blind galleries (`R3C-01`–`R3C-15`, `R3E-01`–`R3E-03`) and evaluate alternative/smaller model families. |
| **No Change Warranted** | **Core CSS API surface & `SKILL.md` router** | `[Measured]` Zero missing layout primitives were observed across 18 builds; `SKILL.md` progressive disclosure behaved cleanly across D4 and Round 03. Avoid bloating Core or rewriting the Skill. |
