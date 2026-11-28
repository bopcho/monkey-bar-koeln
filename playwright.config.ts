import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: 'tests/e2e',
  use: { baseURL: 'http://localhost:4322', launchOptions: { executablePath: '/usr/bin/google-chrome' } },
  webServer: { command: 'npx astro preview --port 4322', port: 4322, reuseExistingServer: true },
  reporter: 'line',
});
