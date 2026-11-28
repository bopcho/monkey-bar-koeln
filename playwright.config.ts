import { defineConfig } from '@playwright/test';
import { existsSync } from 'node:fs';

// Use a system Chrome if CHROME_PATH is set (CI/sandbox); otherwise Playwright's own browser
// (run `npx playwright install chromium` once).
const chrome = process.env.CHROME_PATH ?? (existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined);

export default defineConfig({
  testDir: 'tests/e2e',
  use: { baseURL: 'http://localhost:4322', ...(chrome ? { launchOptions: { executablePath: chrome } } : {}) },
  webServer: { command: 'npx astro build && npx astro preview --port 4322', port: 4322, reuseExistingServer: true },
  reporter: 'line',
});
