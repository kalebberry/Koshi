# Vaelis Phase E: Round 03 Controlled Comparative Research (Pre-Unblinding Preliminary Report)

**Date:** 2026-12-17  
**Branch:** `research/round-03-comparative`  
**Base Commit (`main` after Phase D4 merge):** `face51f1acbeabb304a908189d63a1a0ea4bd1e0`  
**Model & Execution Configuration (Verified in All 18 Transcripts):** `gemini-4-neon-medium` (identical model, equivalent tool access, randomized parallel batches, strictly isolated subagent sessions).  
**Status:** **SEALED — PRE-UNBLINDING.** Condition-to-anonymous-ID mappings, condition-specific engineering metrics, and post-build interviews are stored strictly under `vaelis-examples/round-03/sealed/` and withheld from this report until independent human blind review is completed and unblinding is explicitly authorized.

---

## 1. Experimental Methodology & Preflight Record

Round 03 evaluates whether the C1/C2 Core refinements, D2 intent-first Skill architecture, and D3b contextual spatial intelligence produce observable improvements across two analytically separate tracks:

1. **Controlled Comparison (15 Implementations):** 5 conditions (`A`, `B`, `C`, `C-compat`, `D`) × 3 preserved Round 02 briefs (*Paper Riot*, *Elara Voss*, *The Astral Reliquary*) using exact byte-identical Round 02 content manifests, `reliquary-data.js`, and 13 raster assets copied into `vaelis-examples/round-03/shared/`.
2. **Separate Exploratory Creative Challenge (3 Implementations):** 3 conditions (`A`, `B`, `D`) on a new original celestial fantasy progression brief — **Astrolabe of the Sunken Choir** (`vaelis-examples/round-03/shared/astrolabe/`), with zero layout, shape, panel-count, or ratio prescriptions and equal permission for SVG, Canvas, CSS, and native positioning.

### Recorded Preliminary Qualitative Context (Phase D4)
Prior to Round 03, the project owner shared a preliminary qualitative observation from Phase D4 visual inspection: *editorial compositions appeared compelling, while game interfaces appeared familiar and compositionally repetitive.* Per Section 1, this was recorded strictly as qualitative context—not a completed blind evaluation or numerical score—and the canonical Skill was **not** modified prior to Round 03.

---

## 2. Snapshot & Compatibility-Control Verification

All condition artifacts are recorded in `vaelis-examples/round-03/shared/experiment-manifest.json`:

| Condition | Stack | Immutable Snapshot / Source |
| :---: | :--- | :--- |
| **A** | Native CSS Only | Plain HTML, native CSS, vanilla JS; no Vaelis stylesheet, docs, or Skill. |
| **B** | Refined Core Only | `vaelis.css` (`v0.2.0` post-C2) + technical `api-contracts.md` only (zero creative Skill/specimens). |
| **C** | Refined Core + Original Skill | `vaelis.css` + immutable pre-D2 Skill snapshot `85f6f8feddf89206ffa111b70a58563f7c426b89`. *(Known limitation: reflects outdated pre-C1/C2 technical contracts.)* |
| **C-compat** | Refined Core + Compatibility-Only Original Skill | `vaelis.css` + isolated copy of `85f6f8f` patched with **only** the 8 documented C1/C2 technical contract discrepancies (`7` targeted edits logged in `vaelis-examples/round-03/shared/c-compat-patch-manifest.md`). Preserves original routing, editorial framing, `3:5:4` hypothesis, and specimens unchanged. |
| **D** | Refined Core + Final Refined Skill (D3b) | `vaelis.css` + immutable D3b Skill snapshot `7a8def22a332b97fe2ba82f319be3156de764040`. |

- **Core Stylesheet Byte Identity Verified:** `vaelis-examples/round-03/shared/vaelis.css` is byte-identical across Conditions B, C, C-compat, and D (`17,832 B` LF, SHA-256 `f6c901d2d2e6d535e927eb1c7fd495ef7463955d9aefabaf16bec6698d635e3e`).
- **Baseline Integrity Confirmed:** `vaelis-examples/round-01/`, `round-02/`, original 7 examples, canonical `skills/vaelis/`, `src/styles/vaelis.css`, and `package.json` versions (`0.2.0` Core / `0.1.0` Skill) remain completely unmodified.

---

## 3. Session Isolation Audit (`[Directly Observed]`)

All 18 subagent transcripts (`transcript.jsonl`) were audited programmatically before including outputs in the dataset:
- **Isolation Leaks:** **`0 / 18` sessions** read any file outside their assigned Skill/API snapshot, shared brief assets, or assigned output directory (`isolationLeaks: 0` across all 18 runs).
- **Model Consistency:** **`18 / 18` sessions** executed on `gemini-4-neon-medium`.
- **Execution Randomization:** All 18 sessions ran across three randomized parallel batches mixing briefs and conditions.

---

## 4. Independent Technical Verification Results (Condition-Blind)

All 18 implementations were verified independently via a local HTTP server (`127.0.0.1:4183`) across **three browser engines**:
- **Chromium:** `159.0.8154.6` (`1440×900`, `1024×800`, `768×900`, `390×844`, `320×700`, plus `1920×1080` ultrawide on interactive interfaces *The Astral Reliquary* and *Astrolabe of the Sunken Choir*)
- **Firefox:** `159.0` (`1440×900`, `390×844`)
- **WebKit:** `27.2` (`1440×900`, `390×844`)

