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

/* Additive custom offset (clamps negative integers safely to 0 -> line 1) */
[style*='--vl-offset'],
[vl-offset='custom'] {
	grid-column-start: calc(max(0, var(--vl-offset, 0)) + 1);
}

/* Reset both attribute offsets and standalone --vl-offset on responsive collapse */
.vl-composition[...] > .vl-grid > :is([vl-offset], [style*='--vl-offset']) {
	grid-column-start: auto;
	--vl-dbg-off: ' (collapsed)';
}
```

### Cross-Engine Verification (`tests/e2e/regression/feature-custom-offset.spec.ts`)
All 6 scenarios × 3 engines (**18 / 18 passed** in Chromium, Firefox, and WebKit):
- Nonnegative integers (`0` → line 1, `8` → line 9 for far-right `cols 9–12` placement).
- Composition with `vl-cols="custom"` (`--vl-cols: 10`) and `vl-col-span="custom"` (`--vl-col-span: 3`).
- Nested grid isolation: outer `style="--vl-offset: 6;"` does **not** leak into inner `.vl-grid > [vl-offset="custom"]`.
- Safe degradation: missing `--vl-offset` → line 1; negative `--vl-offset: -4` → clamped to line 1; non-numeric `--vl-offset: invalid` → `auto`.
- Responsive collapse reset for both `vl-offset="custom"` and standalone `style="--vl-offset: 7;"`.
- Unlayered native CSS overrides and intentional row overlap preserved cleanly.

---

## 2. Consumer-Facing Executable Markup Validator (`scripts/validate-markup.mjs`)

- **Architecture:** Zero-dependency Node.js ESM module using a state-machine HTML tokenizer + DOM parent-stack parser and inline CSS declaration parser (no fragile whole-file regexes).
- **Deterministic Checks:**
  1. Unknown `vl-*` attributes (`error`) with suggested corrections (e.g., `vl-span` → `vl-col-span`, `vl-columns` → `vl-cols`).
  2. Unsupported literal values and invalid numeric ranges (`error`), plus cross-browser warning for unbounded `vl-cols` literals (`13..15`, `>16`) without `vl-cols="custom"`.
  3. Missing inline custom properties for `custom` attributes (`warning`) and invalid literal custom property values (`error`).
  4. Incompatible Grid/Flexbox child attributes (`vl-offset`/`vl-row-span`/`vl-subgrid` in `.vl-flex-grid` → `error`; `vl-grow` in `.vl-grid` and `vl-col-span="custom"` in `.vl-flex-grid` → `warning`; `grid-row: subgrid` CSS → `error`).
  5. Potential unintended implicit tracks where `offset + span > N` (`warning`, opt-out via `data-vl-allow-implicit`) and contextual same-row explicit overlap notices (`info`, never blocking intentional overlap).
- **Dynamic Templates & Escape Hatches:** Vue `:attr` / `v-bind:`, Astro `{expr}`, Mustache `{{...}}`, JS `${...}`, ERB/Liquid bindings are classified as `info` (`dynamic-attribute-value`), never false-positive errors. Verified `0` errors / `0` warnings / `0` info across all 8 files in `src/pages/` and `7 / 7` unit tests passing in `tests/validate-markup.test.mjs`.

---

## 3. Deterministic Minified Distribution & Size Measurements

Generated deterministically from `src/styles/vaelis.css` via `scripts/minify-css.mjs` inside `scripts/package-skill.mjs` (preserving the MIT license banner, `@layer vl-grid`, `@container`, `@supports`, custom properties, and `calc()` `+`/`-` spacing).

Measured consistently using Node.js `zlib` (**gzip level 9**, **Brotli quality 11**):

| Artifact | Raw Bytes | Gzip (level 9) | Brotli (quality 11) | SHA-256 (prefix) |
| :--- | ---: | ---: | ---: | :--- |
| **v0.2.0 Baseline (`src/styles/vaelis.css`, LF)** | 16,842 B | — | — | `0b5ad6b5...` |
| **Phase C1 (`src/styles/vaelis.css`, LF)** | 17,725 B | — | — | `cdb61574...` |
| **Phase C2 Readable (`src/styles/vaelis.css`, LF)** | **17,943 B** | **3,603 B** | **2,973 B** | `d8580d29...` |
| **Phase C2 Distribution (`public/downloads/vaelis.css`, CRLF)** | 18,598 B | 3,626 B | 2,982 B | `cb1ef2fe...` |
| **Phase C2 Minified (`public/downloads/vaelis.min.css`, LF)** | **11,499 B** (-35.9%) | **2,450 B** (-32.0%) | **2,079 B** (-30.1%) | `cfe552b9...` |

*Note:* Transfer-size savings are reported using gzip and Brotli (not raw bytes alone): minification reduces compressed transfer size by **1,153 B (gzip)** and **894 B (Brotli)**, bringing Vaelis Core to **2.08 KB Brotli**. Browser equivalence against `src/styles/vaelis.css` is verified across Chromium, Firefox, and WebKit in `tests/e2e/regression/minified-equivalence.spec.ts`.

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

- **Unit Tests (`npm run test:unit`):** **`31 / 31` passed** (`17` grid-math + `7` compositions + `7` consumer markup validator tests).
- **Playwright E2E (`npm run test:e2e`):** **`300 / 300` passed** (`100` tests × 3 engines: **Chromium 100/100, Firefox 100/100, WebKit 100/100**), up from `279 / 279` baseline (added `18` custom-offset tests + `3` minified-equivalence tests).
- **Packaging & Integrity (`node scripts/package-skill.mjs`):** **`264 / 264` skill checks passed**, `0` warnings, `0` errors; readable LF (`d8580d29...`), readable CRLF (`cb1ef2fe...`), and deterministic minified LF (`cfe552b9...`) SHA-256 hashes verified.
- **Consumer Markup Validator (`node scripts/validate-markup.mjs src/pages`):** `8` files scanned, `0` errors, `0` warnings, `0` info.
- **Astro Check & Production Build (`npm run build`):** `astro check` passed (`0` errors, `0` warnings, 1 pre-existing deprecation hint); `astro build` built all `8` routes cleanly.

---

## 6. Recommendations for Phase D (Canonical Agent Skill & Release Prep)

1. **Update Canonical Agent Skill (`skills/vaelis/`, `v0.1.0 → v0.2.0`):**
   - Document `vl-offset="custom"` + `--vl-offset` and absolute start-line semantics in `references/api-contracts.md`.
   - Update `game-ui/patterns.md` and `game-ui/specimens.md` to explicitly recommend native mixed fixed/fluid tracks (`21rem minmax(0, 1fr) 22.5rem`) or asymmetric `3/6/3` splits plus the `vl-collapse="sm"` + native tablet `@media` bridge for dense RPG/app cockpits.
   - Add concise notes on `.vl-composition > .vl-grid` direct-child scope, `--vl-subgrid-gap: 0` for flush cards, native Flexbox for short pill strips, and `npm run validate:markup`.
2. **Expose `vaelis.min.css` Download Route on Public Website:** Add a download link alongside `vaelis.css` on the docs/homepage once Phase C2 is merged.
3. **Conduct Blind Human Review on Round 02 (and optional Round 03 re-test after Phase D Skill update):** Replace provisional AI-assisted screenshot scores with independent human evaluation, using the fixed `img.decode()` capture harness.
