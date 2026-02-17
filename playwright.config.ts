import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

/**
 * ========================================
 * Mazaady Playwright Configuration
 * ========================================
 *
 * This config supports multiple environments via .env files.
 * Usage:
 *   - Default:  npx playwright test
 *   - Staging:  ENV=staging npx playwright test
 *
 * Features:
 *   - Multi-browser support (Chromium, Firefox, WebKit)
 *   - Automatic screenshots/video/trace on failure
 *   - Configurable timeouts and retries
 *   - CI/CD optimized settings
 */

// Load environment-specific .env file
const ENV = process.env.ENV || '';
const envFile = ENV ? `.env.${ENV}` : '.env';
dotenv.config({ path: path.resolve(__dirname, envFile) });

export default defineConfig({
  /* ── Test Directory ─────────────────────────────────── */
  testDir: './tests',

  /* ── Parallel Execution ─────────────────────────────── */
  fullyParallel: true,

  /* ── CI Settings ────────────────────────────────────── */
  forbidOnly: !!process.env.CI,

  /* ── Retries ────────────────────────────────────────── */
  retries: process.env.CI ? 2 : parseInt(process.env.MAX_RETRIES || '0'),

  /* ── Workers ────────────────────────────────────────── */
  workers: process.env.CI ? 2 : undefined,

  /* ── Reporter ───────────────────────────────────────── */
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ...(process.env.CI ? [['junit', { outputFile: 'test-results/junit-results.xml' }] as const] : []),
  ],

  /* ── Global Settings ────────────────────────────────── */
  use: {
    /* Base URL — all page.goto('/path') calls resolve relative to this */
    baseURL: process.env.BASE_URL || 'https://staging.mazaady.com/en',

    /* Timeouts */
    actionTimeout: parseInt(process.env.DEFAULT_TIMEOUT || '30000'),
    navigationTimeout: parseInt(process.env.NAVIGATION_TIMEOUT || '45000'),

    /* Collect trace on first retry */
    trace: 'on-first-retry',

    /* Capture screenshot on failure */
    screenshot: 'only-on-failure',

    /* Record video on failure */
    video: 'on-first-retry',

    /* Extra HTTP headers (e.g., for API testing) */
    extraHTTPHeaders: {
      'Accept-Language': 'en',
    },

    /* Viewport */
    viewport: { width: 1920, height: 1080 },

    /* Ignore HTTPS errors for staging */
    ignoreHTTPSErrors: true,
  },

  /* ── Expect Settings ────────────────────────────────── */
  expect: {
    timeout: parseInt(process.env.EXPECT_TIMEOUT || '10000'),
  },

  /* ── Browser Projects ───────────────────────────────── */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
   /* {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },*/

    /* ── Mobile Viewports ───────────────────────────── */
    // Uncomment to enable mobile testing
    // {
    //   name: 'mobile-chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'mobile-safari',
    //   use: { ...devices['iPhone 13'] },
    // },
  ],

  /* ── Web Server (optional) ──────────────────────────── */
  // Uncomment if testing a local dev server
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
