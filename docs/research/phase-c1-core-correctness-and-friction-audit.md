# Vaelis Phase C1: Core Correctness & Creative Friction Audit

**Date:** 2026-12-16  
**Branch:** `fix/core-correctness`  
**Base Commit:** `7432aae5622284f31eafcbcae9ca8c9d381a227a` (Vaelis Core `v0.2.0`, Agent Skill `v0.1.0`)  
**Examples Baseline Verified Unchanged:** `vaelis-examples` commit `45e39a6392973232be65bf0667842a1b915f311e`  
**Guiding Principle:** *Vaelis must serve the composition, rather than the composition serving Vaelis.*

---

## 1. Executive Summary

Phase B's controlled comparative study (9 isolated implementations across 3 briefs and 3 conditions) showed two complementary realities:
- **Engineering advantage (`[Measured]`):** Vaelis Core reduced project-authored layout declarations by ~30% (`183.3 → 124.3–129.3`) and responsive layout overrides inside `@media` blocks by ~66% (`32.3 → 11.0`), with zero technical verification failures across 45 viewport runs.
- **Creative & usability reality (`[Provisional AI-Assisted Screenshot Assessment]`):** Condition A (Native CSS) achieved the highest provisional screenshot average (`36.00/40`), ahead of Condition C (`34.00/40`) and Condition B (`33.00/40`). Even excluding the capture-confounded *Paper Riot* brief (`decoding="async"` off-screen screenshot artifact), Condition A (`36.50/40`) still led Condition C (`34.50/40`) and Condition B (`34.00/40`)—driven primarily by *The Astral Reliquary* (`36` vs `33` vs `31`).

Phase C1 addresses **confirmed Core correctness defects only** (no new layout APIs, no Skill edits, no version bumps) and audits the exact sources of creative and implementation friction to inform a disciplined Phase C2.

---

## 2. Before-and-After Summary of Core Correctness Fixes

### Fix A — Full-Bleed Container Width (`src/styles/vaelis.css`)
- **Defect (`[Verified Source]`):** `.vl-container` declared `width: min(var(--max-width), calc(100% - var(--grid-container-offset)))`, while `.vl-container[container-type='full-bleed']` only set `--max-width: 100%; margin-inline: 0; padding-inline: calc(var(--grid-container-offset) / 2);`. Because `width` was never overridden, `min(100%, calc(100% - var(--grid-container-offset)))` still evaluated to `calc(100% - var(--grid-container-offset))`, leaving a right-edge gap equal to `--grid-container-offset` (caught visually in Round 02 *Elara Voss* Condition C).
- **Contract Established:** `container-type="full-bleed"` fills `100%` of its parent's available width with internal inline padding (`calc(var(--grid-container-offset) / 2)`), without viewport (`100vw`) breakout.
- **Before → After:**
  ```css
  /* Before */
  .vl-container[container-type='full-bleed'] {
  	--max-width: 100%;
  	margin-inline: 0;
  	padding-inline: calc(var(--grid-container-offset) / 2);
  }

  /* After */
  .vl-container[container-type='full-bleed'] {
  	--max-width: 100%;
  	width: 100%;
  	margin-inline: 0;
  	padding-inline: calc(var(--grid-container-offset) / 2);
  }
  ```
- **Regression Coverage:** Added `tests/e2e/regression/defect-full-bleed-container.spec.ts` (5 scenarios × 3 engines = 15 tests) + unit assertion in `tests/grid-math.test.mjs`, covering default offset, custom `--grid-container-offset`, constrained parent widths (no viewport breakout), nested `.vl-container__inner` and `.vl-container`, desktop (`1440px`), mobile (`390px`/`320px`), and zero horizontal overflow.

### Fix B — Debug Visualizer Accuracy (`src/styles/vaelis.css`)
- **Defect (`[Verified Source]`):** `[vl-debug]` unconditionally rendered `content: attr(vl-col-span) ' / 12'` and `content: attr(vl-col-span) ' / 12 · subgrid'`. This misrepresented:
  1. Non-12-column grids (`vl-cols="5"`, `"10"`, `"16"`, `"custom"`), displaying fake `/ 12` denominators.
  2. Custom spans (`vl-col-span="custom"`), displaying `custom / 12`.
  3. `[vl-subgrid]` items without `[vl-col-span]`, displaying ` / 12 · subgrid`.
  4. Collapsed `.vl-composition` items (`@container (max-width: 32rem / 48rem / 64rem)`), still displaying multi-column spans and active offsets after collapsing to `1 / 1` single-column stacks.
