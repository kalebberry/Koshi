import assert from 'node:assert/strict';
import test from 'node:test';
import { validateMarkup } from '../scripts/validate-markup.mjs';

test('valid Vaelis markup with custom offsets, spans, and native CSS escape hatches produces zero errors/warnings', () => {
  const html = `
    <div class="vl-container" container-type="full-bleed">
      <div class="vl-composition" vl-collapse="sm">
        <div class="vl-grid" vl-cols="12">
          <div vl-col-span="4" style="align-self: end;">Lead</div>
          <div vl-offset="custom" style="--vl-offset: 8;" vl-col-span="4">Far Right</div>
        </div>
      </div>
      <div class="native-cockpit" style="display: grid; grid-template-columns: 21rem 1fr 22rem;">
        <div>Native CSS escape hatch</div>
      </div>
    </div>
  `;
  const diags = validateMarkup(html, 'valid.html');
  assert.equal(diags.filter((d) => d.severity === 'error').length, 0);
  assert.equal(diags.filter((d) => d.severity === 'warning').length, 0);
});

test('detects unknown vl-* attributes and provides helpful suggestions', () => {
  const html = `<div class="vl-grid" vl-columns="12"><div vl-span="6">Bad</div></div>`;
  const diags = validateMarkup(html, 'unknown.html');
  const errors = diags.filter((d) => d.severity === 'error');
  assert.equal(errors.length, 2);
  assert.ok(errors.some((e) => e.rule === 'unknown-vl-attribute' && e.message.includes('vl-columns') && e.suggestion.includes('vl-cols')));
  assert.ok(errors.some((e) => e.rule === 'unknown-vl-attribute' && e.message.includes('vl-span') && e.suggestion.includes('vl-col-span')));
});

test('detects out-of-range literal attribute values and invalid container-type', () => {
  const html = `
    <div class="vl-container" container-type="bleed-all">
      <div class="vl-grid" vl-cols="12">
        <div vl-offset="9" vl-col-span="14" vl-row-span="8">Out of bounds</div>
      </div>
    </div>
  `;
  const diags = validateMarkup(html, 'ranges.html');
  const errors = diags.filter((d) => d.severity === 'error');
  assert.ok(errors.some((e) => e.message.includes('container-type="bleed-all"')));
  assert.ok(errors.some((e) => e.message.includes('vl-offset="9"')));
  assert.ok(errors.some((e) => e.message.includes('vl-col-span="14"')));
  assert.ok(errors.some((e) => e.message.includes('vl-row-span="8"')));
});

test('distinguishes absent (warning), external-stylesheet (info), invalid (error), and calc()/var() expressions (info)', () => {
  const html = `
    <div class="vl-grid" vl-cols="custom">
      <div vl-offset="custom" style="--vl-offset: -2;" vl-col-span="4">Invalid negative</div>
      <div class="external-offset" vl-offset="custom" vl-col-span="4">External CSS class</div>
      <div vl-offset="custom" vl-col-span="custom" style="--vl-offset: calc(2 + 4); --vl-col-span: var(--card-span);">Expr</div>
    </div>
  `;
  const diags = validateMarkup(html, 'custom-props.html');
  // Missing inline --vl-cols on plain .vl-grid -> warning
  assert.ok(diags.some((d) => d.severity === 'warning' && d.rule === 'missing-custom-property' && d.message.includes('--vl-cols')));
  // Negative literal --vl-offset -> error
  assert.ok(diags.some((d) => d.severity === 'error' && d.rule === 'invalid-custom-property-value' && d.message.includes('--vl-offset')));
  // Element with external class -> info (not warning/error)
  assert.ok(diags.some((d) => d.severity === 'info' && d.rule === 'missing-custom-property' && d.message.includes('external stylesheet')));
  // calc() expression -> info (not error)
  assert.ok(diags.some((d) => d.severity === 'info' && d.rule === 'dynamic-custom-property-expression' && d.message.includes('calc(2 + 4)')));
});

test('does not infer a 12-column grid from an unknown dynamic column count', () => {
  const astro = `
    <div class="vl-grid" vl-cols={dynamicCols}>
      <div vl-offset="custom" style="--vl-offset: 10;" vl-col-span="6">Dynamic grid child</div>
    </div>
  `;
  const diags = validateMarkup(astro, 'dynamic.astro');
  assert.equal(diags.filter((d) => d.severity === 'error').length, 0);
  assert.equal(diags.filter((d) => d.rule === 'potential-implicit-tracks').length, 0);
  assert.ok(diags.some((d) => d.severity === 'info' && d.rule === 'dynamic-attribute-value'));
});

