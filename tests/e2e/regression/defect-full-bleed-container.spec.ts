import { test, expect } from '@playwright/test';

/**
 * Phase C1 Correctness Regression Suite — Full-Bleed Container Width
 *
 * Verifies that .vl-container[container-type="full-bleed"] fills 100% of its
 * parent's available width without retaining the base container's
 * calc(100% - var(--grid-container-offset)) width subtraction and without
 * breaking out of constrained parents.
 */

test.describe('Core Correctness — Full-Bleed Container Width', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/harness.html');
  });

  test('default container subtracts --grid-container-offset while full-bleed fills 100% of desktop viewport', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.evaluate(() => {
      const stage = document.getElementById('stage')!;
      stage.innerHTML = `
        <div class="vl-container" id="default-c">Default</div>
        <div class="vl-container" container-type="full-bleed" id="bleed-c">Full Bleed</div>
      `;
    });

    const defBox = await page.locator('#default-c').boundingBox();
    const bleedBox = await page.locator('#bleed-c').boundingBox();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

    // Default container max-width is 75rem (1200px) centered inside 1440px
    expect(defBox!.width).toBeCloseTo(1200, 0);
    // Full-bleed fills 100% of parent width (1440px), flush to left and right edges
    expect(bleedBox!.x).toBeCloseTo(0, 0);
    expect(bleedBox!.width).toBeCloseTo(1440, 0);
    expect(overflow).toBe(0);
  });

  test('custom --grid-container-offset applies to default container and full-bleed internal padding without shrinking full-bleed width', async ({ page }) => {
    await page.setViewportSize({ width: 1000, height: 800 });
    await page.evaluate(() => {
      const stage = document.getElementById('stage')!;
      stage.style.setProperty('--grid-container-offset', '80px');
      stage.innerHTML = `
        <div class="vl-container" id="default-c">Default</div>
        <div class="vl-container" container-type="full-bleed" id="bleed-c">Full Bleed</div>
      `;
    });

    const defBox = await page.locator('#default-c').boundingBox();
    const bleedBox = await page.locator('#bleed-c').boundingBox();
    const bleedPadLeft = await page.locator('#bleed-c').evaluate((el) => parseFloat(getComputedStyle(el).paddingLeft));

    // Default: min(1200px, 1000px - 80px) = 920px
    expect(defBox!.width).toBeCloseTo(920, 0);
    // Full-bleed: 100% of parent (1000px), with padding-inline = 80px / 2 = 40px
    expect(bleedBox!.width).toBeCloseTo(1000, 0);
    expect(bleedPadLeft).toBeCloseTo(40, 0);
  });

  test('full-bleed inside a constrained parent fills the parent without viewport breakout or overflow', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.evaluate(() => {
      const stage = document.getElementById('stage')!;
      stage.innerHTML = `
        <div id="parent" style="width: 600px; margin-inline: auto;">
          <div class="vl-container" container-type="full-bleed" id="bleed-child">Constrained Full Bleed</div>
        </div>
      `;
    });

    const parentBox = await page.locator('#parent').boundingBox();
    const childBox = await page.locator('#bleed-child').boundingBox();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

    expect(childBox!.x).toBeCloseTo(parentBox!.x, 0);
    expect(childBox!.width).toBeCloseTo(600, 0);
    expect(overflow).toBe(0);
  });

  test('nested containers (.vl-container__inner and nested .vl-container) behave predictably inside full-bleed', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 800 });
    await page.evaluate(() => {
      const stage = document.getElementById('stage')!;
      stage.innerHTML = `
        <div class="vl-container" container-type="full-bleed" id="bleed-outer">
          <div class="vl-container__inner" id="inner-default">Inner Default</div>
          <div class="vl-container" container-type="narrow" id="nested-narrow">Nested Narrow</div>
        </div>
      `;
    });

    const outerBox = await page.locator('#bleed-outer').boundingBox();
    const innerBox = await page.locator('#inner-default').boundingBox();
    const narrowBox = await page.locator('#nested-narrow').boundingBox();

    expect(outerBox!.width).toBeCloseTo(1440, 0);
    // .vl-container__inner has max-width: 75rem (1200px) centered
    expect(innerBox!.width).toBeCloseTo(1200, 0);
    // Nested narrow container has max-width: 48rem (768px) centered
    expect(narrowBox!.width).toBeCloseTo(768, 0);
  });

  test('mobile viewports (390px and 320px) render full-bleed edge-to-edge with zero horizontal overflow', async ({ page }) => {
    for (const width of [390, 320]) {
      await page.setViewportSize({ width, height: 700 });
      await page.evaluate(() => {
        const stage = document.getElementById('stage')!;
        stage.innerHTML = `
          <div class="vl-container" container-type="full-bleed" id="bleed-mobile">
            <div class="vl-container__inner">Mobile content inside full-bleed band</div>
          </div>
        `;
      });

      const box = await page.locator('#bleed-mobile').boundingBox();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

      expect(box!.x).toBeCloseTo(0, 0);
      expect(box!.width).toBeCloseTo(width, 0);
      expect(overflow).toBe(0);
    }
  });
});
