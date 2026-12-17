# Vaelis Creative Research Baseline (v0.2.0)

**Status:** Baseline Documentation (Non-Causal Exploratory Round)  
**Date:** 2026-12-16  
**Scope:** Documentation-only preservation of the 7-project (11-page) creative stress test conducted against unmodified Vaelis Core `v0.2.0` and Vaelis Agent Skill `v0.1.0`.

> **Evidence Classification Key**
> - **[Verified Source]:** Confirmed directly in repository source files (`src/styles/vaelis.css`, `skills/vaelis/`, or example markup).
> - **[Agent-Reported]:** First-hand authoring reflection reported by the AI agent during or after implementation.
> - **[Human Observation]:** Direction or review feedback provided by the project author.
> - **[Hypothesis]:** Plausible explanation requiring controlled comparison or rendered browser verification to confirm.

---

## 1. Research Objectives & Methodology

### Objectives
1. Stress-test whether Vaelis Core (`v0.2.0`) and the Vaelis Agent Skill (`v0.1.0`) support genuinely distinct genres, art directions, and multi-page systems without collapsing into repetitive layout templates.
2. Surface real authoring friction, core CSS defects, API limitations, and skill blind spots under varied creative briefs.
3. Establish a transparent, version-controlled baseline to inform future controlled A/B experiments and targeted refinements.

### Methodology
- **Format:** Seven sequential greenfield website briefs (11 total HTML pages) authored in a single conversation using unmodified Vaelis Core (`vaelis.css`) and the canonical Agent Skill (`skills/vaelis/`).
- **Isolation of Example Code:** All 7 implementations were written to a separate local sibling directory (`vaelis-examples/`) rather than committed into the Vaelis Core repository.
- **Verification Mode:** Static markup and CSS audit against Vaelis Architectural Laws I–V (`[Agent-Reported]`). Live browser rendering and interactive testing were **not** performed during authoring (see Section 9).
- **Causality Boundary:** Because this round had no native-CSS-only control group and ran in a shared conversation context, **no causal claims are made** that Vaelis improves creativity, visual quality, or developer productivity.

---

## 2. Baseline Versions & Git References

