# Vaelis Phase C2: Spatial Ergonomics, Executable Tooling & Minified Distribution

**Date:** 2026-12-16  
**Branch:** `feat/spatial-ergonomics`  
**Base Commit (`main` after Phase C1 merge):** `7f8725e01eb14cfd70b93f829196f65b0914ad4e`  
**Core Version:** `v0.2.0` (unchanged) | **Agent Skill Version:** `v0.1.0` (unchanged)  
**Guiding Principle:** *Vaelis must serve the composition, rather than the composition serving Vaelis.*

---

## 1. Custom Offset Capability (`vl-offset="custom"` + `--vl-offset`)

### Implementation (`src/styles/vaelis.css`)
Added additive custom offset support matching existing `vl-cols="custom"` / `vl-col-span="custom"` conventions while preserving `vl-offset="1..6"` unchanged:

```css
/* Prevent inheritance leaks into nested grids */
.vl-grid > * {
	min-width: 0;
	--vl-offset: initial;
}

/* Additive explicit custom offset (clamps negative integers safely to 0 -> line 1) */
[vl-offset='custom'] {
	grid-column-start: calc(max(0, var(--vl-offset, 0)) + 1);
}

/* Reset all [vl-offset] (including vl-offset="custom") on responsive collapse */
.vl-composition[...] > .vl-grid > [vl-offset] {
	grid-column-start: auto;
	--vl-dbg-off: ' (collapsed)';
}
```

**Selector Safety Decision:** Removed `[style*='--vl-offset']` in favor of explicit `[vl-offset='custom']` activation only. Substring matching on `style` risked false activation on unrelated custom properties (`--vl-offset-label`), inline `var(--vl-offset)` references, elements outside `.vl-grid`, and hijacking numeric `vl-offset="1..6"` when coexisting with `--vl-offset`.

### Cross-Engine Verification & Observed Browser Behavior (`tests/e2e/regression/feature-custom-offset.spec.ts`)
All 8 scenarios × 3 engines (**24 / 24 passed** in Chromium, Firefox, and WebKit):
- Nonnegative integers (`0` → line `1`, `8` → line `9`) and CSS math expressions (`calc(2 + 4)` → line `7`).
- Explicit-only safety: `--vl-offset-label`, `padding-left: calc(var(--vl-offset, 0) * 1rem)`, elements outside `.vl-grid`, and `vl-offset="2" style="--vl-offset: 8"` all leave numeric/unrelated placement untouched.
- Composition with `vl-cols="custom"` (`--vl-cols: 10`) and `vl-col-span="custom"` (`--vl-col-span: 3`).
- Nested grid isolation: outer `style="--vl-offset: 6;"` does **not** leak into inner `.vl-grid > [vl-offset="custom"]`.
- **Actual observed browser behavior for edge values (Chromium, Firefox, WebKit):**
  - Missing `--vl-offset` → `grid-column-start: 1` (fallback `0 + 1`).
  - Negative `--vl-offset: -4` → `grid-column-start: 1` (clamped via `max(0, ...)`).
  - Fractional `--vl-offset: 2.5` → `grid-column-start: 4` (CSS Values 4 rounds `calc(2.5 + 1) = 3.5` to `<integer>` half-away-from-zero across all 3 engines).
  - Non-numeric `--vl-offset: invalid` → `grid-column-start: auto` (invalid at computed-value time).
  - Exceeding `N` tracks (`--vl-offset: 10` + `vl-col-span="4"` on 12 tracks) → `grid-column-start: 11`, `grid-column-end: span 4`, creating 2 implicit column tracks (`14` total computed tracks) per standard CSS Grid behavior.
- Responsive collapse reset, unlayered native CSS overrides, and intentional row overlap preserved cleanly.

---

## 2. Consumer-Facing Executable Markup Validator (`scripts/validate-markup.mjs`)

