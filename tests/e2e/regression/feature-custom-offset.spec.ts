import { test, expect } from '@playwright/test';

/**
 * Phase C2 Regression Suite — Custom Offset Capability (vl-offset="custom" + --vl-offset)
 *
 * Verifies:
 * 1. Nonnegative integer offsets (0, 8) and CSS math expressions map to absolute track-start lines (offset + 1).
 * 2. Explicit vl-offset="custom" activation prevents style* substring collisions, var(--vl-offset) false activation,
 *    coexistence interference with numeric vl-offset="1..6", and unintended activation outside Vaelis grids.
 * 3. Compatibility with custom column counts (vl-cols="custom") and custom spans.
 * 4. Nested grids do not inherit outer --vl-offset values.
 * 5. Responsive collapse resets vl-offset="custom" cleanly.
 * 6. Missing, negative, fractional, and invalid --vl-offset values behave deterministically across engines.
 * 7. Unintended implicit tracks, intentional overlap, and unlayered native CSS overrides work as expected.
 */

test.describe('Phase C2 — Custom Offset Capability (vl-offset="custom")', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/harness.html');
  });

  test('nonnegative integer custom offsets (0 and 8) and calc() expressions place items on exact absolute column lines', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.evaluate(() => {
      const stage = document.getElementById('stage')!;
      stage.style.width = '1200px';
      stage.innerHTML = `
        <div class="vl-grid" vl-cols="12" style="gap: 24px;">
          <div vl-offset="custom" style="--vl-offset: 0;" vl-col-span="4" id="off-0">Offset 0</div>
          <div vl-offset="custom" style="--vl-offset: 8;" vl-col-span="4" id="off-8">Offset 8 (cols 9-12)</div>
        </div>
        <div class="vl-grid vl-gap-0" vl-cols="12">
          <div vl-offset="custom" style="--vl-offset: calc(2 + 4);" vl-col-span="4" id="off-expr">Offset calc(2+4)</div>
        </div>
      `;
    });

    const off0 = await page.locator('#off-0').boundingBox();
    const off8 = await page.locator('#off-8').boundingBox();
    const offExpr = await page.locator('#off-expr').boundingBox();
    const start0 = await page.locator('#off-0').evaluate((el) => getComputedStyle(el).gridColumnStart);
    const start8 = await page.locator('#off-8').evaluate((el) => getComputedStyle(el).gridColumnStart);
    const startExpr = await page.locator('#off-expr').evaluate((el) => getComputedStyle(el).gridColumnStart);

    expect(start0).toBe('1');
    expect(off0!.x).toBeCloseTo(0, 0);
    expect(off0!.width).toBeCloseTo(384, 0);

    expect(start8).toBe('9');
    expect(off8!.x).toBeCloseTo(816, 0);
    expect(off8!.width).toBeCloseTo(384, 0);
    expect(off8!.y).toBeCloseTo(off0!.y, 0);

    // calc(2 + 4) = 6 -> line 7 (x = 600px in 1200px 0-gap grid)
    expect(startExpr).toBe('7');
    expect(offExpr!.x).toBeCloseTo(600, 0);
  });

  test('explicit vl-offset="custom" prevents substring collisions, var() false activation, and numeric vl-offset hijacking', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.evaluate(() => {
      const stage = document.getElementById('stage')!;
      stage.style.width = '1200px';
      stage.innerHTML = `
        <div class="vl-grid vl-gap-0" vl-cols="12">
          <div style="--vl-offset-label: 4px;" vl-col-span="4" id="substring-prop">Substring prop</div>
          <div style="padding-left: calc(var(--vl-offset, 0) * 1rem);" vl-col-span="4" id="var-ref">Var ref</div>
          <div vl-offset="2" style="--vl-offset: 8;" vl-col-span="4" id="numeric-coexist">Numeric vl-offset=2</div>
        </div>
        <div style="--vl-offset: 8;" id="outside-grid">Outside Grid</div>
      `;
    });

    const subStart = await page.locator('#substring-prop').evaluate((el) => getComputedStyle(el).gridColumnStart);
    const varStart = await page.locator('#var-ref').evaluate((el) => getComputedStyle(el).gridColumnStart);
    const numStart = await page.locator('#numeric-coexist').evaluate((el) => getComputedStyle(el).gridColumnStart);
    const outStart = await page.locator('#outside-grid').evaluate((el) => getComputedStyle(el).gridColumnStart);

    // None of the non-custom elements should have grid-column-start set by Vaelis custom offset
    expect(subStart).toBe('auto');
    expect(varStart).toBe('auto');
    // Numeric vl-offset="2" must stay line 3 (not hijacked to line 9)
    expect(numStart).toBe('3');
    expect(outStart).toBe('auto');
  });

  test('custom offset composes with custom column counts and custom spans without collision', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.evaluate(() => {
      const stage = document.getElementById('stage')!;
      stage.style.width = '1000px';
      stage.innerHTML = `
        <div class="vl-grid vl-gap-0" vl-cols="custom" style="--vl-cols: 10;">
          <div vl-offset="custom" vl-col-span="custom" style="--vl-offset: 7; --vl-col-span: 3;" id="custom-combo">Cols 8-10</div>
        </div>
      `;
    });

    const box = await page.locator('#custom-combo').boundingBox();
    const start = await page.locator('#custom-combo').evaluate((el) => getComputedStyle(el).gridColumnStart);
    const end = await page.locator('#custom-combo').evaluate((el) => getComputedStyle(el).gridColumnEnd);

    expect(start).toBe('8');
    expect(end).toBe('span 3');
    expect(box!.x).toBeCloseTo(700, 0);
    expect(box!.width).toBeCloseTo(300, 0);
  });

  test('nested grid items do not inherit outer --vl-offset values', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.evaluate(() => {
      const stage = document.getElementById('stage')!;
      stage.style.width = '1200px';
      stage.innerHTML = `
        <div class="vl-grid vl-gap-0" vl-cols="12">
          <div vl-offset="custom" style="--vl-offset: 6;" vl-col-span="6" id="outer">
            <div class="vl-grid vl-gap-0" vl-cols="6">
              <div vl-offset="custom" vl-col-span="2" id="inner-no-var">Inner fallback</div>
              <div vl-offset="custom" style="--vl-offset: 3;" vl-col-span="2" id="inner-with-var">Inner offset 3</div>
            </div>
          </div>
        </div>
      `;
    });

    const outerBox = await page.locator('#outer').boundingBox();
    const innerNoVar = await page.locator('#inner-no-var').boundingBox();
    const innerWithVar = await page.locator('#inner-with-var').boundingBox();

    expect(outerBox!.x).toBeCloseTo(600, 0);
    expect(innerNoVar!.x).toBeCloseTo(600, 0);
    expect(innerWithVar!.x).toBeCloseTo(900, 0);
  });

  test('missing, negative, fractional, and invalid --vl-offset values behave deterministically across browsers', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.evaluate(() => {
      const stage = document.getElementById('stage')!;
      stage.style.width = '1200px';
      stage.innerHTML = `
        <div class="vl-grid vl-gap-0" vl-cols="12">
          <div vl-offset="custom" vl-col-span="4" id="missing-var">Missing var</div>
          <div vl-offset="custom" style="--vl-offset: -4;" vl-col-span="4" id="negative-var">Negative var</div>
          <div vl-offset="custom" style="--vl-offset: 2.5;" vl-col-span="4" id="fractional-var">Fractional 2.5</div>
          <div vl-offset="custom" style="--vl-offset: invalid;" vl-col-span="4" id="invalid-var">Invalid var</div>
        </div>
      `;
    });

    const missingStart = await page.locator('#missing-var').evaluate((el) => getComputedStyle(el).gridColumnStart);
    const negStart = await page.locator('#negative-var').evaluate((el) => getComputedStyle(el).gridColumnStart);
    const fracStart = await page.locator('#fractional-var').evaluate((el) => getComputedStyle(el).gridColumnStart);
    const invStart = await page.locator('#invalid-var').evaluate((el) => getComputedStyle(el).gridColumnStart);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

    // Missing and negative clamp safely to line 1
    expect(missingStart).toBe('1');
    expect(negStart).toBe('1');
    // CSS Values 4 rounds calc() to <integer> (half-away-from-zero: 2.5 + 1 = 3.5 -> 4)
    expect(fracStart).toBe('4');
    // Non-numeric token is invalid at computed-value time -> falls back to auto
    expect(invStart).toBe('auto');
    expect(overflow).toBe(0);
  });

  test('offset + span exceeding N tracks creates implicit tracks per standard CSS Grid behavior', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.evaluate(() => {
      const stage = document.getElementById('stage')!;
      stage.style.width = '1200px';
      stage.innerHTML = `
        <div class="vl-grid vl-gap-0" vl-cols="12" id="implicit-grid">
          <div vl-offset="custom" style="--vl-offset: 10;" vl-col-span="4" id="exceeds-12">Line 11 span 4</div>
        </div>
      `;
    });

    const start = await page.locator('#exceeds-12').evaluate((el) => getComputedStyle(el).gridColumnStart);
    const end = await page.locator('#exceeds-12').evaluate((el) => getComputedStyle(el).gridColumnEnd);
    const tracks = await page.locator('#implicit-grid').evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length);

    expect(start).toBe('11');
    expect(end).toBe('span 4');
    // Grid created 2 implicit column tracks (total 14 computed tracks)
    expect(tracks).toBe(14);
  });

  test('responsive collapse resets vl-offset="custom" cleanly', async ({ page }) => {
    await page.setViewportSize({ width: 600, height: 800 });
    await page.evaluate(() => {
      const stage = document.getElementById('stage')!;
      stage.innerHTML = `
        <div class="vl-composition" style="width: 500px;">
          <div class="vl-grid" vl-cols="12">
            <div vl-offset="custom" style="--vl-offset: 8;" vl-col-span="4" id="collapse-attr">Attr Custom</div>
          </div>
        </div>
      `;
    });

    const attrBox = await page.locator('#collapse-attr').boundingBox();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

    expect(attrBox!.x).toBeCloseTo(0, 0);
    expect(attrBox!.width).toBeCloseTo(500, 0);
    expect(overflow).toBe(0);
  });

  test('unlayered native CSS overrides and intentional overlap continue to work cleanly alongside vl-offset="custom"', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.evaluate(() => {
      const style = document.createElement('style');
      style.textContent = `
        #native-override { grid-column: 3 / span 6; }
        .overlap-row { grid-row: 1; }
      `;
      document.head.appendChild(style);

      const stage = document.getElementById('stage')!;
      stage.style.width = '1200px';
      stage.innerHTML = `
        <div class="vl-grid vl-gap-0" vl-cols="12">
          <div vl-offset="custom" style="--vl-offset: 8;" vl-col-span="4" id="native-override">Native Override</div>
        </div>
        <div class="vl-grid vl-gap-0" vl-cols="12">
          <div vl-offset="1" vl-col-span="6" class="overlap-row" id="overlap-a">A (cols 2-7)</div>
          <div vl-offset="custom" style="--vl-offset: 4;" vl-col-span="6" class="overlap-row" id="overlap-b">B (cols 5-10)</div>
        </div>
      `;
    });

    const overrideBox = await page.locator('#native-override').boundingBox();
    const aBox = await page.locator('#overlap-a').boundingBox();
    const bBox = await page.locator('#overlap-b').boundingBox();

    expect(overrideBox!.x).toBeCloseTo(200, 0);
    expect(overrideBox!.width).toBeCloseTo(600, 0);
    expect(aBox!.y).toBeCloseTo(bBox!.y, 0);
    expect(aBox!.x).toBeCloseTo(100, 0);
    expect(bBox!.x).toBeCloseTo(400, 0);
  });
});
