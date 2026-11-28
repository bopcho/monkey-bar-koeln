// Usage: node scripts/shots.mjs <outDir> <path...>  (needs `astro preview` on :4321)
import { chromium } from '@playwright/test';
const [out = 'shots', ...paths] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const sizes = { m: { width: 390, height: 844 }, d: { width: 1440, height: 900 } };
for (const p of paths.length ? paths : ['/']) {
  for (const [k, vp] of Object.entries(sizes)) {
    const page = await browser.newPage({ viewport: vp });
    await page.goto('http://localhost:4321' + p, { waitUntil: 'networkidle' }).catch(() => {});
    await page.waitForTimeout(400);
    const name = p.replace(/\//g, '_') || '_';
    await page.screenshot({ path: `${out}/${name}${k}.png`, fullPage: true });
    await page.close();
  }
}
await browser.close();
