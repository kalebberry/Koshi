# Illustrative Game UI Structural Patterns

These sketches illustrate how Vaelis containers and native CSS Grid/Flexbox can combine cleanly for interactive game interfaces. They are **illustrative structural examples, not prescribed ratios or working applications**—wire selection, comparison math, keyboard navigation, and state in application code.

## Hybrid Multi-Pane Equipment & Inventory Shell

When a central browsable inventory needs more width than its flanking loadout and inspector rails, native CSS Grid mixed tracks inside a Vaelis `.vl-container` often outperform uniform 12-column fractions—while an internal `.vl-grid[vl-cols="2"]` handles equal equipment slots cleanly:

```html
<div class="vl-container" container-type="wide">
  <main class="cockpit-shell" aria-label="Character and Relic Management">
    <section class="pane pane--loadout" aria-labelledby="loadout-heading">
      <h2 id="loadout-heading">Attuned Loadout</h2>
      <div class="vl-grid vl-gap-2" vl-cols="2">
        <button type="button">Weapon: Meridian Staff</button>
        <button type="button">Circlet: Waxing Moonstone</button>
      </div>
    </section>

    <section class="pane pane--vault" aria-labelledby="vault-heading">
      <h2 id="vault-heading">Inventory</h2>
      <!-- Scrollable filtered item list/grid managed by application code -->
    </section>

    <aside class="pane pane--inspector" aria-labelledby="inspector-heading">
      <h2 id="inspector-heading">Inspector</h2>
      <!-- Selected item details, signed stat deltas, and Equip/Unequip action -->
    </aside>
  </main>
</div>
```

```css
/* Unlayered native CSS composes cleanly atop @layer vl-grid */
.cockpit-shell {
  display: grid;
  grid-template-columns: minmax(17rem, 21rem) minmax(0, 1fr) minmax(18rem, 23rem);
  gap: var(--vl-gutter);
  align-items: start;
}
.pane--inspector { position: sticky; top: 1rem; }

/* Intermediate tablet arrangement before stacking on phones */
@media (max-width: 60rem) and (min-width: 34rem) {
  .cockpit-shell { grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); }
  .pane--loadout { grid-column: 1 / -1; }
}
@media (max-width: 33.99rem) {
  .cockpit-shell { grid-template-columns: minmax(0, 1fr); }
  .pane--inspector { position: static; }
}
```

## Inventory Cells & HUD Overlays
- **Inventory:** Use an intrinsic `.vl-grid` (or native list) when items are equally weighted; switch to list rows when item names or stat previews are long. Avoid forcing tiny square cells on narrow screens if labels truncate unreadably.
- **Combat / Play HUD:** Use native positioned overlays (`position: fixed` / `inset`) around the gameplay canvas rather than forcing the entire viewport into a rigid 12-column grid. Use Vaelis only inside grouped HUD panels where track alignment helps.
- **Narrow-Screen Persistence:** On mobile viewports, consider a persistent bottom action bar for the active selection's primary action (e.g., Inspect / Equip / Unequip) so users do not have to scroll past an entire inventory after each tap.
