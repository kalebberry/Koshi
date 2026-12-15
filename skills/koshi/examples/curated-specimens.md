# Kōshi Curated Specimens: Illustrative Architectural Possibilities

**Specification Version:** 0.1.0 (Aligned with Kōshi Core v0.2.0)  
**Purpose:** Standalone reference implementations demonstrating the breadth of Kōshi's native CSS primitives. These are **illustrative possibilities, not default templates**—choose track counts, proportions, and grouping forms from the content and brief.

---

## 1. Non-12-Column & Intrinsic Grids

### Why It Works
Twelve columns is only one option. Setting `kos-cols="5"` (or `"7"`, `"8"`, `"10"`, `"custom"`) lets the grid match the content's natural rhythm directly, while an unadorned `.kos-grid` uses intrinsic `auto-fit` tracks to adapt fluidly without fixed breakpoints.

### When It May Be Inappropriate
Avoid `kos-cols="5"` when multiple sections on the same page need fine fractional alignment across shared 12-track lines, and avoid intrinsic `auto-fit` when a strict visual hierarchy between dominant and secondary items is required.

```html
<!-- 5-column composition: 3-track lead paired with 2-track supporting column -->
<section class="kos-composition">
  <div class="kos-grid" kos-cols="5">
    <article kos-col-span="3">
      <span class="eyebrow">MONOGRAPH 04</span>
      <h1>Timber Joinery Without Fasteners</h1>
      <p>A 5-track lattice yields a natural 3:2 proportion without forcing a 12-column scaffold.</p>
    </article>
    <figure kos-col-span="2" kos-ratio="3/4">
      <img src="/joinery.webp" alt="Interlocking cedar timber joint detail" />
    </figure>
  </div>
</section>

<!-- Intrinsic auto-fit grid: zero explicit spans, adapts purely to item minimum width -->
<section class="kos-composition">
  <div class="kos-grid" style="--kos-grid-min-item-size: 14rem;">
    <figure kos-ratio="4/3"><img src="/plate-01.webp" alt="Plate 01" /></figure>
    <figure kos-ratio="4/3"><img src="/plate-02.webp" alt="Plate 02" /></figure>
    <figure kos-ratio="4/3"><img src="/plate-03.webp" alt="Plate 03" /></figure>
    <figure kos-ratio="4/3"><img src="/plate-04.webp" alt="Plate 04" /></figure>
  </div>
</section>
```

---

## 2. Unboxed Typographic Spread with Vertical Alignment Contrast

