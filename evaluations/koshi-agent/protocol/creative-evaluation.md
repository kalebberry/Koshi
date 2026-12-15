# Kōshi Creative Composition Evaluation Protocol

**Status:** Proposed Comparative Assessment Protocol  
**Relationship to Technical Benchmarks:** Strictly separate from [`benchmark-protocol.md`](./benchmark-protocol.md). Existing technical benchmarks and the Seven Architectural Laws remain independent **non-regression gates**—creative merit never excuses horizontal overflow, hallucinated attributes, or broken reading order.

---

## 1. Purpose

Technical correctness alone cannot detect formulaic, repetitive layouts. This protocol evaluates whether Kōshi's agent skill supports **content-driven compositional reasoning** across diverse briefs without imposing an editorial, asymmetric, or experimental aesthetic by default.

---

## 2. Independent Non-Regression Gate (Required First)

Before creative scoring, every trial must pass the technical checks in [`benchmark-protocol.md`](./benchmark-protocol.md):
- Zero hallucinated attributes or invalid CSS syntax (`kos-span`, `grid-row: subgrid`, out-of-bounds offsets/spans).
- Law I Containment: `scrollWidth <= clientWidth` at `360px`, `768px`, and `1200px`.
- Law V Accessibility: logical DOM reading order consistent with visual flow (WCAG 2.1 SC 1.3.2).
- Clean single-column collapse or intentional narrow-container reflow.

---

## 3. Creative Assessment Dimensions

Evaluate rendered desktop (`1200px`–`1280px`) and narrow (`360px`–`480px`) screenshots using a 3-point scale per dimension:
- **0** — Conflicts with brief or undermines clarity.
- **1** — Partly effective; functional but generic, uneven, or under-refined.
- **2** — Effective with clear visual and structural evidence.
- **N/A** — Dimension does not apply to the brief.
- **Unassessed** — Required visual evidence (rendered screenshots) was not available.

| Dimension | Evaluation Criteria |
| :--- | :--- |
| **1. Brief Fit** | Spatial structure, density, and visual weight genuinely serve the audience, brand tone, and functional goal. |
| **2. Visual Hierarchy** | Primary content is unmistakably distinguishable from supporting material and tertiary metadata. |
| **3. Spatial Relationships** | Gutters, intervals (*Ma*), negative space (*Yohaku*), and grouping clarify relationships rather than feeling arbitrary or uniformly padded. |
| **4. Page Rhythm** | Across multi-section pages, transitions, container widths, and `--kos-section-space` pacing create coherent cadence without monotony. |
| **5. Typography & Imagery** | Scale, reading measure, aspect-ratio framing, and text/image placement support effortless scanning and reading sequence. |
| **6. Compositional Appropriateness** | Choices of symmetry, asymmetry, repetition, or boxed cards are justified by the content rather than applied by habit. |
| **7. Cohesion** | Sections share alignment anchors and visual logic without requiring identical column splits. |
| **8. Meaningful Refinement** | When an iterative critique pass is performed, changes visibly improve hierarchy, pacing, or legibility rather than producing cosmetic churn. |

> **Review Discipline:** Record a concise rationale per dimension. When browser rendering is unavailable, label the output a **static review** and mark rendered-dependent dimensions as `Unassessed`. Do not treat rubric scores as objective truth; use blind human comparison across conditions.

---

## 4. Diagnostic Structural Diversity Metrics (Not a Quality Score)

Track structural diversity across a multi-brief suite strictly as a **diagnostic signal** to detect template lock-in. **Variety is not inherently a measure of quality**—a symmetrical catalog or repeated card grid can score 2/2 on Compositional Appropriateness when the brief warrants it.

Record across a batch of 5+ diverse briefs:
- **Column System Spread:** Distinct `kos-cols` values used (`12`, `5`, `8`, `16`, `custom`, intrinsic `auto-fit`, `.kos-flex-grid`, `.kos-sidebar-grid`).
- **Recurring Ratio Frequency:** Share of grid sections using `7:5`, `8:4`, `4:4:4`, or `2:8:2`.
- **Container Modulation:** Usage of `container-type="narrow"`, default, `wide`, and `full-bleed` across pages.
- **Card vs. Non-Card Ratio:** Proportion of sections using boxed cards vs. unboxed typographic, hairline, or media-led layouts.
- **Consecutive Identical Splits:** Count of adjacent sections repeating the exact same column split within a single page.
- **Refinement Delta:** Whether the agent explored 2–3 directions on greenfield tasks and whether rendered critique produced concrete layout revisions.

---

## 5. Suggested Comparative Trial Suite

Run the same 5 briefs across Baseline (`v0.1.0`) vs. Updated Skill under blind human review:
1. **Cultural Monograph / Exhibition Page** (tests media-led pacing, container width contrast, and unboxed typography).
2. **Dense SaaS / Utility Dashboard** (tests whether the agent avoids forcing minimalism or asymmetry when utility density is needed).
3. **Product / Plan Comparison** (tests whether the agent appropriately uses symmetry and Subgrid cards for equal peers).
4. **Long-Form Investigative Essay** (tests reading measure, `narrow` containers, asymmetric pull-quotes/figures, and vertical rhythm).
5. **Directory / Schedule Index** (tests non-12-column tracks, flush `.kos-gap-0` hairlines, or `.kos-sidebar-grid` without defaulting to cards).
