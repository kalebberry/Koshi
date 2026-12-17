import { test, expect } from '@playwright/test';

/**
 * Phase C2 Regression Suite — Custom Offset Capability (vl-offset="custom" + --vl-offset)
 *
 * Verifies:
 * 1. Nonnegative integer offsets (0, 8, etc.) map to absolute track-start lines (offset + 1).
 * 2. Compatibility with custom column counts (vl-cols="16", vl-cols="custom") and custom spans.
 * 3. Nested grids do not inherit outer --vl-offset values.
 * 4. Responsive collapse resets grid-column-start to auto for both vl-offset="custom" and inline --vl-offset.
 * 5. Missing, negative, and invalid --vl-offset values degrade safely without negative line placement.
 * 6. Intentional overlap and unlayered native CSS overrides remain fully supported.
 * 7. Existing vl-offset="1..6" behavior remains unchanged.
 */

test.describe('Phase C2 — Custom Offset Capability (vl-offset="custom")', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/harness.html');
  });

  test('nonnegative integer custom offsets (0 and 8) place items on exact absolute column lines in a 12-track grid', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.evaluate(() => {
      const stage = document.getElementById('stage')!;
      stage.style.width = '1200px';
      stage.innerHTML = `
        <div class="vl-grid" vl-cols="12" style="gap: 24px;">
          <div vl-offset="custom" style="--vl-offset: 0;" vl-col-span="4" id="off-0">Offset 0</div>
          <div vl-offset="custom" style="--vl-offset: 8;" vl-col-span="4" id="off-8">Offset 8 (cols 9-12)</div>
        </div>
      `;
    });

    // Track width = (1200 - 11*24) / 12 = 78px
    // Offset 0 -> line 1 (x = 0), span 4 (w = 384px)
    // Offset 8 -> line 9 (x = 8 * (78 + 24) = 816px), span 4 (w = 384px), right edge = 1200px
    const off0 = await page.locator('#off-0').boundingBox();
    const off8 = await page.locator('#off-8').boundingBox();
    const start0 = await page.locator('#off-0').evaluate((el) => getComputedStyle(el).gridColumnStart);
    const start8 = await page.locator('#off-8').evaluate((el) => getComputedStyle(el).gridColumnStart);

    expect(start0).toBe('1');
    expect(off0!.x).toBeCloseTo(0, 0);
    expect(off0!.width).toBeCloseTo(384, 0);

    expect(start8).toBe('9');
    expect(off8!.x).toBeCloseTo(816, 0);
    expect(off8!.width).toBeCloseTo(384, 0);
    // Both items fit on the same row (offset_B >= offset_A + span_A -> 8 >= 0 + 4)
    expect(off8!.y).toBeCloseTo(off0!.y, 0);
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
    // 10 tracks of 100px each, gap 0 -> starts at 700px, width 300px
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

    // Outer starts at 600px (width 600px -> 6 inner tracks of 100px each)
    expect(outerBox!.x).toBeCloseTo(600, 0);
    // Inner without --vl-offset must NOT inherit 6; falls back to 0 (line 1 -> x = 600px)
    expect(innerNoVar!.x).toBeCloseTo(600, 0);
    // Inner with --vl-offset: 3 starts at inner track 4 -> x = 600 + 300 = 900px
    expect(innerWithVar!.x).toBeCloseTo(900, 0);
  });

  test('missing, negative, and invalid --vl-offset values degrade safely', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.evaluate(() => {
      const stage = document.getElementById('stage')!;
      stage.style.width = '1200px';
      stage.innerHTML = `
        <div class="vl-grid vl-gap-0" vl-cols="12">
          <div vl-offset="custom" vl-col-span="4" id="missing-var">Missing var</div>
          <div vl-offset="custom" style="--vl-offset: -4;" vl-col-span="4" id="negative-var">Negative var</div>
          <div vl-offset="custom" style="--vl-offset: invalid;" vl-col-span="4" id="invalid-var">Invalid var</div>
        </div>
      `;
    });

    const missingStart = await page.locator('#missing-var').evaluate((el) => getComputedStyle(el).gridColumnStart);
    const negStart = await page.locator('#negative-var').evaluate((el) => getComputedStyle(el).gridColumnStart);
    const invStart = await page.locator('#invalid-var').evaluate((el) => getComputedStyle(el).gridColumnStart);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

    // Missing and negative clamp safely to line 1 (never negative line -1)
    expect(missingStart).toBe('1');
    expect(negStart).toBe('1');
    // Non-numeric invalid token falls back to auto
    expect(invStart).toBe('auto');
    expect(overflow).toBe(0);
  });

  test('responsive collapse resets custom offsets (both vl-offset="custom" and standalone --vl-offset) cleanly', async ({ page }) => {
    await page.setViewportSize({ width: 600, height: 800 });
    await page.evaluate(() => {
      const stage = document.getElementById('stage')!;
      stage.innerHTML = `
        <div class="vl-composition" style="width: 500px;">
          <div class="vl-grid" vl-cols="12">
            <div vl-offset="custom" style="--vl-offset: 8;" vl-col-span="4" id="collapse-attr">Attr Custom</div>
            <div style="--vl-offset: 7;" vl-col-span="4" id="collapse-style">Style Only</div>
          </div>
        </div>
      `;
    });

    const attrBox = await page.locator('#collapse-attr').boundingBox();
    const styleBox = await page.locator('#collapse-style').boundingBox();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

    expect(attrBox!.x).toBeCloseTo(0, 0);
    expect(attrBox!.width).toBeCloseTo(500, 0);
    expect(styleBox!.x).toBeCloseTo(0, 0);
    expect(styleBox!.width).toBeCloseTo(500, 0);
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

    // Native CSS override wins over @layer vl-grid: line 3 (200px), span 6 (600px)
    expect(overrideBox!.x).toBeCloseTo(200, 0);
    expect(overrideBox!.width).toBeCloseTo(600, 0);
    // Intentional overlap preserved on row 1
    expect(aBox!.y).toBeCloseTo(bBox!.y, 0);
    expect(aBox!.x).toBeCloseTo(100, 0);
    expect(bBox!.x).toBeCloseTo(400, 0);
  });
});
