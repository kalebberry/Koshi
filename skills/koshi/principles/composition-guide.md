# Kōshi Composition Guide: Spatial Reasoning & Layout Architecture

**Specification Version:** 0.1.0 (Aligned with Kōshi Core v0.2.0)  
**Scope:** Contextual principles for content-driven primitive selection, whole-page rhythm, and expressive spatial relationships.

> **Laws, Principles, and Possibilities:** [Architectural Laws](../references/architectural-laws.md) are strict engineering invariants (containment, flow, alignment, accessibility). The principles below are contextual design guidance, not dogma. Specific ratios, column counts, and examples are **optional possibilities**—never default templates.

---

## 1. The Four Foundational Pillars

Kōshi is built on the understanding that modern layout systems are complementary, not competing. Selecting the right primitive is the first architectural decision:

```
┌────────────────────────────────────────────────────────────────────────┐
│                        THE FOUR LAYOUT PILLARS                         │
├───────────────────┬───────────────────┬────────────────────────────────┤
│ Pillar            │ Native Mechanism  │ Compositional Responsibility   │
├───────────────────┼───────────────────┼────────────────────────────────┤
│ 1. Architecture   │ CSS Grid          │ Deliberate multi-axis geometry,│
│                   │ (.kos-grid)       │ spatial frameworks, track lines│
├───────────────────┼───────────────────┼────────────────────────────────┤
│ 2. Flow           │ Flexbox           │ One-dimensional distribution,  │
│                   │ (.kos-flex-grid)  │ natural wrapping, content rhythm│
├───────────────────┼───────────────────┼────────────────────────────────┤
│ 3. Alignment      │ CSS Subgrid       │ Cross-card track synchronization│
│                   │ ([kos-subgrid])   │ without flattening DOM hierarchy│
├───────────────────┼───────────────────┼────────────────────────────────┤
│ 4. Context        │ Container Queries │ Local responsive adaptation    │
│                   │ (.kos-composition)│ based on available parent space│
└───────────────────┴───────────────────┴────────────────────────────────┘
```

### Primitive Selection Matrix

| Content & Layout Need | Recommended Primitive | Why This Primitive? |
| :--- | :--- | :--- |
| Asymmetric magazine spreads, bento grids, full-page scaffolds | **CSS Grid (`.kos-grid`)** | Coordinates both columns and rows simultaneously on a shared fractional coordinate system. |
| Tag clouds, navigation bars, metadata badges, wrapping media lists | **Flexbox (`.kos-flex-grid`)** | Allows content to flow organically, size intrinsically, and wrap naturally when line space is exceeded. |
| Multi-column feature cards where titles, copy, and CTAs must align across cards | **CSS Subgrid (`[kos-subgrid="rows"]`)** | Child cards participate directly in parent row tracks, eliminating uneven heights without JavaScript. |
| Components embedded in unknown parent containers (e.g., sidebar vs. main content) | **Container Queries (`.kos-composition` / `.kos-cq`)** | Adapts layout based on immediate container width rather than global viewport width. |

---

## 2. Content-Driven Composition & Track Systems

Start with the content's role, reading measure, media aspect, and audience—not a preset ratio or card template:

- **Choose the Right Column System:** Twelve columns (`kos-cols="12"`) is versatile, not compulsory. Use `kos-cols="5"`, `"7"`, `"8"`, `"10"`, `"16"`, `kos-cols="custom"` (`--kos-cols`), or an unadorned intrinsic `.kos-grid` (`auto-fit` with `--kos-grid-min-item-size`) whenever the content calls for it.
- **Beyond Cards:** Boxed cards work well for discrete peer objects (products, plans, comparable modules). For essays, indexes, portfolios, or announcements, unboxed typographic columns, hairline-divided flush grids (`.kos-gap-0`), bare media spreads, or `.kos-sidebar-grid` often read with greater clarity.
- **Container Width Contrast:** Modulate `.kos-container` across sections—`container-type="narrow"` (`48rem`) for sustained reading, default (`75rem`) for balanced structure, `wide` (`90rem`) for dense indexes or galleries, and `full-bleed` for immersive bands.

---

## 3. Hierarchy, Scale & Dominance

Composition begins by deciding what leads and what supports:

1. **Single Dominant Mass:** Establish clear precedence through proportion, scale, or isolation—whether that anchor is a wide photograph, an oversized display headline, a key metric, or a tall multi-row block (`kos-row-span`).
2. **Supporting Narrative & Utility:** Allocate complementary tracks to fit comfortable reading measures ($45$–$75$ characters for body copy) rather than mechanically filling remaining columns.
3. **Tertiary Metadata:** Tuck indices, timestamps, captions, or tags into compact rails, intrinsic Flexbox rows, or Subgrid tracks so they stay legible without competing with the anchor.

*Possibilities, not rules:* A dominant-to-supporting relationship can be subtle (e.g., `7:5`), pronounced (`8:4`, `9:3`, `10:2`), inverted (`4:8` or `5:7`), or achieved via vertical scale and container width rather than side-by-side splits.

---