- **Architecture:** Zero-dependency Node.js ESM module using a state-machine HTML tokenizer + DOM parent-stack parser and inline CSS declaration parser (no fragile whole-file regexes).
- **Deterministic Checks:**
  1. Unknown `vl-*` attributes (`error`) with suggested corrections (e.g., `vl-span` → `vl-col-span`, `vl-columns` → `vl-cols`).
  2. Unsupported literal values and invalid numeric ranges (`error`), plus cross-browser warning for unbounded `vl-cols` literals (`13..15`, `>16`) without `vl-cols="custom"`.
  3. Missing inline custom properties for `custom` attributes (`warning`) and invalid literal custom property values (`error`).
  4. Incompatible Grid/Flexbox child attributes (`vl-offset`/`vl-row-span`/`vl-subgrid` in `.vl-flex-grid` → `error`; `vl-grow` in `.vl-grid` and `vl-col-span="custom"` in `.vl-flex-grid` → `warning`; `grid-row: subgrid` CSS → `error`).
  5. Potential unintended implicit tracks where `offset + span > N` (`warning`, opt-out via `data-vl-allow-implicit`) and contextual same-row explicit overlap notices (`info`, never blocking intentional overlap).
- **Dynamic Templates, Escape Hatches & Hardening:** Supports Astro frontmatter (`--- ... ---`), JSX/TSX (`className`, `style={{ ... }}`), Vue (`:attr`, `v-bind:`), Svelte (`style:--vl-*`), Mustache/ERB/Liquid, valid CSS math expressions (`calc()`, `var()`, `min()`, `max()`, `clamp()`), HTML optional closing tags (`<li>`, `<p>`, `<dt>`, `<dd>`, `<td>`, `<th>`), CSS comments/quoted strings inside `<style>`, external stylesheet custom properties (downgraded to `info`), and inline native CSS overrides. Never infers a 12-column grid from an unknown dynamic `vl-cols` count. Verified `10 / 10` unit tests passing in `tests/validate-markup.test.mjs`, `0` diagnostics across all `8` files in `src/pages/`, and standalone execution of `public/downloads/vaelis-validate.mjs` outside the repository with zero `node_modules`.
- **Maintainability Assessment (Custom Tokenizer vs. Parsing Libraries):** Keeping `scripts/validate-markup.mjs` as a zero-dependency single-file ESM script (`vaelis-validate.mjs`) is justified because: (a) external consumers can download and execute it with `node vaelis-validate.mjs ./src` without installing the Vaelis website dev environment or transitive npm trees, and (b) its scope is strictly narrow Vaelis attribute/nesting inspection rather than general-purpose HTML/CSS linting (where `parse5` + `postcss` + framework-specific SFC/Astro/JSX parsers would add substantial complexity and still require template-specific adapters).

---

## 3. Deterministic Minified Distribution & Size Measurements

### Minifier Evaluation (Custom Regex Minifier vs. `esbuild`)
Compared our initial custom string-aware minifier against `esbuild` (`loader: 'css', minify: true`, already present in `node_modules` with zero new dependencies):
- **Correctness & Maintenance:** `esbuild` uses a full CSS-spec AST parser/serializer—eliminating maintenance risk around escaped characters, `@layer`, `@container`, `@supports`, typed `attr()`, descendant combinators, and `calc()` spacing.
- **Compression (before license banner):** `esbuild` produced smaller output across all metrics (`11,320 B` raw / `2,350 B` gzip / `1,997 B` Brotli vs. custom `11,499 B` / `2,450 B` / `2,079 B`).
- **Decision:** Adopted `esbuild` inside `scripts/minify-css.mjs`, prepending the **full required MIT copyright and permission notice** read directly from `LICENSE`.

Measured consistently using Node.js `zlib` (**gzip level 9**, **Brotli quality 11**):