### Why It Works
Not every layout needs boxed cards. Pairing a flush hairline grid (`.kos-gap-0` or generous spacing) with bare typographic blocks and native `align-self: end` (contrasting against `.kos-grid`'s default `align-items: start`) creates quiet hierarchy and vertical tension through scale and placement alone.

### When It May Be Inappropriate
Avoid unboxed typographic spreads when users must scan discrete interactive objects (such as pricing tiers or product tiles) where clear container boundaries aid hit-target recognition.

```html
<section class="kos-composition">
  <div class="kos-grid" kos-cols="12">
    <header kos-col-span="9">
      <span class="eyebrow">EXHIBITION INDEX · AUTUMN</span>
      <h1>Light, Shadow, and Structural Silence</h1>
    </header>
    <aside kos-col-span="3" style="align-self: end;">
      <p>Oct 12 – Jan 18 · Hall B</p>
      <a href="#schedule">Full Program →</a>
    </aside>
  </div>
</section>
```

---

## 3. Container-Width Contrast & Whole-Page Pacing

### Why It Works
Composing a full page benefits from varying container width and vertical intervals rather than locking every band to the same `75rem` box. Transitioning from a `full-bleed` visual band into a `narrow` (`48rem`) reading column with modulated `--kos-section-space` creates unmistakable scale contrast and calm reading measure.

### When It May Be Inappropriate
Avoid frequent width shifts in dense dashboards or utility workspaces where consistent outer edges help users scan tabular data rapidly.

```html
<section class="kos-composition">
  <div class="kos-container" container-type="full-bleed">
    <figure kos-ratio="16/9" style="margin: 0;">
      <img src="/pavilion-wide.webp" alt="Wide exterior view of timber pavilion" />
    </figure>
  </div>
</section>

<section class="kos-composition" style="--kos-section-space: clamp(3rem, 8vw, 7rem);">
  <div class="kos-container" container-type="narrow">
    <article class="kos-flow">
      <h2>Notes on Thresholds</h2>
      <p>Stepping from an edge-to-edge photograph into a 48rem column lets the eye settle into long-form reading without introducing extra columns or cards.</p>
    </article>
  </div>
</section>
```

---

## 4. Asymmetric Negative Space (Off-Center Offset & Partial Row)

### Why It Works
Negative space (*Yohaku*) does not require centered `2:8:2` symmetry. An off-center offset (`kos-offset="4" kos-col-span="7"`) leaves an open left rail and a 1-track right margin, creating directional tension while keeping a comfortable reading measure. Spans do not need to sum to 12.

### When It May Be Inappropriate
Avoid large empty rails on dense marketing or data pages where above-the-fold information density is a primary user goal.

```html
<section class="kos-composition">
  <div class="kos-grid" kos-cols="12">
    <div kos-offset="4" kos-col-span="7" class="kos-flow">
      <span class="eyebrow">FIELD NOTE 07</span>
      <h2>Leaving the Left Rail Open</h2>
      <p>Offsetting a 7-track passage to start at column 5 creates an asymmetric margin that anchors attention without enclosing the text in a card.</p>
    </div>
  </div>
</section>
```

- **Contract Note (F-05):** `kos-offset="4"` sets `grid-column-start: 5`, while `kos-col-span="7"` uses longhand `grid-column-end: span 7`, so both compose cleanly without collision.

---

## 5. Controlled Native CSS Overlap (Layering on `@layer kos-grid`)

### Why It Works
Because Kōshi Core lives inside `@layer kos-grid`, unlayered author CSS can place two grid items on shared tracks for deliberate editorial layering while preserving semantic DOM order. Container collapse resets both items into a clean linear stack on narrow screens.

### When It May Be Inappropriate
Avoid overlapping text directly over busy photography without an opaque surface or scrim, and avoid overlap in functional UI where obscured edges hinder legibility or touch targets.

```html
<section class="kos-composition">
  <div class="kos-grid overlap-spread" kos-cols="12">
    <figure class="overlap-media" kos-ratio="4/3" style="margin: 0;">
      <img src="/courtyard.webp" alt="Stone courtyard in morning light" />
    </figure>
    <article class="overlap-caption">
      <span class="eyebrow">CASE STUDY</span>
      <h2>Courtyard Pavilion</h2>
      <p>Overlapping tracks tie caption and photograph into a single focal unit on wide screens.</p>
    </article>
  </div>
</section>
```

```css
/* Unlayered author CSS cleanly overrides @layer kos-grid */
.overlap-media {
  grid-column: 1 / 9;
  grid-row: 1 / 3;
}
.overlap-caption {
  grid-column: 7 / 13;
  grid-row: 2 / 3;
  z-index: 2;
  align-self: end;
  background: var(--surface, #fff);
  padding: 1.5rem;
}
@container (max-width: 48rem) {
  .overlap-media,
  .overlap-caption {
    grid-column: 1 / -1;
    grid-row: auto;
  }
}
```

---

## 6. Symmetrical Subgrid Peer Comparison (`4 : 4 : 4`)

### Why It Works
Symmetry and cards are the right choice when sibling items carry equal priority and users compare them side by side. CSS Subgrid (`kos-subgrid="rows"`) synchronizes internal header, body, and action tracks across cards without fixed heights or JavaScript.

### When It May Be Inappropriate
Avoid equal card grids when one item should clearly lead, or across consecutive page sections where repeated uniform cards flatten narrative pacing.

```html
<section class="kos-composition">
  <div class="kos-grid" kos-cols="12" style="grid-template-rows: auto auto auto;">
    <article kos-col-span="4" kos-row-span="3" kos-subgrid="rows" class="subgrid-card">
      <header>
        <span class="eyebrow">TIER 01</span>
        <h3>Core</h3>
      </header>
      <p>Concise single-line summary.</p>
      <footer><a href="#" class="btn">Select →</a></footer>
    </article>

    <article kos-col-span="4" kos-row-span="3" kos-subgrid="rows" class="subgrid-card">
      <header>
        <span class="eyebrow">TIER 02</span>
        <h3>Studio Architecture</h3>
      </header>
      <p>Longer multi-line description that automatically expands the shared middle row track for all three cards.</p>
      <footer><a href="#" class="btn">Select →</a></footer>
    </article>

    <article kos-col-span="4" kos-row-span="3" kos-subgrid="rows" class="subgrid-card">
      <header>
        <span class="eyebrow">TIER 03</span>
        <h3>Enterprise</h3>
      </header>
      <p>Dedicated support and custom integration review.</p>
      <footer><a href="#" class="btn">Select →</a></footer>
    </article>
  </div>
</section>
```

- **Syntax Invariant:** Use `kos-subgrid="rows"` (`grid-template-rows: subgrid`) with an explicit `kos-row-span`. Never write invalid `grid-row: subgrid`.

---

## 7. Content-Driven Flexbox Flow (`.kos-flex-grid`)

### Why It Works
Demonstrates Law II: unspanned items size fluidly (`flex: 1 1 16rem`), explicitly spanned items preserve proportional geometry (`flex-grow: 0`) to leave deliberate negative space, and `kos-grow="1"` opts into edge-to-edge expansion when desired.

### When It May Be Inappropriate
Avoid `.kos-flex-grid` when elements must align across both horizontal and vertical axes or share cross-card row tracks; use `.kos-grid` with `kos-subgrid` instead.

```html
<div class="kos-flex-grid">
  <div class="filter-item">Architecture</div>
  <div class="filter-item">Typography</div>
  <article kos-col-span="4" class="proportional-panel">
    <h4>Proportional Basis</h4>
    <p>Defaults to flex-grow: 0, preserving unoccupied row space.</p>
  </article>
  <article kos-col-span="4" kos-grow="1" class="expanded-panel">
    <h4>Opt-In Growth</h4>
    <p>Declares kos-grow="1" to absorb remaining free space on the line.</p>
  </article>
</div>
```

---

## 8. Multi-Row Mosaic & Sidebar Scaffolds

### Why They Work
Multi-row spans (`kos-row-span="2"`) anchor a dominant frame beside vertically stacked supporting items without needing offsets (auto-placement fills the remaining tracks). For documentation or utility shells, `.kos-sidebar-grid` provides a fixed `16rem` rail that collapses at `@media (max-width: 40rem)`, while `.kos-composition[kos-collapse="sm"]` adapts to local container width.

### When They May Be Inappropriate
Avoid multi-row bento mosaics when supporting items have unpredictable, lengthy copy that breaks visual balance against the hero frame.

```html
<!-- Multi-row mosaic (8:4 is one option; 7:5, 9:3, or inverted 4:8 work identically) -->
<section class="kos-composition">
  <div class="kos-grid" kos-cols="12">
    <figure kos-col-span="8" kos-row-span="2" kos-ratio="16/9" style="margin: 0;">
      <img src="/showcase.webp" alt="Primary project showcase" />
    </figure>
    <article kos-col-span="4">
      <h3>Primary Specification</h3>
      <p>Auto-placed in columns 9–12, row 1.</p>
    </article>
    <article kos-col-span="4">
      <h3>Secondary Note</h3>
      <p>Auto-placed in columns 9–12, row 2—no offset required.</p>
    </article>
  </div>
</section>

<!-- Container-query sidebar (collapses at <= 32rem container width) -->
<section class="kos-composition" kos-collapse="sm">
  <div class="kos-grid" kos-cols="12">
    <aside kos-col-span="3"><nav>Sidebar Navigation</nav></aside>
    <main kos-col-span="9"><h2>Main Article</h2></main>
  </div>
</section>
```
