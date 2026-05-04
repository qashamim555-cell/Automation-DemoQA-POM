import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  timeout: 30000,

  expect: {
    timeout: 10000,
  },

  // 🔥 SAFE (no process.env → no TS error)
  retries: 1,
  workers: 1,

  use: {
    headless: true,
    actionTimeout: 15000,
    navigationTimeout: 30000,
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});