| Artifact | Raw Bytes | Gzip (level 9) | Brotli (quality 11) | SHA-256 (prefix) |
| :--- | ---: | ---: | ---: | :--- |
| **v0.2.0 Baseline (`src/styles/vaelis.css`, LF)** | 16,842 B | — | — | `0b5ad6b5...` |
| **Phase C1 (`src/styles/vaelis.css`, LF)** | 17,725 B | — | — | `cdb61574...` |
| **Phase C2 Readable (`src/styles/vaelis.css`, LF)** | **17,832 B** | **3,589 B** | **2,941 B** | `f6c901d2...` |
| **Phase C2 Distribution (`public/downloads/vaelis.css`, CRLF)** | 18,486 B | 3,612 B | 2,965 B | `a54e69b7...` |
| **Phase C2 Minified (`public/downloads/vaelis.min.css`, LF, `esbuild` + full MIT)** | **12,377 B** (-30.6%) | **3,071 B** (-14.4%) | **2,485 B** (-15.5%) | `26df19f6...` |

*Note:* Transfer-size savings are reported using gzip and Brotli (not raw bytes alone). Including the full 1,088-byte MIT license notice adds ~500 B gzip/Brotli over a stripped banner while ensuring full legal compliance; compressed transfer size is **2.49 KB Brotli / 3.07 KB gzip**.

---

## 4. Responsive Ergonomics Investigation (No New Responsive APIs Added)

Grounded in the three Round 02 *Astral Reliquary* implementations (`AR-832` Native CSS 36/40, `AR-357` Core+Skill 33/40, `AR-604` Core-Only 31/40) and Round 01 examples:

| Topic | Evidence from Research | Adequately Solved by Existing Core + Native CSS? | Recommendation |
| :--- | :--- | :--- | :--- |
| **1. Container-aware sidebar collapse** | `.vl-sidebar-grid` currently collapses via `@media (max-width: 40rem)` rather than `@container`. Round 01 used it in *Lantern Keeper* and *Hollow Moon*; Round 02 did not use it. | Mostly yes — authors placing a sidebar inside a narrow desktop card can use `.vl-composition > .vl-grid` or a 3-line `@container` rule. | **Keep existing default for now.** Changing `.vl-sidebar-grid` from viewport `@media` to `@container` would silently break pages that don't wrap `.vl-sidebar-grid` in a query container. Only consider opt-in container collapse inside `.vl-composition` in a future minor release if demanded. |
| **2. Intermediate tablet arrangements (`768px`)** | In *Astral Reliquary*, Condition B (`AR-604`) achieved a crisp 2-row tablet cockpit (`2,189px` height) by pairing Vaelis `vl-collapse="sm"` with a single `@media (max-width: 60rem) and (min-width: 32.01rem)` override (`Loadout+Stats` top row, `Inventory 7 / Inspector 5` bottom row). Condition C (`AR-357`) accepted default `48rem` binary collapse (`3,314px` single column). | **Yes.** Condition B proved that `vl-collapse="sm"` + one unlayered `@media` tablet rule cleanly solves intermediate tablet layouts without adding breakpoint-specific span attribute families (`vl-md-col-span`, etc.). | **Do not add breakpoint-specific span attributes** (would bloat Core into a utility framework). Document the `vl-collapse="sm"` + native tablet `@media` bridge in Phase D's Skill update. |
| **3. Nested composition boundaries** | `.vl-composition > .vl-grid` direct-child scope protected *Astral Reliquary*'s nested 2-column 6-slot grids from collapsing prematurely when the outer 3-pane workspace collapsed. Only caused friction in Round 02 *Paper Riot* B / *Elara Voss* B when undocumented. | **Yes.** Direct-child scope is the right engineering default. | Keep unchanged; now documented explicitly in `reference.astro` and `developer-guide.md`. |
| **4. Native CSS overlap & placement** | `@layer vl-grid` allowed every Round 02 Vaelis build to layer unlayered native CSS overrides (`align-self: end`, sticky inspector, tablet span remapping, intentional overlap) with **zero** specificity collisions. | **Yes.** `@layer vl-grid` is Vaelis's strongest native-CSS integration mechanism. | Preserve strictly; never move Vaelis rules outside `@layer vl-grid`. |
| **5. Mixed fixed/fluid grid tracks (Game & App UIs)** | Condition A (`AR-832`, 36/40) used `grid-template-columns: 336px minmax(0, 1fr) 365px;` so the central 18-item vault stayed wide while sidebars stayed compact. Both Vaelis builds defaulted to equal `4 / 4 / 4` tracks on the 12-column lattice. | **Yes — via 1 line of native CSS Grid.** Mixed fixed/fluid cockpit tracks vary per application and do not benefit from a generic Vaelis preset. | **Do not add a cockpit/3-pane primitive.** Update the Agent Skill (`game-ui/`) in Phase D to recommend native mixed fixed/fluid tracks or asymmetric `3/6/3` splits rather than equal `4/4/4`. |

