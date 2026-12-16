import { test, expect } from '@playwright/test';

/**
 * Phase C1 Correctness Regression Suite — Debug Visualizer Accuracy
 *
 * Verifies that [vl-debug] labels:
 * 1. Only show "/ 12" for explicit 12-column or implicit 12-track grids with numeric spans.
 * 2. Never fabricate "/ 12" on non-12-column grids (e.g., vl-cols="5", "16", "custom").
 * 3. Distinguish custom spans (vl-col-span="custom") from numeric spans.
 * 4. Handle [vl-subgrid] both with and without [vl-col-span].
 * 5. Reflect collapsed single-column placement vs. declared span when .vl-composition collapses.
 */

function normalizeContent(raw: string): string {
  // Firefox and WebKit serialize concatenated content tokens as `"a" "b"`, while Chromium merges them into `"ab"`.
  return raw.replace(/"\s+"/g, '').replace(/^"|"$/g, '');
}

test.describe('Core Correctness — Debug Visualizer Accuracy', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/harness.html');
  });

  test('12-column explicit and implicit grids show numeric N / 12 badges', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.evaluate(() => {
      const stage = document.getElementById('stage')!;
      stage.innerHTML = `
        <div class="vl-grid" vl-cols="12" vl-debug>
          <div vl-col-span="4" id="explicit-12">A</div>
          <div vl-col-span="4" vl-subgrid="rows" id="explicit-12-sub">B</div>
        </div>
        <div class="vl-grid" vl-debug>
          <div vl-col-span="6" id="implicit-12">C</div>
        </div>
      `;
    });

    const explicitLabel = await page.locator('#explicit-12').evaluate((el) => getComputedStyle(el, '::after').content);
    const explicitSubLabel = await page.locator('#explicit-12-sub').evaluate((el) => getComputedStyle(el, '::after').content);
    const implicitLabel = await page.locator('#implicit-12').evaluate((el) => getComputedStyle(el, '::after').content);

    expect(normalizeContent(explicitLabel)).toBe('4 / 12');
    expect(normalizeContent(explicitSubLabel)).toBe('4 / 12 · subgrid');
    expect(normalizeContent(implicitLabel)).toBe('6 / 12');
  });

  test('non-12-column grids and custom spans do not display a hardcoded / 12 denominator', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.evaluate(() => {
      const stage = document.getElementById('stage')!;
      stage.innerHTML = `
        <div class="vl-grid" vl-cols="5" vl-debug>
          <div vl-col-span="2" id="cols-5-span-2">A</div>
          <div vl-col-span="3" vl-subgrid="rows" id="cols-5-sub">B</div>
        </div>
        <div class="vl-grid" vl-cols="16" vl-debug>
          <div vl-col-span="8" id="cols-16-span-8">C</div>
        </div>
        <div class="vl-grid" vl-cols="12" vl-debug>
          <div vl-col-span="custom" style="--vl-col-span: 5;" id="custom-span">D</div>
        </div>
        <div class="vl-grid" vl-cols="3" vl-debug>
          <div vl-subgrid="rows" id="subgrid-no-span">E</div>
        </div>
      `;
    });

    const cols5 = await page.locator('#cols-5-span-2').evaluate((el) => getComputedStyle(el, '::after').content);
    const cols5Sub = await page.locator('#cols-5-sub').evaluate((el) => getComputedStyle(el, '::after').content);
    const cols16 = await page.locator('#cols-16-span-8').evaluate((el) => getComputedStyle(el, '::after').content);
    const customSpan = await page.locator('#custom-span').evaluate((el) => getComputedStyle(el, '::after').content);
    const subNoSpan = await page.locator('#subgrid-no-span').evaluate((el) => getComputedStyle(el, '::after').content);

    const labels = [cols5, cols5Sub, cols16, customSpan, subNoSpan].map(normalizeContent);
    expect(labels[0]).toBe('span 2');
    expect(labels[1]).toBe('span 3 · subgrid');
    expect(labels[2]).toBe('span 8');
    expect(labels[3]).toBe('span custom');
    expect(labels[4]).toBe('subgrid');
    for (const label of labels) {
      expect(label).not.toContain('/ 12');
    }
  });

  test('collapsed compositions distinguish computed 1 / 1 placement from declared spans and mark collapsed offsets', async ({ page }) => {
    await page.setViewportSize({ width: 600, height: 800 });
    await page.evaluate(() => {
      const stage = document.getElementById('stage')!;
      stage.innerHTML = `
        <div class="vl-composition" vl-debug style="width: 500px;">
          <div class="vl-grid" vl-cols="12">
            <div vl-col-span="6" vl-offset="2" id="collapsed-item">Collapsed</div>
            <div vl-col-span="4" vl-subgrid="rows" id="collapsed-sub">Collapsed Subgrid</div>
          </div>
        </div>
      `;
    });

    const itemSpanLabel = await page.locator('#collapsed-item').evaluate((el) => getComputedStyle(el, '::after').content);
    const itemOffsetLabel = await page.locator('#collapsed-item').evaluate((el) => getComputedStyle(el, '::before').content);
    const subLabel = await page.locator('#collapsed-sub').evaluate((el) => getComputedStyle(el, '::after').content);

    expect(normalizeContent(itemSpanLabel)).toBe('1 / 1 (declared 6)');
    expect(normalizeContent(itemOffsetLabel)).toBe('offset 2 (collapsed)');
    expect(normalizeContent(subLabel)).toBe('1 / 1 (declared 4) · subgrid');
  });
});
