import { test, expect } from '@playwright/test';

/**
 * Phase C1 Correctness Regression Suite — Debug Visualizer Accuracy
 *
 * Verifies that [vl-debug] labels:
 * 1. Only show "/ 12" for explicit 12-column or implicit 12-track grids with numeric spans.
 * 2. Never fabricate "/ 12" on non-12-column grids (e.g., vl-cols="5", "16", "custom").
 * 3. Distinguish custom spans (vl-col-span="custom") from numeric spans.
 * 4. Handle [vl-subgrid] both with and without [vl-col-span].
 * 5. Reflect collapsed single-column placement across all supported collapse tiers
 *    (sm <= 32rem, default <= 48rem, lg <= 64rem) and preserve multi-column labels under vl-collapse="none".
 * 6. Work identically whether vl-debug is placed directly on .vl-grid, on .vl-composition,
 *    or inherited from an ancestor, without leaking collapsed custom properties into nested grids.
 * 7. Characterize the pure-CSS boundary under unlayered native CSS overrides: unlayered CSS
 *    governs actual computed placement, while [vl-debug] reflects declared Vaelis attributes
 *    and expected Vaelis collapse state.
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

  test('all supported collapse breakpoints (sm, default/md, lg) and vl-collapse="none" render accurate badges', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.evaluate(() => {
      const stage = document.getElementById('stage')!;
      stage.innerHTML = `
        <!-- sm collapses at <= 32rem (512px) -->
        <div class="vl-composition" vl-collapse="sm" vl-debug style="width: 480px;">
          <div class="vl-grid" vl-cols="12">
            <div vl-col-span="6" vl-offset="2" id="sm-collapsed">SM Collapsed</div>
          </div>
        </div>
        <div class="vl-composition" vl-collapse="sm" vl-debug style="width: 600px;">
          <div class="vl-grid" vl-cols="12">
            <div vl-col-span="6" vl-offset="2" id="sm-wide">SM Uncollapsed</div>
          </div>
        </div>

        <!-- default/md collapses at <= 48rem (768px) -->
        <div class="vl-composition" vl-debug style="width: 700px;">
          <div class="vl-grid" vl-cols="12">
            <div vl-col-span="6" vl-offset="2" id="md-collapsed">MD Collapsed</div>
            <div vl-col-span="4" vl-subgrid="rows" id="md-sub-collapsed">MD Subgrid</div>
          </div>
        </div>

        <!-- lg collapses at <= 64rem (1024px) -->
        <div class="vl-composition" vl-collapse="lg" vl-debug style="width: 960px;">
          <div class="vl-grid" vl-cols="12">
            <div vl-col-span="8" vl-offset="1" id="lg-collapsed">LG Collapsed</div>
          </div>
        </div>
        <div class="vl-composition" vl-collapse="lg" vl-debug style="width: 1100px;">
          <div class="vl-grid" vl-cols="12">
            <div vl-col-span="8" vl-offset="1" id="lg-wide">LG Uncollapsed</div>
          </div>
        </div>

        <!-- none never collapses -->
        <div class="vl-composition" vl-collapse="none" vl-debug style="width: 400px;">
          <div class="vl-grid" vl-cols="12">
            <div vl-col-span="6" vl-offset="2" id="none-narrow">None Narrow</div>
          </div>
        </div>
      `;
    });

    const getAfter = (sel: string) => page.locator(sel).evaluate((el) => getComputedStyle(el, '::after').content).then(normalizeContent);
    const getBefore = (sel: string) => page.locator(sel).evaluate((el) => getComputedStyle(el, '::before').content).then(normalizeContent);

    expect(await getAfter('#sm-collapsed')).toBe('1 / 1 (declared 6)');
    expect(await getBefore('#sm-collapsed')).toBe('offset 2 (collapsed)');
    expect(await getAfter('#sm-wide')).toBe('6 / 12');
    expect(await getBefore('#sm-wide')).toBe('offset 2');

    expect(await getAfter('#md-collapsed')).toBe('1 / 1 (declared 6)');
    expect(await getBefore('#md-collapsed')).toBe('offset 2 (collapsed)');
    expect(await getAfter('#md-sub-collapsed')).toBe('1 / 1 (declared 4) · subgrid');

    expect(await getAfter('#lg-collapsed')).toBe('1 / 1 (declared 8)');
    expect(await getBefore('#lg-collapsed')).toBe('offset 1 (collapsed)');
    expect(await getAfter('#lg-wide')).toBe('8 / 12');
    expect(await getBefore('#lg-wide')).toBe('offset 1');

    expect(await getAfter('#none-narrow')).toBe('6 / 12');
    expect(await getBefore('#none-narrow')).toBe('offset 2');
  });

  test('vl-debug works when placed directly on .vl-grid or inherited from an ancestor, without leaking collapse tokens into nested grids', async ({ page }) => {
    await page.setViewportSize({ width: 600, height: 800 });
    await page.evaluate(() => {
      const stage = document.getElementById('stage')!;
      stage.innerHTML = `
        <!-- Debug directly on .vl-grid inside collapsed .vl-composition -->
        <div class="vl-composition" style="width: 500px;">
          <div class="vl-grid" vl-cols="12" vl-debug>
            <div vl-col-span="5" id="direct-grid-debug">Direct Grid Debug</div>
          </div>
        </div>

        <!-- Debug inherited from outer ancestor + nested non-12 grid inside collapsed item -->
        <div vl-debug id="ancestor-wrapper">
          <div class="vl-composition" style="width: 500px;">
            <div class="vl-grid" vl-cols="12">
              <div vl-col-span="6" id="ancestor-outer-item">
                Outer Collapsed
                <div class="vl-grid" vl-cols="5">
                  <div vl-col-span="2" id="nested-inner-item">Inner 5-col</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    });

    const getAfter = (sel: string) => page.locator(sel).evaluate((el) => getComputedStyle(el, '::after').content).then(normalizeContent);

    expect(await getAfter('#direct-grid-debug')).toBe('1 / 1 (declared 5)');
    expect(await getAfter('#ancestor-outer-item')).toBe('1 / 1 (declared 6)');
    // Nested non-12 grid is not collapsed by outer .vl-composition and must not inherit collapsed debug tokens
    expect(await getAfter('#nested-inner-item')).toBe('span 2');
  });

  test('unlayered native CSS placement overrides take precedence over @layer vl-grid while debug badges reflect declared Vaelis attributes', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.evaluate(() => {
      const style = document.createElement('style');
      style.textContent = `
        #override-item {
          grid-column: 1 / span 8;
        }
      `;
      document.head.appendChild(style);

      const stage = document.getElementById('stage')!;
      stage.style.width = '1200px';
      stage.innerHTML = `
        <div class="vl-grid" vl-cols="12" vl-debug style="gap: 24px;">
          <div vl-col-span="4" id="override-item">Overridden to span 8</div>
        </div>
      `;
    });

    const item = page.locator('#override-item');
    const computedEnd = await item.evaluate((el) => getComputedStyle(el).gridColumnEnd);
    const rect = await item.boundingBox();
    const badge = normalizeContent(await item.evaluate((el) => getComputedStyle(el, '::after').content));

    // Unlayered native CSS governs actual computed browser placement (span 8 = 8*78 + 7*24 = 792px)
    expect(computedEnd).toBe('span 8');
    expect(rect!.width).toBeCloseTo(792, 0);
    // Pure-CSS debug badge reflects declared Vaelis attribute (4 / 12), not unlayered CSS overrides
    expect(badge).toBe('4 / 12');
  });
});
