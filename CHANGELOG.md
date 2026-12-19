# Changelog

All notable changes to Vaelis (formerly Kōshi) will be documented in this file.
Entries below the rename keep the names that were current when they shipped (Kōshi, `kos-`).

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Core 0.3.0 & Skill 0.2.0] - 2026-12-18

Coordinated release of **Vaelis Core v0.3.0** and optional **Vaelis Agent Skill v0.2.0**. See [`docs/releases/v0.3.0-release-notes.md`](docs/releases/v0.3.0-release-notes.md) for full release notes and [`docs/MIGRATION.md`](docs/MIGRATION.md) for upgrade instructions.

### Added
- **Explicit Custom Offsets (`vl-offset="custom"` + `--vl-offset`):** Supports nonnegative integer absolute column offsets at `0` or beyond track 6, with safe clamping at `0`, nested-grid isolation, and automatic reset on `.vl-composition` collapse.
- **Deterministic Minified Core (`vaelis.min.css`):** Built with `esbuild`, preserving the full MIT license notice, `@layer vl-grid`, container queries, and typed `attr()` rules, verified across the full Chromium, Firefox, and WebKit Playwright regression suite.
- **Optional Standalone Consumer Markup Validator (`vaelis-validate.mjs`):** Zero-dependency Node.js CLI for development-time static validation of deterministic Vaelis HTML/CSS contracts, distributed with SHA-256 checksums.
- **Agent Skill v0.2.0:** Re-architected around an intent-first workflow, reconciled Core `v0.3.0` contracts in `references/api-contracts.md`, contextual spatial intelligence across `game-ui/` and `principles/composition-guide.md` (including mobile fixed-action-bar clearance guidance), browser-tested game UI specimens, and deterministic `vaelis-skill-v0.2.0.{zip,tar.gz}` archives.
- **Public Download Experience & Migration Guide:** Exposed `vaelis.css`, `vaelis.min.css`, `vaelis-validate.mjs`, Skill `v0.2.0` archives, and per-artifact `.sha256` checksums on `/docs/#installation`, plus a unified [`docs/MIGRATION.md`](docs/MIGRATION.md).

### Changed
- **BREAKING (Naming): Kōshi is now Vaelis, and the `kos-` prefix is now `vl-`.** Behavior and rendering are unchanged; only names moved. See [`docs/MIGRATION.md`](docs/MIGRATION.md) and [`docs/migration-vaelis-rename.md`](docs/migration-vaelis-rename.md).
  - Attributes: `kos-cols`, `kos-col-span`, `kos-row-span`, `kos-offset`, `kos-subgrid`, `kos-collapse`, `kos-ratio`, `kos-order`, `kos-grow` and `kos-debug` are now `vl-*`.
  - Classes: `.kos-grid`, `.kos-composition`, `.kos-container`, `.kos-flex-grid` and the other `.kos-*` utilities are now `.vl-*`.
  - Custom properties and the cascade layer: `--kos-*` is now `--vl-*`, and `@layer kos-grid` is now `@layer vl-grid`.
  - Files: `koshi.css` is now `vaelis.css`, `skills/koshi/` is now `skills/vaelis/`, and the package and download names follow.
- **Website redesign ("drafting table"):** paper and midnight-ink palette with construction-line detail, one dark band on the landing page, bolder type, more generous spacing and a small set of design tokens. The grid-drawing hero animation is kept. The kanji mark is removed from the wordmark, footer, page titles and docs.
- **Documentation split into four pages:** Start, Layout, Responsive and API reference, with a sticky page and section menu, previous/next links, a 62-character reading column and a filter on the API reference. Code blocks use a light style, and body text is 17px.
- **Tutorial:** sticky "Step N of 9" progress rail (a pinned bar on narrow screens), previous/next step links, and the same tokens as the rest of the site. The demo publication keeps its own palette.
- **Composition Lab and Layout Studies:** restyled with the new tokens and more space; labels are at least 12px.

