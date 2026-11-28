import { test, expect } from '@playwright/test';

const pages = ['/', '/bar/', '/drinks/', '/events/', '/events/silvester/', '/galerie/', '/location/', '/team/', '/impressum/', '/datenschutz/',
  '/en/', '/en/bar/', '/en/drinks/', '/en/events/', '/en/gallery/', '/en/location/', '/en/team/', '/en/imprint/', '/en/privacy/'];

test('every page responds 200', async ({ request }) => {
  for (const p of pages) expect((await request.get(p)).status(), p).toBe(200);
});

test('main nav has exactly five links', async ({ page }) => {
  for (const p of ['/', '/en/']) {
    await page.goto(p);
    await expect(page.locator('header nav[aria-label] a')).toHaveCount(5);
  }
});

test('language switch keeps you on the same page', async ({ page }) => {
  await page.goto('/drinks/');
  await page.click('header a[hreflang="en"]');
  await expect(page).toHaveURL(/\/en\/drinks\/$/);
  await page.click('header a[hreflang="de"]');
  await expect(page).toHaveURL(/\/drinks\/$/);
  await page.goto('/galerie/');
  await page.click('header a[hreflang="en"]');
  await expect(page).toHaveURL(/\/en\/gallery\/$/);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('home still shows hours, address and route links', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('table.hours').first()).toBeVisible();
    await expect(page.locator('#arrival address')).toContainText('Im Klapperhof 22-24');
    await expect(page.locator('#arrival a[href*="google.com/maps"]')).toBeVisible();
    await expect(page.locator('#arrival a[href*="maps.apple.com"]')).toBeVisible();
    await expect(page.locator('.status')).toContainText('17:00');
  });
  test('drinks page lists every group', async ({ page }) => {
    await page.goto('/drinks/');
    for (const g of ['Jungle', 'Urban', 'Epic Nights and Early Mornings', 'Monkey See, Monkey Do'])
      await expect(page.getByRole('heading', { name: g, exact: true })).toBeVisible();
  });
});

test('layout holds when remote images fail', async ({ page }) => {
  const measure = async () => page.$$eval('main > section, main > div > section', (els) => els.map((e) => Math.round(e.getBoundingClientRect().height)));
  await page.goto('/');
  const normal = await measure();
  await page.route(/monkeybarkoeln\.de|flockler\.com|25hours-hotels\.com/, (r) => r.abort());
  await page.reload();
  const broken = await measure();
  normal.forEach((h, i) => expect(Math.abs(h - broken[i])).toBeLessThanOrEqual(4));
  const zero = await page.$$eval('main img', (imgs) => imgs.filter((i) => i.getBoundingClientRect().height < 20 && getComputedStyle(i).display !== 'none').length);
  expect(zero).toBe(0);
});

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });
  test('nothing animates', async ({ page }) => {
    await page.goto('/');
    await page.mouse.wheel(0, 3000);
    await page.waitForTimeout(300);
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  });
});

test.describe('mobile', () => {
  test.use({ viewport: { width: 390, height: 844 } });
  test('bottom bar is visible with large tap targets', async ({ page }) => {
    await page.goto('/');
    const links = page.locator('.mobilebar a');
    await expect(links).toHaveCount(2);
    for (const box of await links.evaluateAll((as) => as.map((a) => a.getBoundingClientRect().height))) expect(box).toBeGreaterThanOrEqual(48);
  });
});

test('drinks tabs work with the keyboard', async ({ page }) => {
  await page.goto('/drinks/');
  const first = page.getByRole('tab', { name: 'Jungle' });
  await first.focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'Urban' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tabpanel')).toContainText('Watermelon Ape');
  await expect(page).toHaveURL(/#urban$/);
});

test('view toggle switches the skyline', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Richtung Colonius' }).click();
  await expect(page.locator('#view')).toHaveAttribute('data-facing', 'colonius');
});

test('gallery lightbox opens, steps and returns focus', async ({ page }) => {
  await page.goto('/galerie/');
  const thumb = page.locator('.grid a').nth(1);
  await expect(thumb).toHaveAttribute('href', /flockler|monkeybarkoeln|25hours-hotels/);
  await thumb.click();
  await expect(page.locator('dialog.lb')).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('dialog.lb figcaption')).toContainText('3 von');
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog.lb')).toBeHidden();
  await expect(thumb).toBeFocused();
});

for (const vp of [{ width: 1280, height: 720 }, { width: 390, height: 844 }])
test(`deep link to a drinks group lands on that group (${vp.width}px)`, async ({ page }) => {
  await page.setViewportSize(vp);
  await page.goto('/drinks/#epic-nights');
  await page.waitForTimeout(500);
  await expect(page.getByRole('tab', { name: 'Epic Nights and Early Mornings' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tabpanel').getByRole('heading', { name: 'Epic Nights and Early Mornings' })).toBeInViewport();
});

test('tap targets in footer and drinks teaser are at least 48px', async ({ page }) => {
  await page.goto('/');
  const hs = await page.$$eval('.site-footer .links a, #drinks .groups a', (as) => as.map((a) => a.getBoundingClientRect().height));
  for (const h of hs) expect(h).toBeGreaterThanOrEqual(48);
});

test('tapping the glass stirs it even when the bar is closed', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => (document.documentElement.dataset.status = 'closed-today'));
  await page.getByRole('button', { name: 'Glas umrühren' }).click();
  await expect(page.locator('[data-stir]')).toHaveAttribute('data-moving', 'true');
});

test.describe('reduced motion glass', () => {
  test.use({ reducedMotion: 'reduce' });
  test('the glass never moves', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => (document.documentElement.dataset.status = 'open'));
    await page.getByRole('button', { name: 'Glas umrühren' }).click();
    await page.waitForTimeout(600);
    expect(await page.locator('[data-stir]').getAttribute('data-moving')).not.toBe('true');
  });
});
