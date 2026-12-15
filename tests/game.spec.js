const { test, expect } = require('@playwright/test');
test('starts with 5 shots and no crates down', async ({ page }) => {
  await page.goto('/'); await page.waitForFunction(() => window.__game);
  await page.click('#go');
  expect(await page.evaluate(() => window.__game.shots)).toBe(5);
  expect(await page.evaluate(() => window.__game.down)).toBe(0);
});
test('a shot uses ammo and topples crates', async ({ page }) => {
  await page.goto('/'); await page.waitForFunction(() => window.__game);
  await page.click('#go');
  const v = page.viewportSize();
  await page.mouse.click(v.width / 2, v.height * 0.55);
  expect(await page.evaluate(() => window.__game.shots)).toBe(4);
  await page.waitForTimeout(3000);
  expect(await page.evaluate(() => window.__game.down)).toBeGreaterThan(0);
});