- **Before → After (pure CSS, zero JS, consolidated via custom properties `--vl-dbg-pre`, `--vl-dbg-suf`, `--vl-dbg-off`):**
  - Generic / non-12-col / custom spans: `'span ' attr(vl-col-span)` (e.g., `span 2`, `span custom`), with `--vl-dbg-pre/suf/off: initial` reset on `.vl-grid > *` so collapsed tokens never leak into nested grids.
  - Explicit `vl-cols="12"` or implicit 12-track grids with numeric spans (`:where([vl-cols='12'], :not([vl-cols]))` + `:where(:not([vl-col-span='custom']))`): sets `--vl-dbg-pre: ''; --vl-dbg-suf: ' / 12';` → `attr(vl-col-span) ' / 12'`.
  - `[vl-subgrid]` without `[vl-col-span]`: `'subgrid'`; with `[vl-col-span]`: appends `' · subgrid'` to the active span label.
  - Inside the existing three `@container` collapse blocks (`sm`, default/`md`, `lg`) with **zero duplicate selectors**: sets `--vl-dbg-pre: '1 / 1 (declared '; --vl-dbg-suf: ')';` on `[vl-col-span]` and `--vl-dbg-off: ' (collapsed)';` on `[vl-offset]`.
  - **Pure-CSS limitation documented:** Because `[vl-debug]` runs in `@layer vl-grid` without JavaScript, badges reflect *declared Vaelis attributes* and *expected Vaelis collapse state*, not actual computed browser placement when unlayered native CSS overrides tracks, spans, or collapse rules.
- **Regression Coverage:** Added `tests/e2e/regression/defect-debug-visualizer.spec.ts` (5 scenarios × 3 engines = 15 tests: 12-col grids, non-12/custom/subgrid, all collapse tiers `sm`/`md`/`lg` + `vl-collapse="none"`, direct-on-grid + ancestor-inherited + nested-grid non-leak, and unlayered native CSS override boundary) + updated `tests/grid-math.test.mjs`.

### Packaging Integrity & Core Size Summary
- **Core CSS size (`src/styles/vaelis.css`, LF):** `16,842 B` (v0.2.0 baseline) → `20,410 B` (initial C1) → **`17,725 B`** (consolidated C1; `+883 B` net over v0.2.0, saving `2,685 B` vs. repeated selectors).
- Synced `public/downloads/vaelis.css` (CRLF, `18,375 B`) and updated the pinned SHA-256 constants in `scripts/package-skill.mjs` (`cdb61574...` LF / `9b0b6ffa...` CRLF).

---

## 3. Creative & Implementation Friction Audit (10 Areas)

No new layout APIs were added in Phase C1. Each area below is audited against exact Core source lines and Round 01 / Round 02 implementations.

