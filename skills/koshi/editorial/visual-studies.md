# Original visual studies and implementation

These diagrams are original abstractions, not screenshots or reproductions. The text descriptions are the offline fallback. Neither diagram nor markup has been browser-tested in this revision.

## Hierarchy
![Equal peers compared with a dominant item and two supporting items](./studies/hierarchy.svg)

Choose equal weight for peers; choose an anchor when one story leads. An 8:4 split is one option, not a requirement.

```html
<section class="kos-composition">
  <div class="kos-grid">
    <article kos-col-span="8"><h2>Lead story</h2><p>Primary narrative.</p></article>
    <aside kos-col-span="4"><h3>Related stories</h3><p>Supporting context.</p></aside>
  </div>
</section>
```

## Rhythm
![Repeated equal sections compared with varied section weights](./studies/rhythm.svg)

Retain shared alignment while varying section density. Use a centered reading passage between wider features if appropriate.

```html
<section class="kos-composition">
  <div class="kos-grid">
    <article kos-col-span="8" kos-offset="2"><h2>Reading passage</h2><p>Supporting narrative.</p></article>
  </div>
</section>
```

## Intervals
![Uniform gaps compared with grouped elements separated by larger intervals](./studies/interval.svg)

Use close spacing within related groups and larger spacing between narrative units. Use native CSS for section spacing; do not invent Kōshi attributes.

## Image and text
![Image-led composition compared with text-led composition](./studies/image-text.svg)

Select the anchor according to the brief. For a text-led page, give the heading enough space and make supporting media secondary. For an image-led page, preserve useful alternative text and meaningful cropping. Use native CSS for type and image treatment.

All examples assume Core v0.2.0 and an existing project stylesheet. See [API contracts](../references/api-contracts.md) and [Compose and Refine](../workflows/compose-and-refine.md). Verify actual content, reading order and narrow-container behavior before claiming correctness.
