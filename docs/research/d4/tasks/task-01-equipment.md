# Task 1: Fantasy Equipment Interface (Bounded)

Design and implement a functional, responsive character-management interface for **The Astral Reliquary** (bounded prototype) as a single self-contained HTML file (`index.html`, with embedded CSS and JS) in your assigned output directory.

## Requirements
- Load Vaelis Core via `<link rel="stylesheet" href="../../../../../../src/styles/vaelis.css" />` and the shared dataset via `<script src="../../../tasks/shared/t1-data.js"></script>`.
- Include:
  1. Character identity (`Archivist Lyra Vance`, Level 14, `Astral Order`), compact portrait placeholder (using a CSS gradient — no SVG illustrations), and live totals (`Arcana`, `Ward`, `Resonance`, `Weight / 28.0 wt`).
  2. Four equipment slots (`Weapon`, `Circlet`, `Mantle`, `Seal`).
  3. Browsable inventory containing all 12 items from `window.D4_RELIQUARY_DATA.items`, with category filtering (`All`, `Weapon`, `Circlet`, `Mantle`, `Seal`).
  4. Active item inspection with rarity, description, live signed stat comparison deltas against the currently equipped item in the matching slot, and working **Equip / Unequip** actions that deterministically recalculate character totals.
- Art direction: midnight blue, aged ivory, antique brass, muted cerulean, subtle fantasy craftsmanship.
- Must work cleanly across desktop (`1440px`, `1024px`), tablet (`768px`), and mobile (`390px`, `320px`) with keyboard accessibility and zero horizontal overflow.
- Use Vaelis and/or native CSS wherever each is most suitable. Do not modify shared files.
