# Vaelis

**A human-first, native CSS spatial composition system for intentional web layouts.**

Crafted by **Studio Eien** · Released as **v0.2.0** (Core) and **v0.1.0** (Optional Agent Skill).

---

## 1. What is Vaelis?

Vaelis is a framework-independent CSS layout architecture founded on mathematical rigor, intentional spatial rhythm, and respectful white space.

> **Formerly Kōshi.** The project was renamed Vaelis and the `kos-` prefix became `vl-`. If you are upgrading, see the [rename migration guide](docs/migration-vaelis-rename.md).

Instead of drowning markup in dozens of utility classes or relying on heavy JavaScript layout runtimes, Vaelis uses clean semantic HTML with declarative attribute modifiers (`vl-cols`, `vl-col-span`, `vl-offset`, `vl-subgrid`, `vl-grow`) powered by modern native CSS.

### Who is Vaelis for?
- **Design Engineers & Frontend Architects:** Developers who care about proportional geometry, baseline alignment, and container responsiveness.
- **Minimalists & Modern Web Advocates:** Teams building fast, resilient websites with zero JavaScript runtime overhead.
- **Engineers Pairing with AI Assistants:** Developers seeking disciplined, contract-backed layout authoring when pairing with AI coding assistants.

---

## 2. The Four Architectural Pillars

Vaelis integrates four complementary native CSS specifications into a unified composition language:

| Pillar | Underlying CSS Standard | Compositional Role in Vaelis |
| :--- | :--- | :--- |
| **1. Grid — Architecture** | CSS Grid Layout Level 1 & 2 | Deliberate spatial structure, proportional 12-track rows, asymmetric feature layouts, and custom ratios. |
| **2. Flexbox — Flow** | CSS Flexible Box Layout Level 1 | Content-driven distribution, natural wrapping, proportional bases, and deliberate negative space. |
| **3. Subgrid — Alignment** | CSS Grid Layout Level 2 (`subgrid`) | Shared track relationships across independent nested components without flattening semantic DOM hierarchies. |
| **4. Container Queries — Context** | CSS Containment Level 3 (`@container`) | Self-contained component responsiveness based on available spatial container width rather than fragile viewport queries. |

All four pillars are governed by the **[Seven Architectural Laws of Vaelis](docs/architectural-laws-spec.md)** (Containment, Flow, Alignment, Context, Accessibility, Graceful Degradation, Zero Runtime Dependencies).

---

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

---

## 3. Quick Start (Using Vaelis Without AI)

Vaelis Core requires **zero runtime JavaScript**, **zero build steps**, and **zero dependencies**. It works in plain HTML, Astro, React, Vue, Svelte, Django, Rails, or WordPress.

### 1. Include the Stylesheet
Download `vaelis.css` or link it directly in your HTML `<head>`:
```html
<link rel="stylesheet" href="path/to/vaelis.css" />
```

### 2. Compose an Editorial Layout
```html
<!-- .vl-composition activates container-query responsive stacking -->
<section class="vl-composition">
  <div class="vl-grid" vl-cols="12">
    <!-- Asymmetric Feature Article (spans 8 columns on desktop) -->
    <article vl-col-span="8">
      <span class="eyebrow">Architecture</span>
      <h1>Structure Shapes Experience</h1>
      <p>Vaelis provides proportional spatial balance across responsive viewports.</p>
    </article>

    <!-- Supporting Sidebar (spans 4 columns on desktop) -->
    <aside vl-col-span="4">
      <h2>Related Notes</h2>
      <p>Content stacks into a single column automatically on narrow screens.</p>
    </aside>
  </div>
</section>
```

---

## 4. The Five Developer Entry Points

Vaelis is organized so you can adopt only what you need:

