# Kōshi Workflow: Compose and Refine

**Specification Version:** 0.1.0 (Aligned with Kōshi Core v0.2.0)  
**Purpose:** Actionable operational runbook for designing, authoring, and refining Kōshi web compositions.

---

## 1. The Adaptable 6-Stage Lifecycle

```
Understand ──> Plan ──> Compose ──> Refine ──> Verify ──> Handoff
     │                                                     ▲
     └───────────── Fast-Path (Minor / Reversible) ────────┘
```

The workflow is adaptable. Simple tasks (e.g. modifying a span or offset) use the **Fast-Path Workflow**, skipping detailed stage narration and proceeding directly to Compose and Verify.

---

### Stage 1: Understand
**Objective:** Capture content, audience, purpose, visual intent, and project constraints without imposing premature layout patterns.

- **Actions:**
  1. Identify content elements and relative priority: headlines, body copy, media, data, actions, metadata.
  2. Identify audience, purpose, and target context: full page, editorial essay, product showcase, index/catalog, dashboard, or embedded region.
  3. Identify established design conventions: existing typography, spacing scales, density expectations, or brand tone.
  4. Identify responsive requirements: target breakpoints and container constraints.
- **Boundaries:**
  - Never invent branding, marketing copy, or unstated business requirements.
  - Never assume that an existing layout needs an unrequested overhaul.
  - Preserve human creative authority. Do not impose minimalism, asymmetry, or editorial styling where the brief calls for symmetry, density, or conventional utility.

---

### Stage 2: Plan
**Objective:** Derive spatial structure from the content and brief—not from fixed ratio presets.

- **Actions:**
  1. **Explore Directions (Greenfield / Substantial Design Tasks):** Before writing markup, briefly consider **2–3 genuinely different compositional directions** (for example, varying what carries visual dominance, boxed cards vs. unboxed typography/indexes, 12-column vs. non-12 or intrinsic tracks, or container-width shifts across sections). Select the direction that best serves the brief and explain why. *(Skip this step for minor or localized edits—use the Fast-Path Workflow below.)*
  2. **Select Primitives & Column Systems:**
     - Multi-axis spatial structure $\to$ `.kos-grid` (`kos-cols="1..12"`, `"16"`, `"custom"`, or intrinsic `auto-fit`).
     - Content-driven wrapping distribution $\to$ `.kos-flex-grid` (Flexbox).
     - Synchronized card tracks $\to$ `kos-subgrid="rows"`.
     - Container-responsive adaptation $\to$ `.kos-composition` or `.kos-cq`.
     - Container width & bleed $\to$ `.kos-container` (`narrow`, default, `wide`, `full-bleed`).
  3. **Derive Proportions & Whole-Page Pacing:**
     - Let content length, reading measure, and focal priority determine spans, offsets, and row spans—not a fixed ratio menu. Spans do **not** need to sum to 12; partial rows, symmetric peer grids, and pronounced asymmetries are all valid when justified by content.
     - For multi-section pages, plan how consecutive `.kos-composition` bands contrast in density, container width, and vertical rhythm (`--kos-section-space`) while preserving shared alignment anchors.
  4. **Plan Negative Space (*Yohaku*):**
     - Decide whether unoccupied space on incomplete rows should remain as breathing room (default) or expand edge-to-edge (opt-in `kos-grow="1"`). Do not assume all unused space is intentional Yohaku.
- **Human Checkpoint:**
  - If the planned architecture involves significant trade-offs (e.g. restructuring an existing multi-column layout or choosing between distinct creative directions), briefly state the plan and confirm alignment before generating large blocks of code.

---

### Stage 3: Compose
**Objective:** Generate clean, standards-compliant HTML markup and minimal necessary CSS.

- **Actions:**
  1. Wrap multi-column layouts in `.kos-composition` with an appropriate collapse threshold (`kos-collapse="sm"`, `"lg"`, `"none"`, or default).
  2. Apply outer `.kos-container` (selecting `narrow`, default, `wide`, or `full-bleed` as needed) and `.kos-grid` or `.kos-flex-grid`.
  3. Assign verified child attributes: `kos-col-span`, `kos-row-span`, `kos-offset`, `kos-ratio`, `kos-subgrid`, `kos-grow`. (Never `kos-span`).
  4. Use native CSS cleanly alongside `@layer kos-grid` where appropriate (e.g., `align-self`, custom `--kos-section-space`, controlled track overlap, or typography).
  5. Ensure semantic HTML structure (`<section>`, `<article>`, `<header>`, `<figure>`, `<h1>`–`<h6>`).
