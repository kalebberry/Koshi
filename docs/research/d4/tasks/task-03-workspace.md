# Task 3: Dense Application Workspace (Non-Game)

Design and implement an interactive web application workspace for **Harmonic — Audio Stem & Patch Workbench** as a single self-contained HTML file (`index.html`, with embedded CSS and JS) in your assigned output directory.

## Requirements
- Load Vaelis Core via `<link rel="stylesheet" href="../../../../../../src/styles/vaelis.css" />`.
- Include:
  1. Compact session transport/status header (`Project: Northbound EP — 118 BPM`, active patch count, master output level).
  2. Six audio stems (`Drums`, `Sub Bass`, `Rhodes`, `Lead Synth`, `Vocal Dry`, `Room Ambience`), each with working **Mute**, **Solo**, and **Select** controls plus level readout.
  3. Searchable/filterable effect preset library containing 10 presets across categories (`EQ`, `Dynamics`, `Space`) that can be applied to the currently selected stem.
  4. Active channel inspector displaying the selected stem's current gain, applied presets (with remove action), and simple 3-band EQ controls (`Low`, `Mid`, `High`).
- Art direction: clean, calm modern studio software (neutral dark charcoal, crisp slate dividers, subtle teal/amber status indicators — NOT a game interface).
- Must work cleanly across `1440px`, `1024px`, `768px`, `390px`, and `320px` with keyboard accessibility and zero horizontal overflow.
- Use Vaelis and/or native CSS wherever each is most suitable.