1. **[Vaelis Core (`vaelis.css`)](dist/downloads/vaelis.css):** Standalone, production-ready stylesheet (~17 KB unminified, ~3.5 KB gzip).
2. **[Documentation (`/docs/`)](https://koshi.eien.studio/docs/):** Comprehensive API reference, mathematical formulas, and tutorial guides.
3. **[Composition Lab (`/lab/`)](https://koshi.eien.studio/lab/):** Interactive visual sandbox with live lattice grid overlay and responsive container resizing.
4. **Exported Compositions:** Self-contained, framework-agnostic HTML/CSS specimens ready to paste into any project.
5. **[Optional Agent Skill (`skills/vaelis/`)](docs/agent-skill-installation.md):** 8-file Interpretable Context Architecture (ICM) for AI coding assistants.

For details on each entry point, see the **[Developer Guide](docs/developer-guide.md)**.

---

## 5. The Optional Agent Skill (ICM Architecture)

Vaelis is completely usable by human developers without AI. However, for teams developing with AI coding tools (Claude Code, Cursor, Google Antigravity, OpenAI Codex), Vaelis provides an optional, modular agent skill.

### Progressive Context Disclosure
Rather than injecting a massive, monolithic documentation file that clutters LLM context windows, Vaelis uses **Progressive Context Disclosure**:
- A lightweight router (`skills/vaelis/SKILL.md`, maintained under an internal Vaelis budget of $\le 100$ lines) is exposed to the agent.
- Child documents (API contracts, architectural laws, composition guides, anti-patterns, workflows, curated specimens, and editorial critique) are loaded **on demand** only when relevant.
- A fixture-based document-selection comparison demonstrated a **63.7% reduction in selected-document word count** on matched authoring tasks (averaging 2,911 retrieved words under progressive disclosure vs. 8,029 words for monolithic context). This metric reflects document selection volume and does not represent measured live agent token or financial savings.

### Asking an Agent for a Vaelis Layout
With the skill installed, you can prompt your AI assistant with content and intent rather than prescribing fixed track ratios:
```text
Design a responsive exhibition landing page using Vaelis:
- Lead with a full-bleed architectural photograph and concise title block.
- Follow with a narrow long-form curatorial note and an unboxed 5-column exhibition schedule.
- Use native Vaelis markup inside .vl-composition and vary section pacing with --vl-section-space.
- Ensure Law I (Containment) holds down to 320px mobile viewports.
```

The agent loads the appropriate reference files and writes precise, valid Vaelis markup adhering to documented API contracts and avoiding common traps like invented attributes (`vl-span`) or invalid CSS properties (`grid-row: subgrid`).

See **[Agent Skill Installation](docs/agent-skill-installation.md)** to install the skill in Claude Code, Cursor, Antigravity, or Codex.

---

## 6. Supported API & Architectural Boundaries

### Supported HTML Attributes
- **Columns:** `vl-cols="1..12|custom"`
- **Column Spans:** `vl-col-span="1..12|custom"`
- **Row Spans:** `vl-row-span="1..6|custom"`
- **Offsets:** `vl-offset="1..6"`
- **Visual Order:** `vl-order="-1|0|1|2|first|last"`
- **Subgrid:** `vl-subgrid="rows"`
- **Flexbox Growth:** `vl-grow="0|1|2|3"` (explicit spans default to `0` to preserve negative space)
- **Aspect Ratios:** `vl-ratio="1:1|4:3|16:9|21:9"`
- **Responsive Collapse:** `vl-collapse="sm|lg|none"` (omit for the default threshold)
- **Lattice Debug:** `vl-debug`

### Architectural Boundaries & Safe Practices
- Responsive container stacking is activated by wrapping grids in `.vl-composition`.
- Grid item spans use longhand `grid-column-end: span N` to prevent collision with offsets.
- When using `aspect-ratio: 16/9`, omit rigid `min-height: 220px` or apply it conditionally via container queries (`@container (min-width: 480px)`) to avoid intrinsic size transfer overflow on mobile screens.

---

## 7. Compatibility & Verification Limitations

- **Browser Support:** Cross-browser verified via Playwright across Chromium 159+, Firefox 159+, and WebKit 27+ on Windows, macOS, and Linux. Supported down to $320\text{px}$ mobile screens.
- **CSS Subgrid:** Requires modern evergreen browsers (Chrome 117+, Firefox 71+, Safari 16+). In legacy browsers without subgrid support, layouts degrade gracefully to independent child tracks.
- **Container Queries:** Native browser support in Chrome 105+, Firefox 110+, Safari 16+.
- **Agent Skill Compatibility:** Verified locally with live invocation in Google Antigravity. Documented filesystem conventions provided for OpenAI Codex, Claude Code, and Cursor.

---

## 8. Local Development

To run the documentation website and interactive Composition Lab locally:

```bash
# Clone the repository
git clone https://github.com/kalebberry/koshi.git
cd koshi

# Install dependencies (Node.js LTS 20+ or 22+ recommended)
npm install

# Start development server
npm run dev

# Run unit tests and typecheck
npm run test:unit
npm run check

# Build static production site and download artifacts
npm run build
```

---

## 9. License & Attribution

Vaelis is open-source software licensed under the **[MIT License](LICENSE)**.  
Crafted with intention by **Sourumeiji / Studio Eien** (2026).