- **Boundaries:**
  - Zero runtime JavaScript dependencies in Core layouts.
  - Zero invented attributes (refer to [API Contracts](../references/api-contracts.md)).
  - Prefer native CSS for simple micro-placements where Kōshi provides no benefit.

---

### Stage 4: Refine & Critique
**Objective:** Evaluate both rendered compositional quality and structural resilience before final verification.

- **Actions:**
  1. **Rendered Inspection & Critique (When Browser Tools Are Available):** Render and inspect desktop and narrow-container views. Apply the [Editorial Critique](../editorial/critique.md) lens—check brief fit, focal hierarchy, spatial relationships, whole-page rhythm, and whether repeated equal cards or identical splits flatten pacing—then make targeted refinements.
  2. **Static Review Disclosure (When Visual Tools Are Unavailable):** If rendered inspection is not available in the environment, conduct a static markup/CSS review of hierarchy, pacing, and collapse behavior, and **explicitly distinguish static review from rendered visual verification**.
  3. **Inspect Alignment & Spacing:** Verify cross-card alignment (`kos-subgrid="rows"` where needed) and gutter/section pacing (`.kos-gap-0` to `.kos-gap-8`, `--kos-section-space`).
  4. **Inspect Content Resilience & Mobile Flow:** Verify variable content lengths (short vs. long headlines) and confirm container collapse stacks cleanly in logical reading order.
- **Boundaries:**
  - Do not impose unrequested aesthetic redesigns when the task only called for a localized adjustment.
  - Distinguish objective technical improvements from subjective aesthetic taste.

---

### Stage 5: Verify
**Objective:** Audit the generated composition against Kōshi's Architectural Laws.

- **Verification Checklist:**
  - [ ] **Law I (Containment):** Verified `scrollWidth <= clientWidth` across viewports down to $320\text{px}$. No hardcoded fixed widths overriding `min-width: 0`. Active shrinking does not guarantee containment if content exceeds container width.
  - [ ] **Law II (Flow):** Spans totaling $>12$ wrap naturally. Explicit Flexbox spans respect `flex-grow: 0` unless `kos-grow="1"` was intentionally requested. Spans totaling $<12$ leave unoccupied space when requested.
  - [ ] **Law III (Alignment):** Subgrid cards declare explicit row spans (`kos-row-span="3"`) to participate in parent tracks. Uses `grid-template-rows: subgrid`, never invalid `grid-row: subgrid`.
  - [ ] **Law IV (Nesting):** Nested grids do not leak styles or break outer track geometry.
  - [ ] **Law V (Accessibility):** DOM source sequence maintains a logical reading order consistent with visual flow (WCAG 2.1 SC 1.3.2).
- **Strict Verification Reporting Rule:**  
  *Agents must NEVER state or imply that "all tests pass", "visual alignment is verified", or "layout is responsive" without executing an actual verification command or reading the computed DOM tree.* Distinguish **observed verification** from **inferred correctness**.

---

### Stage 6: Handoff
**Objective:** Deliver clean production markup and communicate meaningful compositional decisions.

- **Actions:**
  1. Present the complete, clean semantic HTML/CSS markup.
  2. State consequential layout decisions concisely (e.g., *"Used a 5-column unboxed index grid to match the 5-part catalog, paired with a narrow reading container below and `48rem` container collapse"*).
  3. Note technical verification performed, whether visual inspection was rendered or static-only, and any remaining open design choices.

---

## 2. The Fast-Path Workflow (Minor / Reversible Edits)

When the task is minor (e.g., changing `kos-col-span="6"` to `"4"`, adding `kos-offset="2"`, or adjusting a gap utility):

1. **Direct Compose:** Apply the verified Kōshi attribute directly to the markup.
2. **Direct Verify:** Check for offset collisions (F-05) and horizontal containment (Law I).
3. **Direct Handoff:** Present the code diff concisely.
