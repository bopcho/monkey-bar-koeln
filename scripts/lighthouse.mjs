// Usage: node scripts/lighthouse.mjs <url...>  (mobile, needs a running preview)
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
const chrome = await chromeLauncher.launch({ chromePath: '/usr/bin/google-chrome', chromeFlags: ['--headless=new', '--no-sandbox'] });
for (const url of process.argv.slice(2)) {
  const r = await lighthouse(url, { port: chrome.port, output: 'json', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'] });
  const c = r.lhr.categories;
  console.log(url, Object.fromEntries(Object.entries(c).map(([k, v]) => [k, Math.round(v.score * 100)])));
  const fails = Object.values(r.lhr.audits).filter((a) => a.score !== null && a.score < 0.9 && a.scoreDisplayMode !== 'informative' && a.scoreDisplayMode !== 'manual' && a.scoreDisplayMode !== 'notApplicable');
  for (const a of fails.slice(0, 12)) console.log('  -', a.id, a.score, a.displayValue ?? '');
}
await chrome.kill();