### Fixed
- **Full-bleed container width:** `.vl-container[container-type="full-bleed"]` now sets `--max-width: 100%; width: 100%; margin-inline: 0; padding-inline: calc(var(--grid-container-offset) / 2);`, filling 100% of its parent's available width with internal inline gutters rather than inheriting the base container's `width: min(var(--max-width), calc(100% - var(--grid-container-offset)))`.
- **Debug visualizer accuracy (`vl-debug`):** Removed hardcoded `/ 12` denominators on non-12-track grids, custom spans, and collapsed compositions, and documented pure-CSS limitations regarding unlayered native CSS overrides.
- **Dropped CSS rules in the Lab styles:** 19 rules written with Sass-style `&--modifier` nesting are not valid native CSS nesting and were silently discarded by the bundler. They are now written as valid selectors.
- **Landing page horizontal overflow:** the hero plan drawing could push guide columns into implicit grid tracks on narrow screens; each guide now takes an explicit column.
- **Comparison table on phones:** criterion cells are no longer squeezed; each row stacks as a card.

### Notes
- If you pinned `koshi.css` or Core `v0.2.0` `vaelis.css` by checksum, re-pin to the `v0.3.0` `.sha256` manifests.
- The word-count reduction quoted for the agent skill (63.7%) was measured on fixture comparisons prior to the v0.2.0 restructure and is not a claim of live agent token savings.

---

## [Skill 0.1.0] - 2026-11-25

### Added
- **Initial Release of Kōshi Agent Skill (v0.1.0):** An optional, standalone Interpretable Context Architecture (ICM) package for AI coding assistants (Google Antigravity, OpenAI Codex, Claude Code, Cursor), compatible with Kōshi Core v0.2.0.
- **Progressive Context Disclosure:** Lightweight entry router (`SKILL.md`, kept strictly under an internal maintenance budget of $\le 100$ lines) that routes intent-driven queries on demand to modular reference files, demonstrating a 63.7% reduction in selected-document word count across matched fixture comparisons (not a claim of live agent token or cost savings).
- **Canonical Context Architecture (8 Files):**
  - `SKILL.md`: Root context router.
  - `references/api-contracts.md`: Formal attribute and syntax specification.
  - `references/architectural-laws.md`: The Seven Architectural Laws of Kōshi.
  - `principles/composition-guide.md`: Architectural hierarchy and deliberate negative space (*Yohaku*).
  - `principles/anti-patterns.md`: 13 documented LLM traps, failure modes, and verified browser remedies (including Anti-Pattern 13 on multi-axis sizing conflicts).
  - `workflows/compose-and-refine.md`: Step-by-step layout authoring and refinement workflow.
  - `workflows/diagnose-and-fix.md`: Diagnostic triage runbook for layout defects.
  - `examples/curated-specimens.md`: 7 verified architectural specimens derived from Core composition recipes.
- **Standalone Distribution Packages:** Downloadable archives (`koshi-skill-v0.1.0.zip` and `koshi-skill-v0.1.0.tar.gz`) with SHA-256 checksum manifests, complete internal relative references, and standalone MIT license.
- **Automated Verification Pipeline:** Context validation script (`scripts/validate-skill.mjs`) executing 137 assertions across file presence, router bounds, link integrity, code block syntax, and zero machine path leakage.
- **Dedicated Documentation:** Multi-platform installation guide (`docs/agent-skill-installation.md`) and comprehensive developer entry point guide (`docs/developer-guide.md`).

---

## [0.2.0] - 2026-11-24