test('handles JSX/TSX style objects, dynamic className, Astro frontmatter, Vue, and Svelte directives without false positives', () => {
  const jsx = `
    export function Card({ cols, span }) {
      return (
        <div className={\`vl-grid \${cols}\`} vl-cols={cols}>
          <div vl-offset="custom" style={{ '--vl-offset': 8 }} vl-col-span={span}>JSX item</div>
        </div>
      );
    }
  `;
  const astro = `---
const items: Array<string> = ['a', 'b'];
const cols = 16;
---
<div class="vl-grid" vl-cols={cols}>
  <div vl-col-span="8">Astro item</div>
</div>`;
  const vueSvelte = `
    <div class="vl-grid" :vl-cols="cols" :class="gridClass">
      <div v-bind:vl-col-span="span" style:--vl-offset="offset" vl-offset="custom">Item</div>
    </div>
  `;

  for (const [src, name] of [[jsx, 'Card.tsx'], [astro, 'Page.astro'], [vueSvelte, 'Comp.svelte']]) {
    const diags = validateMarkup(src, name);
    assert.equal(diags.filter((d) => d.severity === 'error').length, 0, `${name} had unexpected errors: ${JSON.stringify(diags)}`);
    assert.equal(diags.filter((d) => d.severity === 'warning').length, 0, `${name} had unexpected warnings: ${JSON.stringify(diags)}`);
  }
});

test('ignores invalid-looking CSS inside comments and quoted strings while flagging real grid-row: subgrid', () => {
  const html = `
    <style>
      /* grid-row: subgrid; should be ignored in comments */
      .note::after { content: "grid-row: subgrid"; }
      .real-bug { grid-row: subgrid; }
    </style>
  `;
  const diags = validateMarkup(html, 'styles.html');
  const subgridErrors = diags.filter((d) => d.rule === 'invalid-subgrid-css');
  assert.equal(subgridErrors.length, 1);
  assert.equal(subgridErrors[0].line, 5);
});

test('handles HTML optional closing tags (<li>, <p>) without corrupting parent grid/flex stack', () => {
  const html = `
    <ul class="vl-flex-grid">
      <li vl-col-span="6">First item
      <li vl-offset="2">Second item directly inside .vl-flex-grid
    </ul>
  `;
  const diags = validateMarkup(html, 'optional-close.html');
  assert.ok(diags.some((d) => d.severity === 'error' && d.rule === 'incompatible-flex-child-attribute'));
});

test('respects inline native CSS placement overrides, intentional implicit tracks, and intentional overlap', () => {
  const html = `
    <div class="vl-grid" vl-cols="12">
      <div vl-offset="6" vl-col-span="7" style="grid-column: 1 / -1;">Native override</div>
      <div vl-offset="1" vl-col-span="6">Overlap A</div>
      <div vl-offset="3" vl-col-span="6">Overlap B</div>
    </div>
    <div class="vl-grid" vl-cols="12" data-vl-allow-implicit>
      <div vl-offset="6" vl-col-span="7">Intentional implicit</div>
    </div>
  `;
  const diags = validateMarkup(html, 'overrides.html');
  assert.equal(diags.filter((d) => d.severity === 'error').length, 0);
  assert.equal(diags.filter((d) => d.rule === 'potential-implicit-tracks').length, 0);
  assert.ok(diags.some((d) => d.severity === 'info' && d.rule === 'explicit-placement-overlap-or-wrap'));
});

test('detects incompatible attribute and layout combinations and explicit custom column/offset overflow', () => {
  const html = `
    <div class="vl-grid" vl-cols="custom" style="--vl-cols: 10;">
      <div vl-offset="custom" style="--vl-offset: 8;" vl-col-span="4">8 + 4 > 10</div>
      <div vl-col-span="4" vl-grow="1">Grid grow</div>
    </div>
    <div class="vl-flex-grid">
      <div vl-col-span="custom">Flex custom</div>
    </div>
  `;
  const diags = validateMarkup(html, 'explicit-custom.html');
  assert.ok(diags.some((d) => d.severity === 'warning' && d.rule === 'potential-implicit-tracks' && d.message.includes('10-track')));
  assert.ok(diags.some((d) => d.severity === 'warning' && d.rule === 'incompatible-grid-child-attribute'));
  assert.ok(diags.some((d) => d.severity === 'warning' && d.rule === 'flex-custom-span-fallthrough'));
});
