# Vaelis Migration Guide

This guide covers upgrading to **Vaelis Core v0.3.0** and **Vaelis Agent Skill v0.2.0** from **Kōshi (v0.1.0 / v0.2.0)** or earlier **Vaelis (Core v0.2.0 / Skill v0.1.0)** setups.

---

## Summary: Additions vs. Breaking & Behavioral Changes

| Category | Change | Impact |
| :--- | :--- | :--- |
| **Breaking (Naming)** | Kōshi (`kos-*`) renamed to Vaelis (`vl-*`) | Required for anyone upgrading from Kōshi (`koshi.css` → `vaelis.css`, `.kos-*` → `.vl-*`, `--kos-*` → `--vl-*`, `@layer kos-grid` → `@layer vl-grid`, `skills/koshi/` → `skills/vaelis/`). |
| **Breaking (Core v0.2.0+)** | Explicit numeric Flexbox spans (`vl-col-span="1..12"`) default to `flex-grow: 0` | Upgrading from Kōshi `v0.1.0`: add `vl-grow="1"` on spanned `.vl-flex-grid` children if you relied on automatic row-filling growth. |
| **Corrected Behavior (Core v0.3.0)** | `.vl-container[container-type="full-bleed"]` sets `--max-width: 100%; width: 100%; margin-inline: 0; padding-inline: calc(var(--grid-container-offset) / 2);` | Previously inherited the base container's `width: min(var(--max-width), calc(100% - var(--grid-container-offset)))`, leaving an outer width reduction. If your layout relied on that unintended outer gap, add an outer wrapper or margin explicitly. |
| **Corrected Behavior (Core v0.3.0)** | `vl-debug` badges no longer hardcode `/ 12` on non-12-track grids, custom spans, or collapsed compositions | Visual change in debug overlays only. Note that `vl-debug` is pure CSS and reflects declared attributes and Vaelis collapse rules, not unlayered native CSS overrides. |
| **Additive (Core v0.3.0)** | `vl-offset="custom"` with nonnegative integer `--vl-offset` | Enables explicit offsets at `0` or beyond column 6 (e.g., `vl-offset="custom" style="--vl-offset: 8"`). Existing `vl-offset="1..6"` behavior is preserved. |
| **Additive (Distribution)** | Deterministic `vaelis.min.css`, optional standalone `vaelis-validate.mjs`, and `.sha256` checksum manifests | Re-pin any hardcoded stylesheet checksums to the `v0.3.0` SHA-256 values. |
| **Restructured (Skill v0.2.0)** | Intent-first `SKILL.md` router, authoritative `references/api-contracts.md`, refined `game-ui/` and `editorial/` references | Replace any installed `vaelis-skill-v0.1.0` folder cleanly with `vaelis-skill-v0.2.0`. |

---

## 1. Migrating from Kōshi (`kos-*`) to Vaelis (`vl-*`)

If you are upgrading directly from Kōshi:

1. **Replace the stylesheet:** Swap `koshi.css` for `vaelis.css` (readable) or `vaelis.min.css` (minified).
2. **Rename prefixes in HTML and CSS:**
   - Attributes: `kos-cols`, `kos-col-span`, `kos-row-span`, `kos-offset`, `kos-subgrid`, `kos-collapse`, `kos-ratio`, `kos-order`, `kos-grow`, `kos-debug` → `vl-*`
   - Classes: `.kos-grid`, `.kos-composition`, `.kos-container`, `.kos-flex-grid`, `.kos-sidebar-grid`, `.kos-masonry-grid`, `.kos-flow`, `.kos-cq`, `.kos-gap-*` → `.vl-*`
   - Custom properties: `--kos-*` → `--vl-*`
   - Cascade layer: `@layer kos-grid` → `@layer vl-grid`
3. **Verify Flexbox growth (if upgrading from Kōshi v0.1.0):** Explicit numeric spans (`vl-col-span="1..12"`) inside `.vl-flex-grid` default to `flex-grow: 0` to preserve negative space on incomplete rows. Add `vl-grow="1"` on spanned items that should expand. Complete 12-track rows (`6 + 6`, `4 + 4 + 4`) render unchanged.

