# Conventional Vaelis Documentation (Condition B Fixture)

*Derived from public documentation at `src/pages/docs/index.astro` and `README.md`.*

---

## Overview
Vaelis (格子) is a portable, framework-independent CSS layout architecture built inside `@layer vl-grid`. It provides a 12-track fractional coordinate system, responsive container queries, flexbox flow utilities, and subgrid track alignment.

## Core Principles & 12 Tracks
Think of a row as twelve equal parts:
- `6 + 6` makes two equal halves.
- `8 + 4` makes an asymmetric main area and sidebar.
- `4 + 4 + 4` makes three equal columns.
- `7 + 5` makes an editorial masthead.

## Public Classes & Attributes

### 1. Containers
- `.vl-container`: Constrains layout width with dynamic responsive margins (`clamp(1rem, 3.5vw, 3.5rem)`).
- `container-type="narrow"`: Max width 48rem (768px).
- `container-type="wide"`: Max width 90rem (1440px).
- `container-type="full-bleed"`: 100% width with inner padding.

### 2. Grid System (`.vl-grid`)
- Intrinsic default: `.vl-grid` without attributes automatically fits items using `minmax(min(100%, 16rem), 1fr)`.
- 12-Track transition: Any direct child with `vl-col-span` transitions the grid into 12 fractional tracks (`repeat(12, minmax(0, 1fr))`).
- Fixed columns: `vl-cols="1"` through `"12"`, and `"16"`.
- Custom columns: `vl-cols="custom"` with inline `style="--vl-cols: N;"`.
- Placement modifiers: `.vl-grid--fill`, `.vl-grid--fit`.

### 3. Spans & Placement
- Column span: `vl-col-span="1"` through `"12"` (or `vl-col-span="custom"` with `--vl-col-span: N`).
- Row span: `vl-row-span="1"` through `"6"` (or `vl-row-span="custom"` with `--vl-row-span: N`).
- Offsets: `vl-offset="1"` through `"6"` (starts item at column line $N+1$).
- Reordering: `vl-order="-4"` through `"4"`.

### 4. Flexbox Grid (`.vl-flex-grid`)
- Horizontal wrapping layout: `.vl-flex-grid`.
- Children receive `flex: 1 1 16rem` by default.
- Supported numeric spans `vl-col-span="1"` through `"12"` calculate gutter-deducted bases and default to `flex-grow: 0`.
- Explicit growth modifiers: `vl-grow="0"`, `vl-grow="1"`, `vl-grow="2"`, `vl-grow="3"`.

### 5. Subgrid (`[vl-subgrid]`)
- `vl-subgrid="rows"`: Inherits parent grid rows (`grid-template-rows: subgrid`).
- `vl-subgrid="cols"`: Inherits parent grid columns (`grid-template-columns: subgrid`).
- `vl-subgrid="both"`: Inherits both rows and columns.
- Note: The card specifies row span count using `vl-row-span="N"`.

### 6. Responsive Compositions (`.vl-composition`)
- Establishes a container query context (`container-type: inline-size`).
- Direct child `.vl-grid` elements collapse to single columns at container query thresholds:
  * `vl-collapse="sm"`: Stacks when container width $\le 32\text{rem}$ ($512\text{px}$).
  * Default (no attribute): Stacks when container width $\le 48\text{rem}$ ($768\text{px}$).
  * `vl-collapse="lg"`: Stacks when container width $\le 64\text{rem}$ ($1024\text{px}$).
  * `vl-collapse="none"`: Disables stacking.

### 7. Media Ratios (`vl-ratio`)
- Supported ratios: `16/9`, `4/3`, `1/1` (or `square`), `3/4`, `golden` (1.618:1), `silver` (1:1.414).
- Child images and videos automatically fill the container with `object-fit: cover`.

### 8. Utilities
- Gutters: `.vl-gap-0` (0), `.vl-gap-2` (0.5rem), `.vl-gap-4` (1rem), `.vl-gap-6` (1.5rem), `.vl-gap-8` (2rem).
- Sidebar: `.vl-sidebar-grid` (fixed 16rem column + 1fr main; collapses at `@media (max-width: 40rem)`).
- Masonry: `.vl-masonry-grid` (`columns: 3`; collapses at `@media (max-width: 40rem)`).
- Vertical spacing: `.vl-flow > * + *` (`margin-block-start: 1rem`).
- Debug overlays: `vl-debug`.
