# Vaelis Developer Guide — Entry Points & Workflows

**Product:** Vaelis — Studio Eien  
**Core Version:** v0.3.0 | **Skill Version:** v0.2.0  
**Design Philosophy:** Human-First · Native CSS · Progressive Enhancement · Zero Runtime JavaScript

---

## 1. Choosing Your Entry Point

Vaelis is designed to fit your exact workflow. You do not need AI, Astro, Vue, or a node build step to use Vaelis. Choose the entry point that matches your needs:

| Entry Point | What It Is | Best For | Prerequisites |
| :--- | :--- | :--- | :--- |
| **1. Vaelis Core** | Standalone CSS stylesheet (`vaelis.css` readable with full MIT notice: `18,958 B` LF / `19,634 B` CRLF / `4,274 B` gzip / `3,411 B` Brotli; `vaelis.min.css` minified with full MIT notice: `12,384 B` raw / `3,078 B` gzip / `2,496 B` Brotli). | Any web project (HTML, React, Svelte, Vue, Django, Rails, static sites). | None. Just a `<link>` tag. |
| **2. Public Documentation** | In-depth technical guides, API reference, and architectural laws. | Understanding grid math, subgrid baselines, and container query responsive behavior. | Browser. |
| **3. Composition Lab** | Interactive visual sandbox with real-time resizing and lattice overlay. | Exploring spatial relationships, testing responsive breakpoints, and visual prototyping. | Modern browser (`/lab/`). |
| **4. Exported Compositions** | Curated, self-contained HTML/CSS specimens. | Copy-pasting production-ready magazine layouts, bento grids, and hero sections. | None. Copy HTML/CSS. |
| **5. Optional Agent Skill** | Modular context architecture (8 Markdown files) for AI assistants. | Pairing with AI coding tools (Claude Code, Cursor, Antigravity) with documented API contracts and automated context integrity checks. | AI assistant CLI/editor. |

---

## 2. Using Vaelis Core Without AI

Vaelis is first and foremost a human-first CSS composition architecture. To use it in any web page:

### Thinking in Vaelis

Start with spatial intent, not class names. Ask these questions before choosing a layout primitive:

| Question | Primitive | Responsibility |
| :--- | :--- | :--- |
| How much space do I have? | `.vl-container` | Boundaries |
| How should I adapt to that space? | `.vl-composition` | Context |
| How should I organize that space? | `.vl-grid` | Structure |
| How should content flow through that space? | `.vl-flex-grid` | Flow |
| How should nested content align within that space? | `vl-subgrid` | Alignment |

The container is a spatial foundation, not a fifth architectural pillar. Choose only the primitives your layout needs; these questions are a decision framework, not a mandatory nesting order.

#### Boundaries are not responsive context

Use `.vl-container` for centered, fluid content boundaries and maximum widths (default 75rem, narrow 48rem, wide 90rem). It does not establish a container query context.

Use `.vl-composition` when a direct child `.vl-grid` should stack based on local available width. The default collapse threshold is 48rem; `vl-collapse="sm"` uses 32rem, `vl-collapse="lg"` uses 64rem, and `vl-collapse="none"` disables stacking. For a custom query context without the composition stacking contract, use `.vl-cq`.

| Layout intent | Choose |
| :--- | :--- |
| Centered reading column | Container |
| Full-bleed responsive editorial grid | Composition + Grid |
| Centered responsive feature | Container + Composition + Grid |
| Naturally wrapping items | Flexbox |
| Shared header, body and footer tracks across cards | Grid + Subgrid |

#### Compose from intent

For a centered editorial feature, combine boundaries, context and structure:

```html
<section class="vl-container">
  <div class="vl-composition">
    <div class="vl-grid" vl-cols="12">
      <article vl-col-span="8">Feature content</article>
      <aside vl-col-span="4">Supporting content</aside>
    </div>
  </div>
</section>
```

The container constrains the section; the composition measures its local width; the grid defines the track relationships. At the default collapse threshold, the two items stack. Keep the grid a direct child of the composition wrapper.