### Changed
- **BREAKING (Behavioral): Explicit Flexbox Spans Default to Non-Growing (Decision D-1):** Direct children of `.kos-flex-grid` with supported numeric column spans (`kos-col-span="1..12"`) now default to `flex-grow: 0` directly on their numeric span rules, establishing an intentional proportional basis where positive free space on incomplete rows is preserved as *Yohaku* (negative space). Unspanned items as well as invalid, empty, or custom spans retain automatic fluid sizing (`flex-grow: 1`).
- **Intentional Opt-In Growth:** Authors who desire automatic expansion on explicitly spanned Flexbox items can opt in by adding `kos-grow="1"`. Weighted growth modifiers (`kos-grow="2"` and `kos-grow="3"`) distribute available positive free space proportionally across opted-in items.
- **Formalized Architectural Contracts:** Enshrined the four foundational pillars (CSS Grid Architecture, Flexbox Flow, Subgrid Alignment, Container Queries Context) and the Seven Architectural Laws in executable test specifications.

### Fixed
- **Defect F-05 (Grid Offset & Span Specificity Collision):** Replaced shorthand `grid-column: span ...` declarations with longhand `grid-column-end: span ...` across numeric spans 1–12, custom spans, and progressive typed `attr()` rules. Prevents the shorthand from stomping `grid-column-start: N` declarations from `[kos-offset]`.
- **Defect F-06 (Custom Column Count Cascade Collision):** Added zero-specificity negation `.kos-grid[kos-cols]:where(:not([kos-cols='custom']))` inside the progressive enhancement `@supports` block. Prevents integer parsing failure on string `"custom"` from falling back to 12 tracks and stomping author `--kos-cols: N` declarations.
- **Defect F-07 (Custom Column & Row Span Cascade Collisions):** Added zero-specificity negations `.kos-grid > [kos-col-span]:where(:not([kos-col-span='custom']))` and `.kos-grid > [kos-row-span]:where(:not([kos-row-span='custom']))` inside the progressive enhancement `@supports` block. Prevents typed `attr()` integer parsing fallback from resetting custom column and row spans to `span 1`.

### Reliability & Testing
- **Cross-Browser Automated Test Harness:** Established a zero-dependency Playwright browser testing infrastructure running across Chromium (Blink), Firefox (Gecko), and WebKit.
- **Exhaustive Verification Suite:** 23 Node.js unit tests and 76 distinct browser test scenarios executed across 3 browser engines (**228 total cross-browser executions, 100% passing, 0 failures, 0 skips**).
- **All 72 Recipes Audited:** Validated all 72 curated Composition Lab recipes across Bento, Hero, Features, Editorial, Gallery, and Lattice archetypes under real browser layout engines (100% layout containment, 100% export validity).
- **Responsive Container Query Verification:** Validated container query collapse thresholds at 32rem, 48rem, and 64rem across 9 container widths ($320\text{px}$ to $1200\text{px}$) and dynamic root font size scaling ($20\text{px}$ root font).
- **Zero Runtime Dependencies:** Kōshi Core remains 100% pure CSS encapsulated in `@layer kos-grid` with zero JavaScript runtime dependencies ($0.00\text{KB}$ JS).

### Migration
- For detailed migration guidance, see [`docs/migration-v0.2.0.md`](docs/migration-v0.2.0.md).
- To restore the v0.1.0 automatic expansion behavior on explicitly spanned items, add `kos-grow="1"`. Complete 12-column rows ($6+6$, $4+4+4$, etc.) require no changes and render identically.

---

## [0.1.0] - 2026-11-20

### Added
- Initial release of Kōshi (格子) layout architecture.
- Intrinsic and 12-column CSS Grid engine.
- Gutter-deducted Flexbox grid system (`.kos-flex-grid`).
- CSS Subgrid track inheritance (`kos-subgrid="rows|cols|both"`).
- Container query collapse for responsive compositions (`.kos-composition`).
- Fluid container with clamp-scaled padding (`.kos-container`).
- Aspect ratio framing utilities (`kos-ratio`).
- Lattice visualizer debug mode (`kos-debug`).
- Interactive Composition Lab with 72 curated architectural specimens.