---

## 5. Complete Regression Report (Branch `feat/spatial-ergonomics`)

- **Unit Tests (`npm run test:unit`):** **`34 / 34` passed** (`17` grid-math + `7` compositions + `10` consumer markup validator tests).
- **Playwright E2E — Readable `src/styles/vaelis.css` (`VAELIS_CSS_TARGET=readable`):** **`306 / 306` passed** (`102` Chromium + `102` Firefox + `102` WebKit; verified `X-Vaelis-Css-Target: readable` HTTP 200 in `smoke.spec.ts`).
- **Playwright E2E — Minified `public/downloads/vaelis.min.css` (`VAELIS_CSS_TARGET=minified`):** **`306 / 306` passed** (`102` Chromium + `102` Firefox + `102` WebKit; verified `X-Vaelis-Css-Target: minified` HTTP 200 in `smoke.spec.ts`), confirming zero behavioral regressions across the entire suite.
- **Packaging & Integrity (`node scripts/package-skill.mjs`):** **`264 / 264` skill checks passed**, `0` warnings, `0` errors; readable LF (`f6c901d2...`), readable CRLF (`a54e69b7...`), deterministic minified LF (`26df19f6...`), and standalone `vaelis-validate.mjs` synced and verified.
- **Standalone Consumer Validator:** Verified running `public/downloads/vaelis-validate.mjs` outside the repository with zero `node_modules` (`0` errors, `0` warnings), and against all `8` pages in `src/pages/`.
- **Astro Check & Production Build (`npm run build`):** `astro check` passed (`0` errors, `0` warnings, 1 pre-existing deprecation hint); `astro build` built all `8` routes cleanly.

---

## 6. Core / Skill Contract Differences to Reconcile in Phase D

Because the canonical Agent Skill (`skills/vaelis/`, `v0.1.0`) was intentionally preserved untouched during Phases C1 and C2, Phase D must reconcile the following documented contract differences:

1. **`vl-offset="custom"` + `--vl-offset`:** `skills/vaelis/SKILL.md` (Section 3) and `references/api-contracts.md` currently state "`vl-offset` strictly supports `1..6`". Phase D must update this to `1..6` and `custom` (with `--vl-offset`, clamped at `>= 0`, non-inherited across nested grids).
2. **`container-type="full-bleed"` width:** `references/api-contracts.md` should note that `full-bleed` spans `100%` of its parent width with internal `padding-inline` (no viewport breakout).
3. **`[vl-debug]` visualizer labels & pure-CSS boundary:** `references/api-contracts.md` should note accurate non-12-col/custom/collapsed badges and the distinction between declared attributes vs. unlayered native CSS overrides.
4. **Game UI & Tablet Ergonomics (`game-ui/patterns.md`, `game-ui/specimens.md`):** Recommend native mixed fixed/fluid tracks (`21rem minmax(0, 1fr) 22.5rem`) or asymmetric `3/6/3` splits plus the `vl-collapse="sm"` + native tablet `@media` bridge rather than equal `4/4/4` tracks.
5. **Ergonomics & Tooling Callouts:** Document `.vl-composition > .vl-grid` direct-child scope, `--vl-subgrid-gap: 0` for flush cards, native Flexbox for short pill strips, `vaelis.min.css`, and standalone `vaelis-validate.mjs`.