| Artifact | Version / Identifier | Repository Reference |
| :--- | :--- | :--- |
| **Vaelis Core** | `v0.2.0` (`@layer vl-grid`, zero runtime JS) | [`src/styles/vaelis.css`](../../src/styles/vaelis.css) |
| **Vaelis Agent Skill** | `v0.1.0` | [`skills/vaelis/SKILL.md`](../../skills/vaelis/SKILL.md) |
| **Vaelis Repo Baseline Commit (`main`)** | `f6cd035dca8579dc99c9a0c760c4e0610c902567` | `main` branch (`[Verified Source]`) |
| **Prior AI Docs Merge (`main`)** | `400ffe3` (PR #32) | Historical reference prior to local folder rename |
| **Examples Repository Commit** | *Not yet initialized* | Stored separately in local `vaelis-examples/` (missing artifact — see Section 9) |

---

## 3. Shared Authoring Instructions & The Seven Creative Briefs

### Shared Creative Direction & Evaluation Rules
All seven projects followed a shared set of authoring rules (`[Human Observation]`):
- Treat each site as a bespoke commission; explore distinct compositional directions before coding.
- Let content, atmosphere, narrative, and hierarchy determine the composition; do not default to bento grids, repeated card collections, split heroes, or fixed column ratios.
- Use native CSS alongside Vaelis wherever appropriate.
- **Imagery restrictions:** No SVG illustrations, SVG backgrounds, SVG textures, decorative SVG artwork, or CSS-shape illustrations. Use thoughtfully composed CSS gradient placeholders with realistic aspect ratios so final raster artwork (WebP/AVIF/PNG/JPEG) can be substituted without redesigning the layout.
- Build functional, responsive, semantic HTML with accessible interaction patterns and logical reading order.
- Do not modify Vaelis Core or the canonical Agent Skill during the experiment.

### The Seven Briefs
1. **Ashes of Aelthorn** — Single-player dark fantasy RPG in a decaying kingdom where ancient forests consume abandoned cities. Palette: weathered parchment, charcoal, forest green, muted gold; literary typography.
2. **The Lantern Keeper** — Cozy fantasy adventure about restoring forgotten lanterns across floating islands. Evokes an illustrated storybook / handwritten travel journal. Palette: warm cream, soft botanical greens, dusty blue, amber lighting.
3. **Signal / Zero** — Independent sci-fi psychological mystery about investigating an abandoned deep-space research station. Feels like a recovered transmission / archival interface without fake terminal/cyberpunk clichés. Palette: near-black, off-white, signal orange, restrained monospace.
4. **Paper Riot** — Independent action-platformer set in a city of torn posters, zines, and screen prints. Feels like an experimental indie magazine or gig poster. Palette: saturated red, yellow, ink black, warm paper, oversized typography.
5. **Elara Voss** — Concept & environment artist portfolio focusing on ancient civilizations and monumental architecture. Presented like a curated gallery where each artwork's aspect ratio and importance determine its placement. Palette: warm neutrals, charcoal, understated accents.
6. **Yume Atelier** — Independent anime-inspired character illustrator, original character worlds, fantasy fashion, and small-batch goods. Feels like a published artbook balancing expression and creative business needs. Palette: soft lilac, ivory, muted pink, deep plum.
7. **Hollow Moon Studio** — 5-page independent game studio website (Homepage, Games Portfolio, Individual Game Detail, Studio & Team, Development Journal) uniting three contrasting game identities (dark fantasy RPG, cozy exploration, experimental narrative) under one contemporary editorial design system.

---

## 4. Project Inventory (7 Projects / 11 HTML Pages)

| # | Project | HTML Pages (11 total) | Primary Vaelis Primitives Used | Interactive Patterns |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Ashes of Aelthorn** | `ashes-of-aelthorn/index.html` | `vl-cols="10"`, `"12"`, `"16"`, `.vl-gap-0`, `vl-row-span="2"`, `vl-offset="1..6"`, `.vl-flex-grid`, `vl-ratio`, `.vl-container` (`narrow`, default, `wide`) | ARIA region tablist, `<dialog>` gallery lightbox, Steam wishlist toggle, `vl-debug` toggle |
| **2** | **The Lantern Keeper** | `the-lantern-keeper/index.html` | `vl-cols="3"`, `"12"`, `vl-subgrid="rows"` + `vl-row-span="4"`, `.vl-sidebar-grid`, intrinsic nested `.vl-grid`, stepped `vl-offset`, `vl-ratio` | Lantern flame blend tuner, `<dialog>` postcard viewer, wishlist & seasonal newsletter form, `vl-debug` toggle |
| **3** | **Signal / Zero** | `signal-zero/index.html` | `vl-cols="3"`, `"12"`, `.vl-gap-0`, stepped `vl-offset`, `vl-ratio`, `.vl-container` (`narrow`, default, `wide`) | ARIA transmission log reader, `<dialog>` optical still viewer, wishlist toggle, `vl-debug` toggle |
| **4** | **Paper Riot** | `paper-riot/index.html` | `vl-cols="5"`, `"8"`, `"12"`, `.vl-gap-2`, `vl-offset="6"`, `vl-ratio`, `.vl-container` (`narrow`, default, `wide`) | `<dialog>` screenshot viewer, press kit preview toggle, wishlist toggle, `vl-debug` toggle |
| **5** | **Elara Voss** | `elara-voss/index.html` | `vl-cols="5"`, `"12"`, `vl-offset="2"`, `"5"`, `"6"`, `vl-ratio="silver"`, `"golden"`, `"3/4"`, `"4/3"`, `"16/9"` | Museum `<dialog>` plate viewer (12 works), commission inquiry form, `vl-debug` toggle |
| **6** | **Yume Atelier** | `yume-atelier/index.html` | `vl-cols="4"`, `"10"`, `"12"`, `vl-offset="1"`, `"5"`, `"6"`, mixed `vl-ratio` (`3/4`, `16/9`, `1/1`, `4/3`, `silver`) | ARIA OC series tabs, `<dialog>` artbook viewer, commission ping-list toggle, `vl-debug` toggle |
| **7** | **Hollow Moon Studio** | `hollow-moon-studio/index.html`<br>`hollow-moon-studio/games.html`<br>`hollow-moon-studio/game-salt-crown.html`<br>`hollow-moon-studio/studio.html`<br>`hollow-moon-studio/journal.html` | `vl-cols="3"`, `"10"`, `"12"`, `"16"`, `.vl-gap-0`, `.vl-sidebar-grid`, `vl-subgrid="rows"` + `vl-row-span="4"`, `vl-offset="2"`, `"6"`, `vl-ratio`, `narrow`/`default`/`wide` containers | Portfolio & journal category filters, `<dialog>` plate viewer, `<details>` essay reader, wishlist toggle, studio inquiry form, `vl-debug` toggle |

---

## 5. Cross-Project Compositional Pattern Inventory

### Verified Pattern Frequency (`[Verified Source]` across `vaelis-examples/`)

| Compositional Pattern | Frequency | Affected Projects |
| :--- | :--- | :--- |
| Sticky top header + footer `vl-debug` toggle | 7 / 7 | All 7 |
| Alternating full-width background bands | 7 / 7 | All 7 |
| 12-column `5 + 6` or `6 + 5` split with `vl-offset="6"` | 7 / 7 | All 7 |
| Native `<dialog>` plate / screenshot lightbox | 7 / 7 | All 7 |
| Alternating left/right image-and-text entries | 5 / 7 | Aelthorn, Lantern Keeper, Paper Riot, Elara Voss, Hollow Moon |
| Asymmetric 2-row contact sheet (`7+5`/`8+4`/`9+3`) | 4 / 7 | Aelthorn, Signal/Zero, Paper Riot, Yume Atelier |
| Interactive ARIA tablist folio (`3:7` or `4:6`) | 3 / 7 | Aelthorn, Signal/Zero, Yume Atelier |
| Flush `.vl-gap-0` hairline matrix | 3 / 7 | Aelthorn, Signal/Zero, Hollow Moon |
| Centered closing CTA inside `narrow` container | 3 / 7 | Aelthorn, Signal/Zero, Yume Atelier |
| Split opening spread (media + copy) | 3 / 7 | Lantern Keeper, Paper Riot, Yume Atelier |
| CSS Subgrid peer cards (`vl-subgrid="rows"`) | 2 / 7 | Lantern Keeper, Hollow Moon (`studio.html`) |
| Sticky `.vl-sidebar-grid` dossier | 2 / 7 | Lantern Keeper, Hollow Moon (`game-salt-crown.html`) |

### Attribution: Evidence vs. Hypotheses
- **Content requirements (`[Verified Source]`):** Galleries, closing wishlist/contact actions, and multi-section narrative pacing were explicitly requested across the seven briefs.
- **Core API shaping (`[Verified Source]`):** Because `vl-offset` stops at `6` (`grid-column-start: 7`), `5 + 6 (offset 6)` and `4 + 7 (offset 5)` repeatedly emerged as the safest mathematically valid asymmetric pairs on 12-column grids.
- **Model habits & shared context (`[Hypothesis]`):** Reusing `<dialog>` lightboxes (7/7), alternating full-width bands (7/7), and `align-self: end` (6/7) was not mandated by Vaelis; it likely reflects model design defaults amplified by authoring all 7 projects in one continuous conversation.

---

## 6. Post-Build Interview: *Ashes of Aelthorn* (`[Agent-Reported]`)

Recorded immediately after completing Project 1 (before Projects 2–7):

1. **Possibilities vs. implementation speed:** Vaelis Core primarily made implementation faster via declarative layout primitives; the Agent Skill (Stage 2 direction exploration + critique anti-patterns) is what expanded creative exploration.
2. **Unnecessary influence or restriction:** `composition-guide.md` created a mild "showcase pull" toward non-12 columns and `.vl-gap-0` matrices; `vl-offset="1..6"` directly forced redesigning Character 02's far-right portrait from `vl-offset="9"` to `vl-col-span="5" vl-offset="6"`.
3. **Abandoned compositions:** (a) A far-right 4-column portrait on columns 9–12 (blocked by `vl-offset="1..6"` without custom `@container` resets); (b) controlled title-over-portrait track overlap (abandoned due to `.vl-composition` collapse fragility and lack of live browser inspection).
4. **Exploration vs. familiar patterns:** Broke habit on Hero (centered dark threshold), Regions (`3:7` 10-col tab folio), Characters (staggered unboxed entries), and Combat (`16`-col flush matrix), but still gravitated toward familiar 12-col splits for Kingdom & History (`3 + 7`) and Gallery (`8+4`, `5+7`).
5. **Most useful vs. repetitive skill parts:** Most useful: `SKILL.md` Section 3 constraints, Stage 2 direction exploration, Stage 5 strict verification rule, and `editorial/critique.md` anti-patterns. Repetitive: "Laws vs. Principles vs. Possibilities" restated across three files. Error-prone: `vl-offset` 0-indexed semantics (`vl-offset="N"` → `grid-column-start: N + 1`).
6. **Where native CSS was genuinely preferable:** Full-viewport hero layout, `align-self: end`/`center` vertical tension, atmospheric gradients, drop caps, hairline borders, `<dialog>`, and micro-layouts (headers, button groups).
7. **Without Vaelis:** Likely faster jump to code with more uniform card grids and ~80–120 lines of boilerplate CSS Grid/container/collapse rules.
8. **Additional friction:** Hardcoded `' / 12'` in `vl-debug`, single-step `N → 1` collapse without tablet intermediate, default `align-items: start` requiring `stretch` overrides on flush hairline matrices, and `vl-offset` off-by-one mental model.
9. **Core vs. Skill vs. Project CSS:** Fix `vl-debug` and investigate `vl-offset="custom"` in Core; deduplicate disclaimers and add offset/overlap guardrails in Skill; keep tablet custom reflows, borders, vertical alignment, and visual styling strictly in project CSS.
10. **Mental model:** Core alone felt like a focused spatial vocabulary (not a utility framework); Core + Skill together felt like a composition system paired with an editorial critic.

---

## 7. Cross-Project Creative Synthesis: Influence, Bias & Unexplored Territory

### Exact Skill Passages That Shaped Decisions (`[Verified Source]` + `[Agent-Reported]`)
- [`skills/vaelis/workflows/compose-and-refine.md`](../../skills/vaelis/workflows/compose-and-refine.md) (Stage 2, line 39): Prompting 2–3 distinct directions upfront prevented uniform hero/card templates.
- [`skills/vaelis/principles/composition-guide.md`](../../skills/vaelis/principles/composition-guide.md) (lines 49–51, 71–73): Naming non-12 column systems (`5`, `8`, `10`, `16`), `.vl-gap-0` flush grids, `align-self: end`, and `.vl-container` width modulation directly drove structural variety—but also acted as **soft attractors** ("showcase pull").
- [`skills/vaelis/editorial/critique.md`](../../skills/vaelis/editorial/critique.md) (lines 26–34): The anti-pattern table actively discouraged consecutive equal card grids and identical splits.

### Creative Bias & Feature-Showcase Observations (`[Agent-Reported]`)
- **Feature showcase pull:** In *Ashes of Aelthorn*, `.vl-flex-grid` with numeric `vl-col-span` on the footer and `vl-cols="16"` on flush matrices were chosen partly to exercise Vaelis primitives where simpler native Flexbox or 3/12-column grids would have been cleaner.
- **Editorial aesthetic gravity:** Even though `SKILL.md` states Vaelis does not prescribe an aesthetic, the skill's literary vocabulary (*folio*, *specimen*, *breathing room*, *editorial*) subtly steered loud briefs like *Paper Riot* toward disciplined magazine pacing rather than raw collage.

### Unexplored Compositional Possibilities
- **Controlled track overlap / layered layouts (0/7):** Avoided due to cascade tension between unlayered native `grid-column` rules and `@layer vl-grid` collapse rules, compounded by lack of rendered browser verification.
- **Purely typography-led pages without rectangular plates (0/7):** Briefs requested imagery, and rectangular plates remained the default section anchor.
- **Continuous non-banded page flow (0/7):** Every project stacked horizontal background-color `<section>` bands rather than using a continuous sheet or persistent macro-grid.
- **Visual reordering (`vl-order`: 0 uses across 11 pages):** Avoided out of Law V (WCAG 2.1 SC 1.3.2 logical reading order) caution.
- **Dense utilitarian / multi-pane dashboards (0/7):** Not covered by the 7 creative briefs.

---

## 8. Technical Defects, API Limitations & Intentional Behaviors

| # | Finding | Source Evidence | Affected Projects | Classification | Severity | Smallest Appropriate Improvement |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **`vl-debug` hardcodes `' / 12'` on non-12 grids** | [`src/styles/vaelis.css`](../../src/styles/vaelis.css) lines 492–494 (`content: attr(vl-col-span) ' / 12'`) | All 7 (`vl-cols="3"`, `"4"`, `"5"`, `"8"`, `"10"`, `"16"`) | **Actual Defect** (`[Verified Source]`) | Medium | Display `attr(vl-col-span) ' col'` by default, or scope `' / 12'` strictly to 12-col grids. |
| **2** | **`vl-offset` capped at `1..6`** | [`src/styles/vaelis.css`](../../src/styles/vaelis.css) lines 295–312 | `ashes-of-aelthorn`, `hollow-moon-studio/games.html` | **API Limitation** (`[Verified Source]`) | Medium | Investigate `vl-offset="custom"` (`--vl-offset`) or `1..11` to match `vl-cols="custom"`. |
| **3** | **`vl-offset` 0-indexed off-by-one mental model** | `vl-offset="N"` → `grid-column-start: N + 1` | `ashes-of-aelthorn`, `signal-zero`, `paper-riot` (drafting collisions caught in static audit) | **Documentation / Ergonomics Issue** (`[Agent-Reported]`) | Medium | Add a 1-line invariant rule in `SKILL.md` / `api-contracts.md`: `offset_B >= span_A` on shared rows. |
| **4** | **`.vl-sidebar-grid` uses viewport `@media (max-width: 40rem)`** | [`src/styles/vaelis.css`](../../src/styles/vaelis.css) lines 611–614 | `the-lantern-keeper`, `hollow-moon-studio/game-salt-crown.html` | **API Limitation / Inconsistency** (`[Verified Source]`) | Low–Medium | Document `40rem` viewport fallback clearly; investigate opt-in container collapse. |
| **5** | **`.vl-flex-grid` numeric `vl-col-span` does not collapse in `.vl-composition`** | [`src/styles/vaelis.css`](../../src/styles/vaelis.css) lines 333–380, 548–605 | `ashes-of-aelthorn` footer | **Intentional Behavior / Doc Gap** (`[Verified Source]`) | Medium | Document clearly that spanned `.vl-flex-grid` items need project CSS to stack on narrow screens. |
| **6** | **Unlayered native `grid-column` overrides outrank `@layer vl-grid` collapse** | [`src/styles/vaelis.css`](../../src/styles/vaelis.css) line 19 (`@layer vl-grid`) & lines 548–605 | `ashes-of-aelthorn`, `hollow-moon-studio/games.html` | **Intentional Behavior (Cascade Trade-off)** (`[Verified Source]`) | Medium | Document scoping native track overlaps inside `@container (min-width: 48rem)` in `composition-guide.md`. |
| **7** | **Single-step `N → 1` collapse & default `align-items: start`** | [`src/styles/vaelis.css`](../../src/styles/vaelis.css) lines 108, 548–605 | `ashes-of-aelthorn`, `signal-zero`, `paper-riot`, `hollow-moon-studio` | **Intentional Behavior** (`[Verified Source]`) | Low | Keep as-is in Core; cleanly overridable (`align-items: stretch`, custom `@container`) in project CSS. |

---

## 9. Evaluation Limitations & Missing Research Artifacts

### Methodological Limitations
1. **Shared conversation context:** All 7 projects were authored sequentially in one session, introducing both pattern carry-over and artificial differentiation bias.
2. **No control group:** Without parallel native-CSS-only builds, no causal claim can be made about Vaelis's impact on creative quality or speed.
3. **Gradient placeholders instead of finished raster artwork:** Uniform CSS gradients mask real-world framing issues (subject cropping, visual clutter, text contrast over detailed art).
4. **Static-only responsive verification:** No headless browser rendering or runtime `scrollWidth <= clientWidth` measurements were executed during authoring (due to local folder rename from `koshi` to `vaelis` mid-session).
5. **Unverified interactive behavior:** `<dialog>` lightboxes, ARIA tabs, category filters, forms, and `vl-debug` toggles were audited statically in code only.

### Missing Research Artifacts
- **Examples repository commit SHA:** `vaelis-examples/` is currently a local, uninitialized directory outside this repository (no Git SHA recorded yet).
- **Rendered multi-viewport screenshots:** Desktop (`1440px`), tablet (`768px`), and mobile (`390px` / `320px`) screenshots of the 11 example pages have not yet been captured.
- **Human blind review scores:** No independent human evaluation of the 7 rendered sites has been recorded yet.

---

## 10. Proposed Controlled Comparison Methodology

To test Vaelis's actual impact rigorously without shared-context bias:

- **Three Experimental Arms:**
  - **Arm A (Control):** Native CSS only (no Vaelis CSS, no Agent Skill).
  - **Arm B (Core Only):** Vaelis Core `vaelis.css` only (no Agent Skill).
  - **Arm C (Core + Skill):** Vaelis Core `vaelis.css` + Vaelis Agent Skill.
- **Brief Selection (3–4 diverse briefs):** Include at least one editorial/cultural site, one dense non-editorial utility/product interface (e.g., audio hardware or developer tool), and one multi-page site—each supplied with **real, permissively licensed raster imagery** (WebP/JPEG).
- **Session Isolation:** Run every arm × brief in a **fresh, isolated agent session** with identical prompts and identical model configuration.
- **Automated Technical Gates (Objective):** Run headless Playwright verification at `1440px`, `1024px`, `768px`, `390px`, and `320px` measuring `scrollWidth <= clientWidth`, console errors, heading hierarchy, keyboard focusability, and DOM-vs-visual reading order.
- **Blind Human Critique (Subjective):** Present anonymized rendered screenshots and live builds to reviewers using the 8-dimension rubric in [`skills/vaelis/editorial/critique.md`](../../skills/vaelis/editorial/critique.md) while tracking structural diversity strictly as a diagnostic metric, not a quality score.

---

## 11. Prioritized Research & Development Backlog

### A. Core Correctness Fixes
1. **Fix `vl-debug` `/ 12` badge on non-12-column grids** (`src/styles/vaelis.css`)
   - *Expected benefit:* Accurate debug telemetry across all column counts (`3`, `4`, `5`, `8`, `10`, `16`, `custom`).
   - *Potential unintended consequence:* Minor visual wording change (`7 col` vs `7 / 12`) if not scoped to 12-col grids.

### B. Core Capability Investigations
1. **Evaluate `vl-offset="custom"` (`--vl-offset`) or `vl-offset="1..11"`**
   - *Expected benefit:* Enables right-edge narrow placements on 12- and 16-column grids without unlayered `grid-column-start` overrides that break `.vl-composition` collapse.
   - *Potential unintended consequence:* Slight CSS growth; may encourage offset overuse where `justify-self` or fewer columns is cleaner.
2. **Evaluate opt-in container-aware collapse for `.vl-sidebar-grid` inside `.vl-composition`**
   - *Expected benefit:* Aligns sidebar behavior with Vaelis's container-query architecture.
   - *Potential unintended consequence:* Potential breaking change for existing `.vl-sidebar-grid` users unless strictly opt-in or versioned.

### C. Agent Skill Refinements
1. **Deduplicate repeated "Laws vs. Principles" boilerplate** across `SKILL.md`, `compose-and-refine.md`, and `composition-guide.md`
   - *Expected benefit:* Tighter token footprint and higher signal density.
   - *Potential unintended consequence:* Standalone reads of `composition-guide.md` still need a 1-line cross-reference back to `SKILL.md`.
2. **Add 3 concise technical guardrails** (`vl-offset` same-row math, `@container (min-width: ...)` scoping for native overlaps, `.vl-flex-grid` non-collapsing spans)
   - *Expected benefit:* Prevents the three most frequent authoring mistakes observed across the 7 builds.
   - *Potential unintended consequence:* Must respect `SKILL.md`'s line budget (place examples in `references/api-contracts.md`).
3. **Add a brief macro-structure question to Stage 2** (continuous sheet vs. banded sections vs. index)
   - *Expected benefit:* Reduces automatic full-width alternating-band habits without prescribing a layout.
   - *Potential unintended consequence:* Could add unnecessary deliberation on small tasks if not scoped strictly to greenfield work.

### D. Documentation Improvements
1. **Clarify `.vl-sidebar-grid` `40rem` viewport collapse and `.vl-flex-grid` span non-collapse** in public `/docs/layout/` and `/docs/responsive/` pages.
   - *Expected benefit:* Eliminates false assumptions about container collapse behavior.
   - *Potential unintended consequence:* None if kept concise.

### E. Future Comparative Experiments
1. **Execute the 3-arm controlled study (Section 10)** with fresh sessions, real raster imagery, rendered Playwright checks, and blind human review.
   - *Expected benefit:* Produces defensible comparative evidence separating Vaelis effects from model habits.
   - *Potential unintended consequence:* Higher time/evaluation cost; requires strict prompt hygiene to avoid leaking arm identity.

### F. Things Vaelis Should Deliberately Avoid Implementing
1. **Multi-tier responsive span attributes (`vl-md-col-span`, `vl-lg-col-span`)** — Bloats Core into a utility framework; intermediate tablet reflows belong in native CSS `@container` rules.
2. **Visual, spacing, border, or typography utilities (`.vl-p-4`, `.vl-border`, `.vl-align-end`)** — Staying strictly spatial is what allowed Vaelis to serve 7 radically different art directions cleanly.
3. **Mandatory section templates or aesthetic presets** — Even optional examples exerted mild "showcase pull"; formal presets would reintroduce formulaic AI compositions.
