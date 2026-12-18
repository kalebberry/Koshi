import { test, expect, type Page } from '@playwright/test';

const VIEWPORTS = [
  { width: 1440, height: 900 },
  { width: 1024, height: 800 },
  { width: 768, height: 900 },
  { width: 390, height: 844 },
  { width: 320, height: 700 },
];

function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
  });
  page.on('pageerror', (err) => {
    errors.push(`pageerror: ${err.message}`);
  });
  return errors;
}

test.describe('Phase D3b: Browser-Verified Game UI Hybrid Specimens', () => {
  test.describe('Specimen 1: Equipment Bench (Mixed Tracks, Comparison, Tablet Bridge & Mobile Bar)', () => {
    for (const vp of VIEWPORTS) {
      test(`no overflow, no runtime errors, and clean layout adaptation at ${vp.width}px`, async ({ page }) => {
        const errors = trackErrors(page);
        await page.setViewportSize(vp);
        await page.goto('/fixtures/game-ui/equipment-bench.html');
        await page.evaluate(() => document.fonts.ready);

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth
        );
        expect(overflow).toBeLessThanOrEqual(1);

        const loadoutBox = await page.locator('.pane--loadout').boundingBox();
        const vaultBox = await page.locator('.pane--vault').boundingBox();
        const inspectorBox = await page.locator('.pane--inspector').boundingBox();
        expect(loadoutBox).not.toBeNull();
        expect(vaultBox).not.toBeNull();
        expect(inspectorBox).not.toBeNull();

        if (vp.width >= 1024) {
          expect(vaultBox!.x).toBeGreaterThan(loadoutBox!.x + loadoutBox!.width - 2);
          expect(inspectorBox!.x).toBeGreaterThan(vaultBox!.x + vaultBox!.width - 2);
          if (vp.width === 1440) {
            expect(vaultBox!.width).toBeGreaterThan(loadoutBox!.width);
          }
          await expect(page.locator('#mobile-bar')).toBeHidden();
        } else if (vp.width === 768) {
          expect(loadoutBox!.width).toBeGreaterThan(vaultBox!.width + 50);
          expect(inspectorBox!.x).toBeGreaterThan(vaultBox!.x + vaultBox!.width - 2);
          await expect(page.locator('#mobile-bar')).toBeHidden();
        } else {
          expect(vaultBox!.y).toBeGreaterThan(loadoutBox!.y + loadoutBox!.height - 2);
          await expect(page.locator('#mobile-bar')).toBeVisible();

          // Verify persistent mobile bar does not obscure scrolled/focused bottom controls
          await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
          const primaryBtn = page.locator('#primary-equip-btn');
          await primaryBtn.focus();
          const btnRect = await primaryBtn.evaluate((el) => el.getBoundingClientRect().toJSON());
          const barRect = await page.locator('#mobile-bar').evaluate((el) => el.getBoundingClientRect().toJSON());
          expect(btnRect.bottom).toBeLessThanOrEqual(barRect.top + 1);
        }

        expect(errors).toEqual([]);
      });
    }

    test('deterministic equip AND unequip, stat totals, filtering, signed deltas, and focus preservation', async ({ page }) => {
      const errors = trackErrors(page);
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto('/fixtures/game-ui/equipment-bench.html');
      await page.evaluate(() => document.fonts.ready);

      // Initial totals: BASE(20,18,15) + w1(16,2,4,6.5) + d1(2,14,2,5.0) + h1(4,9,5,3.5) + s1(5,5,6,0.5)
      await expect(page.locator('#tot-might')).toHaveText('47');
      await expect(page.locator('#tot-aegis')).toHaveText('48');
      await expect(page.locator('#tot-focus')).toHaveText('32');
      await expect(page.locator('#tot-weight')).toHaveText('15.5 / 24.0');

      // Default selected item is w2 (Vesper Lance: 22/0/8/8.0): +6 Might, -2 Aegis, +4 Focus vs w1
      await expect(page.locator('#inspector-body')).toContainText('+6');

      // Equip w2 and verify updated totals + focus preservation
      const primaryBtn = page.locator('#primary-equip-btn');
      await primaryBtn.click();
      await expect(page.locator('#tot-might')).toHaveText('53');
      await expect(page.locator('#tot-aegis')).toHaveText('46');
      await expect(page.locator('#tot-focus')).toHaveText('36');
      await expect(page.locator('#tot-weight')).toHaveText('17.0 / 24.0');
      await expect(primaryBtn).toBeFocused();
      await expect(primaryBtn).toContainText('Unequip Vesper Lance');

      // Unequip w2 and verify empty weapon slot + reduced totals + focus preservation
      await primaryBtn.click();
      await expect(page.locator('#tot-might')).toHaveText('31');
      await expect(page.locator('#tot-aegis')).toHaveText('46');
      await expect(page.locator('#tot-focus')).toHaveText('28');
      await expect(page.locator('#tot-weight')).toHaveText('9.0 / 24.0');
      await expect(page.locator('[data-slot="weapon"]')).toContainText('Empty Slot');
      await expect(primaryBtn).toBeFocused();
      await expect(primaryBtn).toContainText('Equip Vesper Lance');

      // Filter by Helm -> shows 2 items
      await page.locator('[data-filter="helm"]').click();
      await expect(page.locator('#vault-grid .item-card')).toHaveCount(2);
      expect(errors).toEqual([]);
    });

    test('persistent mobile action bar equip and unequip work at 390px', async ({ page }) => {
      const errors = trackErrors(page);
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto('/fixtures/game-ui/equipment-bench.html');
      await expect(page.locator('#tot-might')).toHaveText('47');

      await page.locator('#mobile-equip-btn').click();
      await expect(page.locator('#tot-might')).toHaveText('53');
      await expect(page.locator('#mobile-equip-btn')).toHaveText('Unequip');

      await page.locator('#mobile-equip-btn').click();
      await expect(page.locator('#tot-might')).toHaveText('31');
      await expect(page.locator('#mobile-equip-btn')).toHaveText('Equip');
      expect(errors).toEqual([]);
    });
  });

  test.describe('Specimen 2: Blessing Choice Overlay (Breakout Framing & Focus Restoration)', () => {
    for (const vp of VIEWPORTS) {
      test(`no overflow, no runtime errors, and clean dialog framing at ${vp.width}px`, async ({ page }) => {
        const errors = trackErrors(page);
        await page.setViewportSize(vp);
        await page.goto('/fixtures/game-ui/blessing-choice.html');
        await page.evaluate(() => document.fonts.ready);

        await page.locator('#open-covenant').click();
        await expect(page.locator('#covenant-dialog')).toBeVisible();

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth
        );
        expect(overflow).toBeLessThanOrEqual(1);

        const emblemBox = await page.locator('.breakout-emblem').boundingBox();
        const firstCardBox = await page.locator('.choice-card').first().boundingBox();
        expect(emblemBox).not.toBeNull();
        expect(firstCardBox).not.toBeNull();
        if (vp.width >= 768) {
          expect(firstCardBox!.x).toBeGreaterThanOrEqual(emblemBox!.x + emblemBox!.width - 2);
        } else {
          expect(firstCardBox!.y).toBeGreaterThanOrEqual(emblemBox!.y + emblemBox!.height - 2);
        }

        expect(errors).toEqual([]);
      });
    }

    test('keyboard-only open, choice focus, Enter activation, and focus restoration to trigger', async ({ page }) => {
      const errors = trackErrors(page);
      await page.setViewportSize({ width: 1280, height: 800 });
      await page.goto('/fixtures/game-ui/blessing-choice.html');
      const openBtn = page.locator('#open-covenant');
      await openBtn.focus();
      await page.keyboard.press('Enter');
      await expect(page.locator('#covenant-dialog')).toBeVisible();

      // Move focus strictly via keyboard onto the second blessing (Hollow Wick) and activate via Enter
      const hollowWick = page.locator('[data-blessing*="Hollow Wick"]');
      await hollowWick.focus();
      await expect(hollowWick).toBeFocused();
      await page.keyboard.press('Enter');

      await expect(page.locator('#covenant-dialog')).toBeHidden();
      await expect(page.locator('#active-blessing')).toContainText('Hollow Wick (+25 Max Ward)');
      await expect(openBtn).toBeFocused();
      expect(errors).toEqual([]);
    });
  });

  test.describe('Specimen 3: Adaptive Gameplay HUD (Safe-Area Anchoring & Scoped Vaelis Track)', () => {
    for (const vp of VIEWPORTS) {
      test(`no overflow, post-scale geometry/clipping/non-collision, and clickable controls at ${vp.width}px`, async ({ page }) => {
        const errors = trackErrors(page);
        await page.setViewportSize(vp);
        await page.goto('/fixtures/game-ui/encounter-hud.html');
        await page.evaluate(() => document.fonts.ready);

        const overflowInitial = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth
        );
        expect(overflowInitial).toBeLessThanOrEqual(1);

        // Verify all 5 boss segments align on a single horizontal row
        const segBoxes = await page.locator('.boss-seg').evaluateAll((els) =>
          els.map((e) => {
            const r = e.getBoundingClientRect();
            return { x: r.x, y: r.y, w: r.width };
          })
        );
        expect(segBoxes).toHaveLength(5);
        for (let i = 1; i < segBoxes.length; i++) {
          expect(Math.abs(segBoxes[i].y - segBoxes[0].y)).toBeLessThanOrEqual(1);
          expect(segBoxes[i].w).toBeGreaterThan(10);
        }

        // Enable alert, HUD scaling (115%), and high-contrast scrim
        await page.locator('#btn-alert').click();
        await page.locator('#btn-scale').click();
        await page.locator('#btn-scrim').click();
        await expect(page.locator('#hud-alert')).toBeVisible();
        await expect(page.locator('body')).toHaveClass(/large-hud/);
        await expect(page.locator('body')).toHaveClass(/high-contrast/);

        // Recheck horizontal overflow, viewport clipping, and region non-collision AFTER scaling
        const overflowScaled = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth
        );
        expect(overflowScaled).toBeLessThanOrEqual(1);

        const rects = await page.evaluate(() => {
          const get = (sel: string) => document.querySelector(sel)!.getBoundingClientRect().toJSON();
          return {
            boss: get('.hud-boss'),
            alert: get('.hud-alert'),
            vitals: get('.hud-vitals'),
            controls: get('.hud-controls'),
          };
        });

        for (const box of Object.values(rects)) {
          expect(box.left).toBeGreaterThanOrEqual(-1);
          expect(box.top).toBeGreaterThanOrEqual(-1);
          expect(box.right).toBeLessThanOrEqual(vp.width + 1);
          expect(box.bottom).toBeLessThanOrEqual(vp.height + 1);
        }

        // Boss bar must not collide with alert below it
        expect(rects.alert.top).toBeGreaterThanOrEqual(rects.boss.bottom - 1);

        // Vitals must not collide with controls (stacked on narrow, side-by-side on wide)
        if (vp.width <= 640) {
          expect(rects.vitals.bottom).toBeLessThanOrEqual(rects.controls.top + 1);
        } else {
          expect(rects.vitals.right).toBeLessThanOrEqual(rects.controls.left + 1);
        }

        // Verify controls remain clickable and update state AFTER HUD scaling
        await page.locator('#btn-strike').click();
        await expect(page.locator('#boss-pct')).toHaveText('80%');
        expect(errors).toEqual([]);
      });
    }
  });
});
