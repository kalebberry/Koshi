import { test, expect } from '@playwright/test';

/**
 * Phase C2 Regression Suite — Readable vs. Minified Distribution Equivalence
 *
 * Verifies that public/downloads/vaelis.min.css produces identical computed layout
 * geometry, cascade layer behavior, custom offset placement, Flexbox gutter math,
 * full-bleed container sizing, and collapsed debug visualizer output as src/styles/vaelis.css.
 */

function normalizeContent(raw: string): string {
  return raw.replace(/"\s+"/g, '').replace(/^"|"$/g, '');
}

async function captureMetrics(page: import('@playwright/test').Page, stylesheetHref: string) {
  await page.goto('/harness.html');
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.evaluate((href) => {
    const link = document.querySelector('link[rel="stylesheet"]') as HTMLLinkElement;
    link.href = href;
  }, stylesheetHref);
  // Wait for stylesheet to apply
  await page.waitForLoadState('networkidle');

  await page.evaluate(() => {
    const stage = document.getElementById('stage')!;
    stage.style.width = '1200px';
    stage.innerHTML = `
      <div class="vl-container" container-type="full-bleed" id="bleed">Full Bleed</div>
      <div class="vl-grid" vl-cols="12" style="gap: 24px;" vl-debug>
        <div vl-col-span="4" id="g-span4">Span 4</div>
        <div vl-offset="custom" style="--vl-offset: 8;" vl-col-span="4" id="g-off8">Offset 8</div>
      </div>
      <div class="vl-flex-grid" style="gap: 24px;">
        <div vl-col-span="4" id="f-span4">Flex 4</div>
        <div vl-col-span="8" id="f-span8">Flex 8</div>
      </div>
      <div class="vl-composition" vl-debug style="width: 500px;">
        <div class="vl-grid" vl-cols="12">
          <div vl-col-span="6" vl-offset="2" id="c-item">Collapsed</div>
        </div>
      </div>
    `;
  });

  const rect = async (sel: string) => {
    const b = await page.locator(sel).boundingBox();
    return { x: Math.round(b!.x), width: Math.round(b!.width) };
  };

  return {
    bleed: await rect('#bleed'),
    gSpan4: await rect('#g-span4'),
    gOff8: await rect('#g-off8'),
    fSpan4: await rect('#f-span4'),
    fSpan8: await rect('#f-span8'),
    cItem: await rect('#c-item'),
    debugSpan4: normalizeContent(await page.locator('#g-span4').evaluate((el) => getComputedStyle(el, '::after').content)),
    debugCollapsed: normalizeContent(await page.locator('#c-item').evaluate((el) => getComputedStyle(el, '::after').content)),
    debugOffsetCollapsed: normalizeContent(await page.locator('#c-item').evaluate((el) => getComputedStyle(el, '::before').content)),
  };
}

test.describe('Phase C2 — Minified Distribution Equivalence', () => {
  test('public/downloads/vaelis.min.css matches src/styles/vaelis.css across containers, grids, custom offsets, flexbox, and debug collapse', async ({ page }) => {
    const readable = await captureMetrics(page, '/src/styles/vaelis.css');
    const minified = await captureMetrics(page, '/public/downloads/vaelis.min.css');

    expect(minified).toEqual(readable);
    expect(minified.bleed.width).toBe(1200);
    expect(minified.gOff8).toEqual({ x: 816, width: 384 });
    expect(minified.fSpan4.width).toBe(384);
    expect(minified.fSpan8.width).toBe(792);
    expect(minified.cItem.width).toBe(500);
    expect(minified.debugSpan4).toBe('4 / 12');
    expect(minified.debugCollapsed).toBe('1 / 1 (declared 6)');
    expect(minified.debugOffsetCollapsed).toBe('offset 2 (collapsed)');
  });
});