Choose Flexbox instead when items should distribute and wrap naturally rather than occupy deliberate two-dimensional tracks. Explicit numeric flex spans preserve unoccupied space unless growth is opted into. Use Subgrid when nested items need to inherit parent tracks, not merely because a grid is nested.

Respect negative space: empty space is a valid design decision. Do not force spans to fill every row. Preserve meaningful DOM order and test layouts at narrow local widths, including inside sidebars on wide viewports.

### Quick Start HTML Template
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Vaelis Composition</title>
  <!-- Link the standalone CSS -->
  <link rel="stylesheet" href="path/to/vaelis.css" />
  <style>
    /* Optional project aesthetic styling */
    body { font-family: system-ui, sans-serif; margin: 0; padding: 2rem; }
    .card { background: #f4f4f4; padding: 1.5rem; border-radius: 4px; }
  </style>
</head>
<body>

  <!-- The .vl-composition wrapper activates responsive container-query stacking -->
  <section class="vl-composition">
    <div class="vl-grid" vl-cols="12">
      <article vl-col-span="8" class="card">
        <h1>Asymmetric Feature</h1>
        <p>Spans 8 columns on wide screens, automatically collapses to a full stack on narrow screens.</p>
      </article>
      <aside vl-col-span="4" class="card">
        <h2>Sidebar</h2>
        <p>Spans 4 columns.</p>
      </aside>
    </div>
  </section>

</body>
</html>
```

---

## 3. Pairing with an AI Assistant (Optional Skill)

When working with an AI coding assistant equipped with the Vaelis skill, the assistant will write idiomatic Vaelis markup adhering to the 7 Architectural Laws and will avoid common CSS grid anti-patterns.

### Example Human Request to Agent
```text
I need an editorial product showcase section for a modern ceramics studio:
- A dominant feature card showcasing the hero vessel (spanning 8 columns) with an accent quote.
- Two stacked secondary cards on the right (each spanning 4 columns).
- The secondary cards should align their header baselines using Subgrid.
- Preserve intentional negative space below the feature card.
- Use native Vaelis markup and ensure clean responsive stacking on mobile.
```

### What the Agent Produces
The agent reads `SKILL.md`, consults `references/api-contracts.md` and `references/architectural-laws.md`, and generates verified, valid markup:
```html
<section class="vl-composition">
  <div class="vl-grid" vl-cols="12">
    <!-- Dominant Hero Card -->
    <article vl-col-span="8" vl-row-span="2" class="hero-card">
      <span class="eyebrow">Studio Edition</span>
      <h2>The Kuro Vessel</h2>
      <p>Hand-thrown stoneware with matte iron glaze.</p>
    </article>

    <!-- Secondary Card 1 with Subgrid row alignment -->
    <article vl-col-span="4" vl-subgrid="rows" class="detail-card">
      <h3>Materiality</h3>
      <p>Locally sourced high-fire grogged stoneware.</p>
    </article>

    <!-- Secondary Card 2 with Subgrid row alignment -->
    <article vl-col-span="4" vl-subgrid="rows" class="detail-card">
      <h3>Firing Process</h3>
      <p>72-hour reduction in an anagama wood kiln.</p>
    </article>
  </div>
</section>
```

---

## 4. Architectural Boundaries, Safe Practices & Escape Hatches

- **Grid Spans:** Numeric column spans are `1` through `12` (or `vl-col-span="custom"` with `--vl-col-span`). Row spans are `1` through `6` (or `vl-row-span="custom"` with `--vl-row-span`).
- **Absolute Offset Semantics:** `vl-offset="N"` skips `N` tracks from column line 1 (`grid-column-start: N + 1`); it is an absolute track start, not a relative gap after the previous sibling. Numeric offsets support `1` through `6`. For `0` or positions beyond track 7 (e.g., columns 9–12 on a 12-track grid), use `vl-offset="custom" style="--vl-offset: 8;"` (negative integers clamp safely to `0`, and `--vl-offset` does not inherit into nested grids). For non-overlapping explicit siblings sharing a row (`B` after `A`), maintain `offset_B >= offset_A + span_A` and `offset + span <= N`.
- **Direct-Child Composition Collapse Scope:** `.vl-composition` container-query stacking targets direct-child grids only (`.vl-composition > .vl-grid`), protecting nested micro-grids (such as 2-column slot grids inside a sidebar) from unintended collapse.
- **Numeric Flexbox Spans:** In `.vl-flex-grid`, explicit numeric spans (`vl-col-span="1..12"`) default to `flex-grow: 0` with gutter-aware `flex-basis` to preserve negative space; unspanned items inherit `flex: 1 1 var(--vl-grid-min-item-size)`. To expand a spanned item, add `vl-grow="1"`. For short intrinsic pill/tag strips, prefer plain native CSS `display: flex; flex-wrap: wrap; gap: 0.5rem;`.
- **Subgrid Mobile Gap Customization:** When `.vl-composition` collapses a `[vl-subgrid]` item, it switches to `display: flex; flex-direction: column; gap: var(--vl-subgrid-gap, 0.75rem);`. Set `--vl-subgrid-gap: 0;` on flush-bordered cards if no stacked gap is desired.
- **Native CSS Integration & Escape Hatches:** Because all Vaelis rules live inside `@layer vl-grid`, unlayered project CSS (mixed fixed/fluid tracks like `grid-template-columns: 21rem minmax(0, 1fr) 22rem`, intermediate tablet `@media` overrides, `align-items: stretch`, or intentional overlap on shared rows) overrides Vaelis cleanly without `!important`.
- **Mobile Containment:** Do not combine fixed inline pixel widths with Vaelis grids. If using `aspect-ratio: 16/9`, omit rigid `min-height: 220px` or apply it conditionally via `@container (min-width: 480px)` to avoid horizontal overflow traps.

---

## 5. Distributions & Consumer Markup Validator

### Readable and Minified Distributions
- **`public/downloads/vaelis.css`** — Readable canonical stylesheet with full MIT copyright and permission notice (`18,958 B` LF / `19,634 B` CRLF; `4,274 B` gzip / `3,411 B` Brotli at gzip level 9 / Brotli quality 11) with `.sha256` checksum.
- **`public/downloads/vaelis.min.css`** — Deterministic `esbuild`-minified stylesheet with full MIT copyright and permission notice (`12,384 B` raw / `3,078 B` gzip / `2,496 B` Brotli) and `.sha256` checksum, verified across the full cross-engine Playwright regression suite.

### Optional Standalone Consumer Markup Validator
External consumers do **not** need to install the Vaelis repository or any npm packages. Download `vaelis-validate.mjs` (from `public/downloads/vaelis-validate.mjs` or `/downloads/vaelis-validate.mjs`) and run it directly with Node.js 18+:

```bash
# Standalone consumer usage (zero dependencies):
node vaelis-validate.mjs path/to/your-project

# Inside the Vaelis repository:
npm run validate:markup -- path/to/your-project

# Machine-readable JSON or fail-on-warnings mode:
node vaelis-validate.mjs path/to/your-project --json
node vaelis-validate.mjs path/to/your-project --strict
```

**Scope & Limitations:** Checks unknown `vl-*` attributes, unsupported literal values, invalid numeric ranges, missing/invalid custom properties, incompatible Grid/Flexbox attribute pairings, invalid `grid-row: subgrid` CSS, and potential unintended implicit tracks (`data-vl-allow-implicit` opts out). Dynamic framework template bindings (JSX/TSX, Astro frontmatter/expressions, Vue `:attr`/`v-bind:`, Svelte `style:--vl-*`, Mustache/ERB/Liquid), CSS math expressions (`calc()`, `var()`), and custom properties defined in external stylesheets cannot be resolved statically and are reported as non-fatal `info` diagnostics rather than errors. Exotic template preprocessors (e.g., Pug, Haml) are not supported.