For the full historical rename checklist, see [`docs/migration-vaelis-rename.md`](migration-vaelis-rename.md).

---

## 2. Migrating from Vaelis Core v0.2.0 to Core v0.3.0

1. **Stylesheet & Checksums:**
   - Choose `vaelis.css` (readable with full MIT notice, `19,634 B` CRLF) for development or `vaelis.min.css` (minified with full MIT notice, `12,384 B` raw) for production.
   - If you pin checksums or Subresource Integrity hashes, update them from the `.sha256` files shipped with `v0.3.0`.
2. **Full-Bleed Containers:**
   - Audit any `.vl-container[container-type="full-bleed"]` usage. It now sets `--max-width: 100%; width: 100%; margin-inline: 0; padding-inline: calc(var(--grid-container-offset) / 2);`—occupying 100% of its parent's available width with internal inline gutters (parent-relative, not `100vw` viewport breakout).
3. **Custom Offsets (Optional Addition):**
   - Existing `vl-offset="1..6"` rules are unchanged.
   - To start at track 1 (`0`) or beyond track 7 (e.g., columns 9–12 on a 12-track grid), use explicit `vl-offset="custom" style="--vl-offset: 8;"`. Setting `--vl-offset` without `vl-offset="custom"` does **not** activate an offset.
   - Reminder: offsets are absolute starting positions measured from line 1 (`offset N` starts at line `N + 1`), not additive margins after the previous sibling.
4. **Debug Visualizer (`vl-debug`):**
   - Non-12-column grids now display `span N`, custom spans display `span custom`, and collapsed grids display `1 / 1 (declared N)` and `offset N (collapsed)`.
   - Use your browser's DevTools Grid Inspector when unlayered native CSS overrides Vaelis tracks, spans, or collapse rules.
5. **Optional Markup Validator:**
   - Download `vaelis-validate.mjs` and run `node vaelis-validate.mjs path/to/project` (Node.js 18+, zero dependencies) to catch attribute typos, out-of-range literals, missing custom properties, and likely unintended implicit tracks during development.

---

## 3. Migrating from Agent Skill v0.1.0 to Skill v0.2.0

The Agent Skill is optional and versioned independently from Core. To upgrade:

1. **Replace the installed folder completely** rather than overlaying files:
   - Delete your existing `vaelis/` skill directory (`.claude/skills/vaelis/`, `.cursor/skills/vaelis/`, `.agents/skills/vaelis/`, or `~/.gemini/config/skills/vaelis/`).
   - Create a fresh `vaelis/` directory at that path and extract the contents of `vaelis-skill-v0.2.0.zip` or `vaelis-skill-v0.2.0.tar.gz` into it (the archives store `SKILL.md` and its subdirectories directly at archive root), or copy `skills/vaelis/` from the repository.
2. **What changed in Skill v0.2.0:**
   - Reconciled all technical contracts with Core `v0.3.0` in `references/api-contracts.md`.
   - Replaced framework-first workflow prompts with an intent-first sequence that treats native CSS, Vaelis, and hybrid implementations as equal choices.
   - Removed fixed starting column ratios (such as `3/5/4`) from `game-ui/` guidance in favor of contextual spatial reasoning (content-driven pane widths, information density, persistent vs. contextual controls, and mobile fixed-bar clearance checks).
   - Added explicit guidance to verify rendered layouts in a browser rather than relying on static validation alone.
3. **Verify your copy (optional, inside the repo):**
   ```bash
   node scripts/validate-skill.mjs path/to/installed/vaelis
   ```

---

## 4. Compatibility Boundaries

- Browser support is verified via Playwright across current Chromium, Firefox, and WebKit down to `320px` viewports.
- Backward compatibility with legacy browsers lacking CSS Grid, CSS Cascade Layers (`@layer`), or Container Queries (`@container`) is not guaranteed; CSS Subgrid degrades to independent child tracks in browsers without subgrid support.
- No runtime JavaScript is introduced in Core `v0.3.0`; `vaelis-validate.mjs` is strictly a development-time CLI tool.
