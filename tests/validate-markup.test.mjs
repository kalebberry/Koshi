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

test('warns on missing inline custom properties for custom attributes and errors on invalid literal custom property values', () => {
  const html = `
    <div class="vl-grid" vl-cols="custom">
      <div vl-offset="custom" style="--vl-offset: -2;" vl-col-span="4">Bad offset</div>
    </div>
  `;
  const diags = validateMarkup(html, 'custom-props.html');
  assert.ok(diags.some((d) => d.severity === 'warning' && d.rule === 'missing-custom-property' && d.message.includes('--vl-cols')));
  assert.ok(diags.some((d) => d.severity === 'error' && d.rule === 'invalid-custom-property-value' && d.message.includes('--vl-offset')));
});

test('detects incompatible attribute and layout combinations plus invalid grid-row: subgrid CSS', () => {
  const html = `
    <style>.bad { grid-row: subgrid; }</style>
    <div class="vl-flex-grid">
      <div vl-offset="2" vl-col-span="custom">Flex child</div>
    </div>
    <div class="vl-grid" vl-cols="12">
      <div vl-col-span="6" vl-grow="1">Grid child</div>
    </div>
  `;
  const diags = validateMarkup(html, 'incompatible.html');
  assert.ok(diags.some((d) => d.severity === 'error' && d.rule === 'invalid-subgrid-css'));
  assert.ok(diags.some((d) => d.severity === 'error' && d.rule === 'incompatible-flex-child-attribute'));
  assert.ok(diags.some((d) => d.severity === 'warning' && d.rule === 'flex-custom-span-fallthrough'));
  assert.ok(diags.some((d) => d.severity === 'warning' && d.rule === 'incompatible-grid-child-attribute'));
});

test('flags potential unintended implicit tracks while allowing data-vl-allow-implicit opt-out', () => {
  const html = `
    <div class="vl-grid" vl-cols="12">
      <div vl-offset="6" vl-col-span="7">Exceeds 12</div>
    </div>
    <div class="vl-grid" vl-cols="12" data-vl-allow-implicit>
      <div vl-offset="6" vl-col-span="7">Intentional implicit</div>
    </div>
  `;
  const diags = validateMarkup(html, 'implicit.html');
  const implicitWarnings = diags.filter((d) => d.rule === 'potential-implicit-tracks');
  assert.equal(implicitWarnings.length, 1);
  assert.equal(implicitWarnings[0].severity, 'warning');
});

test('handles dynamic framework templates without false positive errors', () => {
  const template = `
    <div class="vl-grid" :vl-cols="cols" vl-cols={dynamicCols}>
      <div vl-col-span="{{ itemSpan }}" vl-offset="\${offset}" v-bind:vl-row-span="rows">Dynamic</div>
    </div>
  `;
  const diags = validateMarkup(template, 'component.vue');
  assert.equal(diags.filter((d) => d.severity === 'error').length, 0);
  assert.ok(diags.filter((d) => d.severity === 'info' && d.rule === 'dynamic-attribute-value').length >= 4);
});