## 4. Whole-Page Rhythm, Asymmetry & Visual Tension

Compose a **page**, not a stack of unrelated sections (see [Editorial Critique](../editorial/critique.md)):

- **Page Pacing & Section Relationships:** Establish recurring alignment anchors across bands while varying density, weight, and vertical intervals (`--kos-section-space`, default `clamp(2.5rem, 6vw, 6rem)`). Avoid repeating identical splits or equal card grids across consecutive sections unless systematic catalog uniformity serves the brief.
- **Symmetry vs. Asymmetry:** Symmetry (`6:6`, `4:4:4`, centered `2:8:2`) communicates stability, comparison, and calm—it is a valid choice whenever content items are true peers. Asymmetry creates directional momentum and hierarchy; it can also be expressed vertically by pairing `.kos-grid`'s default `align-items: start` with native CSS `align-self: end` or `center` on supporting blocks.
- **Visual Tension:** Productive tension arises from deliberate contrast—tight gutters (`.kos-gap-0` or `.kos-gap-2`) against generous section intervals, a wide panoramic band above a narrow offset reading column, off-center placement (`kos-offset="1"` or `"4"`), or diagonal weight shifts across rows.

---

## 5. Spatial Intervals and Negative Space

Kōshi translates spatial discipline into practical web layout choices:

### Negative Space (Intentional Emptiness)
Negative space can act as an active compositional element—through empty left/right rails (`kos-offset`), partial rows (spans do **not** need to sum to 12), or non-growing `.kos-flex-grid` items (`flex-grow: 0`).
- **Distinguishing Intent from Gaps:** Unoccupied space may be intentional negative space or an unconsidered gap. Verify design intent before leaving large voids.
- **Aesthetic Authority:** Negative space is an option, not dogma. Dense commercial interfaces, data dashboards, and edge-to-edge layouts (`kos-grow="1"`) are equally valid when the brief calls for them.

### Spatial Intervals (Rhythm Between Elements)
Spatial intervals govern the cadence between elements and sections:
- Group related items closely (`.kos-gap-2`, `.kos-gap-4`) and separate distinct narrative units with larger intervals (`--kos-section-space` or native block margins).
- Use proportional framing (`kos-ratio`: `16/9`, `4/3`, `1/1`, `3/4`, `golden`, `silver`) to hold visual rhythm without layout shift while media loads.

---

## 6. Layering & Intentional Grid Breaking

Because Kōshi Core lives inside `@layer kos-grid`, unlayered native CSS composes cleanly with Kōshi tracks for expressive work:

- **Controlled Layering / Overlap:** Place two grid children on overlapping tracks using native `grid-column` / `grid-row` and `z-index` (e.g., an editorial caption card overlapping the lower corner of a media frame). Ensure readable contrast over imagery and verify that container collapse (`@container`) resets overlapping items cleanly into a linear single-column stack on narrow viewports.
- **Intentional Grid Breaking:** Break out of the standard container rhythm deliberately using `.kos-container[container-type="full-bleed"]` (with `.kos-container__inner` for aligned content) or custom asymmetric `grid-template-columns` when a focal element earns the break. Always preserve Law I (zero horizontal overflow down to `320px`) and Law V (logical DOM reading order).

---

## 7. Responsive Composition & Container Context

Responsive design in Kōshi is container-driven, but recognizes legitimate uses of viewport media queries:

- **Container Queries for Components:** Wrap multi-column layouts inside `.kos-composition` to collapse tracks into single-column stacks based on local container width:
  - Dense cards or compact sidebars $\to$ Early collapse `kos-collapse="sm"` ($32\text{rem}$ / $512\text{px}$).
  - Standard multi-column cards $\to$ Default collapse ($48\text{rem}$ / $768\text{px}$).
  - Wide panoramic media spreads $\to$ Late collapse `kos-collapse="lg"` ($64\text{rem}$ / $1024\text{px}$).
  - Fixed layouts $\to$ `kos-collapse="none"`.
- **Viewport Media Queries for Macro Layout:** Viewport media queries (`@media`) remain entirely appropriate and necessary for macro page scaffolding (e.g. outer page margins, header/nav hiding, print stylesheets, user accessibility preferences like `prefers-reduced-motion`, and mobile fallbacks such as Kōshi's `@media (max-width: 40rem)`).
- **Legitimate Nested Grids:** Independent nested grids are completely valid when a child card requires its own independent column geometry (e.g. a 3-button toolbar or status grid). Subgrid is only needed when sibling cards must synchronize tracks across columns.

---

## 8. Reading Order & Accessibility Considerations

Layout geometry must never compromise accessibility:
1. **DOM Order is Reading Order:** Screen readers and keyboard navigation follow DOM source sequence, not visual CSS coordinates.
2. **Audit Visual Reordering:** When using `kos-order` or `kos-offset`, verify that visual positioning does not create a disorienting disconnect with logical reading sequence (WCAG 2.1 SC 1.3.2).
3. **Heading Hierarchy:** Structural layout containers (`article`, `section`, `div`) must not replace proper semantic heading tags (`h1`–`h6`).