| # | Area | Source Evidence (`src/styles/vaelis.css`) | Affected Research Builds | Classification | Did Native CSS Hit Equivalent Problem? | Smallest Appropriate Improvement | Compatibility Implication |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **Offset range limitations (`1..6`)** | Lines 295–312: `[vl-offset='1']..[vl-offset='6']` only. | Round 01 *Ashes of Aelthorn* (forced redesigning far-right 4-col portrait from col 9–12 to `span 5 + offset 6`). | **API limitation** | No — native CSS writes `grid-column: 9 / span 4` directly. | Add `vl-offset="7..11"` or `vl-offset="custom"` (`--vl-offset`) in Phase C2; document native `grid-column-start` escape hatch clearly. | Additive, 100% backwards-compatible. |
| **2** | **Offset mental model** | Lines 295–312: `[vl-offset='N'] { grid-column-start: N + 1; }` (absolute start line, not relative gap from previous sibling). | Round 01 *Ashes of Aelthorn*; Round 02 *Paper Riot* B, *Elara Voss* B & C. | **Documentation gap + API ergonomics** | No — native CSS `grid-column-start` is explicitly line-based. | Do **not** break `vl-offset` semantics; clarify "absolute skip from track 1" prominently in `api-contracts.md` and consider a clearer alias only if needed in C2. | Changing semantics would be breaking; docs-first is non-breaking. |
| **3** | **Explicit placement & implicit tracks** | Lines 112–114 (`:has(> [vl-col-span])` → 12 tracks) + lines 189–224 (`grid-column-end: span N`) + lines 295–312 (`grid-column-start`). | Any build where `offset + span > cols` (e.g., `vl-offset="6" vl-col-span="7"` on 12 cols creates a 13th implicit track). | **Intentional CSS Grid behavior / guardrail gap** | Yes — native CSS Grid also creates implicit tracks if placement exceeds explicit tracks. | Add static/Playwright validation in Phase C2 detecting unintended implicit tracks (`computedTrackCount > declaredTrackCount`) when not intentionally opted in. | Zero CSS change; tooling-only. |
| **4** | **Binary responsive collapse (`N → 1`)** | Lines 548–605: `@container` blocks at `32rem`, `48rem`, `64rem` collapse `.vl-grid` straight to `minmax(0, 1fr)` and `[vl-col-span]` to `1 / -1`. | Round 01 *Ashes of Aelthorn*; Round 02 *Astral Reliquary* B (wrote custom `768px` `@media` 2-row override) & C (collapsed to 1 col at `768px`, hurting tablet ergonomics). | **Intentional v0.2.0 design / API limitation for dense UIs** | No — Condition A *Astral Reliquary* wrote a dedicated `768px` 2-row tablet layout (`Loadout+Stats` top row, `Vault+Inspector` bottom row). | Keep default binary collapse for editorial layouts, but document a clean native-CSS tablet bridge in Skill (`game-ui/` & `composition-guide.md`) and evaluate an optional intermediate collapse strategy in C2. | Additive / documentation-first; preserves existing collapse behavior. |
| **5** | **Direct-child composition collapse scope** | Lines 549–604: `.vl-composition > .vl-grid` only collapses *direct children*. | Round 02 *Paper Riot* B (nested `.vl-grid` inside `<button>` did not collapse) & *Elara Voss* B (had to co-locate `.vl-composition` on `.vl-container`). | **Intentional behavior (protects nested micro-grids) + documentation gap** | No — native CSS `@media` targets classes directly regardless of nesting depth. | Keep direct-child scope (preventing accidental collapse of nested 2-col slot grids like *Astral Reliquary*'s 6 slots!), and add an explicit callout in `api-contracts.md`. | Zero breaking change. |
| **6** | **Subgrid mobile gap default** | Lines 560, 580, 600: `[vl-subgrid]` switches to `display: flex; flex-direction: column; gap: var(--vl-subgrid-gap, 0.75rem);` on collapse. | Round 02 *Paper Riot* B (created visible gap inside flush-bordered character cards until `--vl-subgrid-gap: 0` was added). | **Intentional default + documentation gap** | No — native CSS cards control their own internal gap directly. | Document `--vl-subgrid-gap: 0` for flush-bordered cards in `api-contracts.md`; do not change default `0.75rem` to avoid regressing unboxed subgrid cards. | Zero breaking change. |
| **7** | **Sidebar viewport dependence** | Lines 400–404 & 611–614: `.vl-sidebar-grid` collapses via `@media (max-width: 40rem)` instead of `@container`. | Round 01 *Lantern Keeper* & *Hollow Moon*; not used in Round 02. | **Architectural inconsistency (Law VI / container-first vs viewport `@media`)** | Same if using `@media`, avoidable if using `@container`. | Evaluate container-aware collapse for `.vl-sidebar-grid` inside `.vl-composition` in C2 while retaining the `40rem` fallback when not inside a query container. | Minor behavior change if `.vl-sidebar-grid` is placed in a narrow container on desktop; requires opt-in or C2 evaluation. |
| **8** | **Numeric Flexbox span behavior** | Lines 323–380: unspanned `.vl-flex-grid > *` get `flex: 1 1 16rem`; numeric `vl-col-span="1..12"` get `flex-grow: 0` + gutter-aware basis. | Round 02 *Paper Riot* C (using `.vl-flex-grid` on short platform pills inherited `16rem` min-item-size, requiring `flex-basis: auto` override). | **Intentional behavior (Decision D-1) + agent over-application** | No — native CSS uses `display: flex; flex-wrap: wrap; gap: 0.5rem;` for chip/pill strips. | Clarify in Skill/docs that `.vl-flex-grid` is for proportional layout bands, **not** intrinsic pill/tag strips (use native Flexbox for micro-lists). | Zero CSS change. |
| **9** | **Native CSS overlap & cascade integration** | Line 19 (`@layer vl-grid`), line 108 (`align-items: start`), lines 268–294 (unconditional `[vl-order]`), no UA margin resets on `<figure>`/`<blockquote>`. | Round 01 *Aelthorn* (`align-items: stretch` needed on flush matrices); Round 02 *Elara Voss* B (mobile order reversal needed native CSS because `[vl-order]` is unconditional); Round 02 *Paper Riot* C & *Elara Voss* C (manual `<figure>` reset). | **Mostly intentional (`@layer vl-grid` worked seamlessly across all 6 Vaelis builds!) + minor ergonomics** | Native CSS also requires explicit resets and `align-items` choices, though authors expect to write them. | Keep `@layer vl-grid` (major win — zero specificity fights reported in Round 02). Document `align-items: stretch` for hairline matrices and native CSS for breakpoint-scoped `order`. | Zero breaking change. |
| **10** | **Unnecessary feature usage ("showcase pull")** | Full-bleed container, `.vl-flex-grid`, `[vl-subgrid="rows"]`, equal 12-col thirds (`4/4/4`). | Round 02 *Elara Voss* C (used `full-bleed` because it was documented), *Paper Riot* C (`.vl-flex-grid` on pills), *Astral Reliquary* B & C (defaulted to `4/4/4` equal 12-col splits). | **Agent decision / mild Skill framing effect** | No — Condition A had no framework vocabulary to "showcase" and reached straight for `336px / 1fr / 365px` and native pill flex rows. | Reinforce in Skill (Phase C2): **never use a Vaelis primitive where 2 lines of native CSS or asymmetric pixel/fr tracks serve the content better.** | Zero CSS change. |

---

## 4. Focused Investigation: *The Astral Reliquary* (Condition A vs. B vs. C)

*The Astral Reliquary* produced the largest unconfounded gap in provisional screenshot scores: **Condition A (`AR-832`, 36/40)** vs. **Condition C (`AR-357`, 33/40)** vs. **Condition B (`AR-604`, 31/40)**. Inspecting all three implementations side-by-side reveals that **only two of Condition A's five advantages trace to Vaelis Core**, while three trace to independent design and application-UI decisions:

| Observed Strength of Condition A (`AR-832`, 36/40) | How Condition A Implemented It (`[Verified Source]`) | How Condition B (`AR-604`) & Condition C (`AR-357`) Implemented It (`[Verified Source]`) | Primary Root Cause | Does This Require a New Vaelis Primitive? |
| :--- | :--- | :--- | :--- | :--- |
| **1. Wider primary inventory workspace** | `.workspace-grid { grid-template-columns: 336px minmax(0, 1fr) 365px; }` at `1440px` (`~660px` wide 2-col vault center, fixed-width sidebars). | Both B and C used `.vl-grid[vl-cols="12"]` with equal `vl-col-span="4"` × 3 (`~445px` each at `1440px`). C even dropped inventory to 1 column at desktop. | **Vaelis Core gravity + Agent decision:** Vaelis's 12-track uniform `1fr` lattice naturally nudged both B and C toward `4 / 4 / 4` (or could have been `3 / 6 / 3`, which neither chose), whereas mixed fixed-sidebar + fluid-center (`336px 1fr 365px`) is native CSS Grid territory. | **No.** Mixed fixed/fluid cockpit tracks are trivial in 1 line of native CSS Grid (`grid-template-columns: 21rem minmax(0, 1fr) 22.5rem`). Update `game-ui/` Skill guidance in C2 to recommend native mixed tracks or `3/5/4`–`3/6/3` splits rather than equal `4/4/4`. |
| **2. Stronger intermediate tablet composition (`768px`)** | Dedicated `@media (max-width: 960px)`: Loadout+Stats spans full width as a 2-col horizontal strip above a 2-col Vault + sticky Inspector (`2,587px` doc height). | **B** wrote a custom `@media (max-width: 60rem) and (min-width: 32.01rem)` 2-row tablet override (`2,189px` doc height) and used `vl-collapse="sm"`. **C** relied on default `.vl-composition` collapse (`48rem` / `768px`), collapsing straight to 1 column (`3,314px` doc height). | **Vaelis Core limitation (binary `N → 1` collapse) + Agent decision (C accepted default `48rem` collapse; B worked around it).** | **Evaluate in C2, do not over-engineer.** Either document the `vl-collapse="sm"` + native tablet `@media` pattern (which B already proved works cleanly!) or evaluate a minimal intermediate collapse utility. |
| **3. Persistent mobile action bar** | Fixed bottom `.mobile-quickbar` (`position: fixed; bottom: 0;`) displaying selected item name, `Inspect` jump, and live `Equip`/`Unequip` button at `<= 768px`. | Both B and C provided top jump-links (`Loadout / Relics / Inspect / Stats`), requiring a tap/scroll to reach the Inspector's Equip/Unequip button. | **Independent UX / application design judgment.** Completely unrelated to Vaelis Core or Skill. | **No.** Pure application UI pattern. |
| **4. More compact character statistics** | Compact single-line stat rows (`Arcana (28+46) 74` + thin bar, no prose descriptions), keeping left column short and scannable. | Both B and C printed full prose `statMeta.desc` strings under every stat, elongating the left column vertically. | **Independent design judgment** (information-density preference). | **No.** Pure typographic/content-density choice. |
| **5. Better visible functional hierarchy** | Included an explicit `All Rarities` `<select>` filter alongside category tabs + search + sort, and kept portrait compact in the top HUD so all 6 slots and 5 stats fit above the fold at `1440×900`. | B put portrait in top HUD (good) but used equal `4/4/4` columns; C put a large portrait inside the left column, pushing stats below the `900px` fold. | **Independent design judgment + `4/4/4` column proportions.** | **No.** Pure UI hierarchy & `game-ui/` guidance refinement. |

**Key Takeaway from *Astral Reliquary*:** Vaelis did **not** prevent any of Condition A's strengths—Condition B even achieved the 2-row tablet cockpit cleanly using `vl-collapse="sm"` + one `@media` block! However, Vaelis's 12-column equal-track vocabulary created a subtle gravitational pull toward `4 / 4 / 4` symmetry, and its binary `48rem` default collapse made Condition C's `768px` tablet experience unnecessarily tall.

---

## 5. Executable Verification Opportunities

Currently, several deterministic architectural constraints live only in Markdown (`skills/vaelis/references/api-contracts.md` and `principles/anti-patterns.md`). The following can be enforced deterministically without policing subjective artistic taste or blocking intentional overlap / native CSS escape hatches:

| Check Category | Deterministic Rule | Enforcement Mechanism | Preserves Intentional Escape Hatches? |
| :--- | :--- | :--- | :--- |
| **1. Attribute & Value Conformance** | Reject hallucinated attributes (`vl-span`, `vl-width`, `vl-columns`, `vl-flex-col`, `vl-container="inline-size"`), invalid CSS (`grid-row: subgrid`), and out-of-range values (`vl-offset > 6`, `vl-row-span > 6`, `vl-grow > 3`). | Extend `scripts/validate-skill.mjs` into a reusable CLI linter (`scripts/lint-vaelis-markup.mjs`) that works on **any** project HTML/CSS directory, not just `skills/vaelis/*.md`. | Yes — ignores standard HTML/CSS attributes and custom properties. |
| **2. Unintended Implicit Tracks** | Detect `.vl-grid` instances where `getComputedStyle(grid).gridTemplateColumns.split(' ').length` or child placement (`gridColumnEnd`) exceeds declared `vl-cols` (e.g., `vl-offset="6" + vl-col-span="7"` on 12 cols). | Playwright layout assertion helper (opt-out via `data-vl-allow-implicit` if intentionally desired). | Yes — allows intentional overlap (two items sharing tracks) while catching accidental track blowout. |
| **3. Container Horizontal Containment (Law I)** | Assert `document.documentElement.scrollWidth <= window.innerWidth` and no `.vl-container` / `.vl-grid` child overflows its container (`rect.right <= containerRect.right + 1`) across `1440, 1024, 768, 390, 320`. | Reusable Playwright audit script. | Yes — allows intentional horizontal scroll containers (`overflow-x: auto`). |
| **4. Multi-Axis Aspect-Ratio Overflow (Anti-Pattern #13)** | Flag `[vl-ratio]` elements that also set a rigid pixel/rem `min-height` causing transferred-width blowout on `320px` viewports. | Static CSS warning + Playwright `320px` bounding-box check. | Yes — warning-level unless actual overflow occurs. |
| **5. Accurate Screenshot Capture Harness** | Require `await Promise.all(imgs.map(i => i.decode()))` and `await document.fonts.ready` before `page.screenshot({ fullPage: true })`. | Shared Playwright capture utility (prevents Round 02's `decoding="async"` missing-portrait artifact). | Yes — purely a test-harness correctness fix. |

*Non-goal:* Do **not** attempt to automate aesthetic scoring, symmetry vs. asymmetry rules, or visual hierarchy judgments.

---

## 6. Prioritized Phase C2 Proposal

1. **P0 (Documentation & Skill Alignment — Zero Breaking Changes):**
   - Update `skills/vaelis/game-ui/` to explicitly recommend native mixed fixed/fluid tracks (e.g., `21rem minmax(0, 1fr) 22.5rem`) or asymmetric `3/6/3` splits for 3-pane RPG/app interfaces instead of defaulting to equal `4/4/4` tracks.
   - Document the `vl-collapse="sm"` + native `@media` tablet bridge pattern for dense UIs needing a `768px` 2-row layout.
   - Add concise callouts in `api-contracts.md` for: (a) `vl-offset="N"` absolute start-line semantics (`N + 1`), (b) `.vl-composition > .vl-grid` direct-child collapse scope, (c) `--vl-subgrid-gap: 0` on flush cards, and (d) preferring native Flexbox over `.vl-flex-grid` for short pill/tag strips.
2. **P1 (Distribution & Tooling):**
   - Ship a minified `vaelis.min.css` alongside readable `vaelis.css` to cut the ~16–20 KB framework payload overhead by ~55–65%.
   - Extract the markup/CSS contract checks from `scripts/validate-skill.mjs` into a reusable `validate:markup` script for consumer projects.
3. **P2 (Optional Core CSS Enhancements — Evaluate Carefully):**
   - Evaluate adding `vl-offset="custom"` (`grid-column-start: calc(var(--vl-offset, 0) + 1)`) or extending `vl-offset` to `7..11` to remove the far-right column-placement ceiling without breaking existing `1..6` rules.
   - Evaluate container-aware collapse for `.vl-sidebar-grid` inside `.vl-composition` (keeping the `40rem` `@media` fallback outside compositions).

---

## 7. Complete Regression Report

### Baseline (Before Phase C1 Fixes — Commit `7432aae5`)
- **Unit Tests (`npm run test:unit`):** `23 / 23` passed (`16` grid-math + `7` compositions).
- **Playwright E2E (`npm run test:e2e`):** `249 / 249` passed (`83` tests × 3 engines: Chromium, Firefox, WebKit).

### Post-Fix Validation (Branch `fix/core-correctness`)
- **Unit Tests (`npm run test:unit`):** **`24 / 24` passed** (`17` grid-math including new full-bleed & updated debug assertions + `7` compositions).
- **Playwright E2E (`npm run test:e2e`):** **`279 / 279` passed** (`93` tests × 3 engines: **Chromium 93/93, Firefox 93/93, WebKit 93/93**), including all 30 new Phase C1 regression tests (`15` full-bleed container tests + `15` debug visualizer accuracy tests).
- **Skill Packaging & Context Validation (`node scripts/package-skill.mjs`):** **`264 / 264` checks passed**, `0` warnings, `0` errors; source LF SHA-256 (`cdb61574...`, `17,725 B`) and distribution CRLF SHA-256 (`9b0b6ffa...`, `18,375 B`) verified.
- **Astro Type & Template Check (`astro check`):** **`0` errors, `0` warnings** (1 pre-existing deprecation hint in `src/scripts/code-copy.ts:43`).
- **Astro Production Build (`astro build`):** Verified cleanly (see final build verification note in PR/commit log).
- **Unexecuted Checks:** Live manual screen-reader testing (NVDA/VoiceOver) and physical mobile device testing were not executed in this automated headless environment.
