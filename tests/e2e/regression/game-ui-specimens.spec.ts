import { test, expect } from '@playwright/test';

const VIEWPORTS = [
  { width: 1440, height: 900 },
  { width: 1024, height: 800 },
  { width: 768, height: 900 },
  { width: 390, height: 844 },
  { width: 320, height: 700 },
];

test.describe('Phase D3b: Browser-Verified Game UI Hybrid Specimens', () => {
  test.describe('Specimen 1: Equipment Bench (Mixed Tracks, Comparison, Tablet Bridge & Mobile Bar)', () => {
    for (const vp of VIEWPORTS) {
      test(`no overflow and clean layout adaptation at ${vp.width}px`, async ({ page }) => {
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
          // 3-column desktop: loadout left, vault middle (widest at 1440), inspector right
          expect(vaultBox!.x).toBeGreaterThan(loadoutBox!.x + loadoutBox!.width - 2);
          expect(inspectorBox!.x).toBeGreaterThan(vaultBox!.x + vaultBox!.width - 2);
          if (vp.width === 1440) {
            expect(vaultBox!.width).toBeGreaterThan(loadoutBox!.width);
          }
          await expect(page.locator('#mobile-bar')).toBeHidden();
        } else if (vp.width === 768) {
          // Intermediate tablet bridge: loadout full width above 2-column vault + inspector
          expect(loadoutBox!.width).toBeGreaterThan(vaultBox!.width + 50);
          expect(inspectorBox!.x).toBeGreaterThan(vaultBox!.x + vaultBox!.width - 2);
          await expect(page.locator('#mobile-bar')).toBeHidden();
        } else {
          // Narrow phones: stacked single column + persistent bottom action bar visible
          expect(vaultBox!.y).toBeGreaterThan(loadoutBox!.y + loadoutBox!.height - 2);
          await expect(page.locator('#mobile-bar')).toBeVisible();
        }
      });
    }

    test('deterministic equip/unequip, filtering, signed deltas, and focus preservation', async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto('/fixtures/game-ui/equipment-bench.html');
      await page.evaluate(() => document.fonts.ready);

      // Initial totals: BASE(20,18,15) + w1(16,2,4) + d1(2,14,2) + h1(4,9,5) + s1(5,5,6) = 47, 48, 32
      await expect(page.locator('#tot-might')).toHaveText('47');
      await expect(page.locator('#tot-aegis')).toHaveText('48');
      await expect(page.locator('#tot-focus')).toHaveText('32');

      // Default selected item is w2 (Vesper Lance): +6 Might vs w1
      await expect(page.locator('#inspector-body')).toContainText('+6');

      // Equip via primary button and confirm focus stays on primary button
      await page.locator('#primary-equip-btn').click();
      await expect(page.locator('#tot-might')).toHaveText('53');
      await expect(page.locator('#primary-equip-btn')).toBeFocused();
      await expect(page.locator('#primary-equip-btn')).toContainText('Unequip');

      // Filter by Helm -> shows 2 items
      await page.locator('[data-filter="helm"]').click();
      await expect(page.locator('#vault-grid .item-card')).toHaveCount(2);
    });

    test('persistent mobile action bar works at 390px', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto('/fixtures/game-ui/equipment-bench.html');
      await expect(page.locator('#tot-might')).toHaveText('47');
      await page.locator('#mobile-equip-btn').click();
      await expect(page.locator('#tot-might')).toHaveText('53');
      await expect(page.locator('#mobile-equip-btn')).toHaveText('Unequip');
    });
  });

  test.describe('Specimen 2: Blessing Choice Overlay (Breakout Framing & Focus Restoration)', () => {
    for (const vp of VIEWPORTS) {
      test(`no overflow and clean dialog framing at ${vp.width}px`, async ({ page }) => {
        await page.setViewportSize(vp);
        await page.goto('/fixtures/game-ui/blessing-choice.html');
        await page.evaluate(() => document.fonts.ready);

        await page.locator('#open-covenant').click();
        await expect(page.locator('#covenant-dialog')).toBeVisible();

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth
        );
        expect(overflow).toBeLessThanOrEqual(1);

        // Verify breakout emblem never overlaps the interactive choice cards horizontally on desktop
        const emblemBox = await page.locator('.breakout-emblem').boundingBox();
        const firstCardBox = await page.locator('.choice-card').first().boundingBox();
        expect(emblemBox).not.toBeNull();
        expect(firstCardBox).not.toBeNull();
        if (vp.width >= 768) {
          expect(firstCardBox!.x).toBeGreaterThanOrEqual(emblemBox!.x + emblemBox!.width - 2);
        } else {
          expect(firstCardBox!.y).toBeGreaterThanOrEqual(emblemBox!.y + emblemBox!.height - 2);
        }
      });
    }

    test('keyboard selection updates active blessing and restores focus to trigger', async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 800 });
      await page.goto('/fixtures/game-ui/blessing-choice.html');
      const openBtn = page.locator('#open-covenant');
      await openBtn.focus();
      await page.keyboard.press('Enter');
      await expect(page.locator('#covenant-dialog')).toBeVisible();

      // Select Hollow Wick via click/keyboard and confirm focus restoration
      await page.locator('[data-blessing*="Hollow Wick"]').click();
      await expect(page.locator('#covenant-dialog')).toBeHidden();
      await expect(page.locator('#active-blessing')).toContainText('Hollow Wick (+25 Max Ward)');
      await expect(openBtn).toBeFocused();
    });
  });

  test.describe('Specimen 3: Adaptive Gameplay HUD (Safe-Area Anchoring & Scoped Vaelis Track)', () => {
    for (const vp of VIEWPORTS) {
      test(`no overflow, 5-segment boss bar intact, and controls clickable at ${vp.width}px`, async ({ page }) => {
        await page.setViewportSize(vp);
        await page.goto('/fixtures/game-ui/encounter-hud.html');
        await page.evaluate(() => document.fonts.ready);

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth
        );
        expect(overflow).toBeLessThanOrEqual(1);

        // Verify all 5 segments align on a single horizontal row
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

        // Verify interactive HUD controls work without clipping
        await page.locator('#btn-strike').click();
        await expect(page.locator('#boss-pct')).toHaveText('80%');
        await page.locator('#btn-alert').click();
        await expect(page.locator('#hud-alert')).toBeVisible();
        await page.locator('#btn-scale').click();
        await expect(page.locator('body')).toHaveClass(/large-hud/);
      });
    }
  });
});