### Aggregate Results Across All 18 Implementations
- **Horizontal Overflow (`scrollWidth - clientWidth <= 1`):** **`18 / 18` passed with `0px` overflow** across every tested viewport in Chromium (`98 / 98` viewport checks), Firefox (`36 / 36`), and WebKit (`36 / 36`) — **`170 / 170` total cross-engine viewport checks passed with `0px` overflow!**
- **Console & Runtime Errors:** **`0` console errors, `0` uncaught `pageerror`s, and `0` failed local asset requests** across all 18 builds.
- **Standalone Vaelis Markup Validator (`vaelis-validate.mjs`):** **`14 / 14` applicable Vaelis builds** (Conditions B, C, C-compat, D across controlled + exploratory) passed with **`0` errors and `0` warnings**. (The 4 Native CSS Condition A builds were intentionally excluded from Vaelis contract validation.)
- **Asset Painting & Image Audit:** All captures awaited `document.fonts.ready` and `Promise.all(imgs.map(i => i.decode()))`. All supplied raster assets painted cleanly (`4/4` on all 5 *Paper Riot* builds, `4/4` on all 5 *Elara Voss* builds, `15/15` on all 5 *The Astral Reliquary* builds).
  - *Minor benign note:* Specimens `R3C-09` and `R3C-13` (*Elara Voss*) report `4/5` loaded `<img>` tags on initial load strictly because each includes a 5th `<img src="">` placeholder inside its initially closed `<dialog>` plate viewer (populated dynamically when a plate is opened); all 4 visible portfolio paintings loaded `4/4` cleanly.

Full per-anonymous-ID verification metrics (with all condition-revealing fields stripped) are stored in `vaelis-examples/round-03/shared/anonymous-verification-results.json`.

---

## 5. Artifact Inventory & Reviewer Instructions

### Reviewer-Facing Materials (Genuinely Condition-Blind)
- **Controlled Comparison Blind Gallery (15 specimens, `R3C-01`–`R3C-15`):** `vaelis-examples/round-03/review/controlled/index.html`
- **Exploratory Challenge Blind Gallery (3 specimens, `R3E-01`–`R3E-03`):** `vaelis-examples/round-03/review/exploratory/index.html`
- **Individual Full-Resolution Captures (72 PNGs):** `vaelis-examples/round-03/review/{controlled,exploratory}/screenshots/` — each specimen provides 4 separate clickable captures (`desktop-viewport`, `desktop-full`, `tablet`, `mobile`) so reviewers can inspect at native resolution without scrolling one combined strip.

### Reviewer Instructions
1. Open `vaelis-examples/round-03/review/controlled/index.html` and `vaelis-examples/round-03/review/exploratory/index.html` locally in a browser.
2. Score each specimen (`R3C-01`–`R3C-15` and `R3E-01`–`R3E-03`) on the Round 02 8-dimension rubric (`1`–`5` per dimension: *Distinctive visual identity, Compositional quality, Typography & hierarchy, Intentional use of space, Artwork & content presentation, Genre & audience suitability, Responsive adaptation, Functional usability*). Mark any unverifiable dimension explicitly rather than guessing.
3. **Do not open `vaelis-examples/round-03/sealed/`** until all blind scores are recorded.
4. Once human scoring is complete, authorize unblinding to reveal `sealed/blind-key.json`, `sealed/engineering-metrics.json`, and `sealed/interviews/`.

### Sealed Post-Review Artifacts (Withheld Until Unblinding)
- `vaelis-examples/round-03/sealed/blind-key.json`
- `vaelis-examples/round-03/sealed/engineering-metrics.json` (raw, gzip, and Brotli CSS/HTML/JS sizes, layout declarations, media/container queries, Vaelis primitive usage, token & duration telemetry)
- `vaelis-examples/round-03/sealed/interviews/` (all 18 independent 8-question post-build agent interviews)

---

## 6. Known Limitations & Environment Notes

1. **Authoring-Time Sandbox Boundary on `vaelis-examples/`:** During implementation, all 18 isolated subagents reported that the shell sandbox prevented child processes (Playwright / `validate-markup.mjs`) from reading paths outside the `vaelis` workspace (`vaelis-examples/`). Because this affected **all 5 conditions identically**, experimental parity was preserved, and full 3-engine Playwright + validator verification was subsequently executed independently across all 18 completed outputs.
2. **Sample Size (`n = 1` per Cell):** One implementation per condition and brief cannot establish statistical significance or general causal superiority; findings after unblinding must be interpreted alongside engineering metrics and qualitative interviews.
3. **Single Model Family:** All 18 sessions ran on `gemini-4-neon-medium`.
4. **Static Captures vs. Interactive Feel:** Screenshots verify visual composition and responsive geometry, not live interaction latency, screen-reader ergonomics, or subjective enjoyment—human interactive review of the live local implementations is encouraged alongside screenshot scoring.
5. **No Premature Conclusions:** No creative superiority claims or canonical Skill modifications are made in this pre-unblinding report.
