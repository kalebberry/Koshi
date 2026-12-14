# Original game UI specimens (untested)

## Equipment menu — original fantasy RPG

Desktop hypothesis: 3 tracks for equipment, 5 for character presentation, 4 for selected item details. At the default container collapse, panels stack in source order; for a production handheld interface consider drill-down instead. Character imagery is optional; prioritize actual player decisions. This is structural markup, not a working inventory system.

```html
<section class="kos-composition" aria-labelledby="equipment-title">
  <h1 id="equipment-title">Equipment</h1>
  <div class="kos-grid" kos-cols="12">
    <section kos-col-span="3" aria-labelledby="slots-title">
      <h2 id="slots-title">Slots</h2>
      <button type="button">Weapon: Ashblade</button>
      <button type="button">Armor: Linen coat</button>
    </section>
    <section kos-col-span="5" aria-labelledby="character-title">
      <h2 id="character-title">Character</h2>
      <p>Level 12 · Wanderer</p>
      <div kos-ratio="3/4">Character artwork placeholder</div>
    </section>
    <section kos-col-span="4" aria-labelledby="details-title">
      <h2 id="details-title">Ashblade</h2>
      <dl><dt>Attack</dt><dd>24</dd></dl>
      <p>Currently equipped</p>
    </section>
  </div>
</section>
```

Wire selection, comparisons and equip actions in application code before calling it interactive. Use project CSS for focus, typography, media and panel treatment.

## Inventory
Use a stable item region and detail panel. An intrinsic grid of native buttons is suitable for equally weighted slots; use a list if labels are long or comparison is central. Keep selection and focus separate. Avoid forcing square cells at narrow widths if labels become unreadable.

## HUD
Use a native positioned overlay around the gameplay canvas, with Kōshi inside grouped panels where useful. Do not put the entire gameplay view in a rigid 12-column layout. Critical status and action prompts must remain legible without obscuring the central action.

## Exploratory prompts
1. Create an original fantasy RPG equipment menu with working selection and comparison.
2. Create a tactical inventory with keyboard navigation, empty and full states.
3. Create a narrative dialogue screen with choices and reduced-motion support.
4. Create a combat HUD over a simulated gameplay background.

Compare against the existing skill using identical briefs, model and available assets. Review screenshots, input behavior, player task completion, responsiveness and API correctness separately. Do not claim improved performance without evidence.
