import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright Configuration for Flipkart E-commerce Test Automation
 * 
 * This configuration sets up comprehensive test execution parameters including:
 * - Multiple browser testing (Chromium, Firefox, WebKit)
 * - Mobile device emulation
 * - CI/CD pipeline support
 * - Retry logic and parallel execution
 * - Advanced reporting and artifacts
 * - Timeout and performance settings
 */

// ==================== ENVIRONMENT SETUP ====================
const isCI = process.env.CI === 'true';
const isDev = !isCI;
const baseURL = process.env.BASE_URL || 'https://www.flipkart.com';
const maxWorkers = isCI ? 1 : undefined;
const retryCount = isCI ? 2 : 0;

// ==================== TEST OPTIONS ====================
const testOptions = {
  timeout: 30000,
  expect: {
    timeout: 5000,
  },
};

// ==================== REPORTER CONFIGURATION ====================
const reporters = [
  ['list'],
  ['html', { outputFolder: 'test-results/html-report' }],
  ['json', { outputFile: 'test-results/results.json' }],
  ['junit', { outputFile: 'test-results/junit.xml' }],
];

// ==================== USE OPTIONS ====================
const useOptions = {
  baseURL,
  trace: isCI ? 'on-first-retry' : 'retain-on-failure',
  screenshot: 'only-on-failure',
  video: isCI ? 'retain-on-failure' : 'off',
  navigationTimeout: 30000,
  actionTimeout: 10000,
  acceptDownloads: true,
};

// ==================== EXPORTED CONFIGURATION ====================
export default defineConfig({
  // ==================== DIRECTORIES & PATTERNS ====================
  testDir: './src/tests',
  testMatch: '**/*.spec.ts',
  testIgnore: '**/*.skip.ts',
  outputDir: 'test-results/output',
  snapshotDir: 'test-results/snapshots',

  // ==================== EXECUTION SETTINGS ====================
  fullyParallel: !isCI,
  forbidOnly: isCI,
  retries: retryCount,
  workers: maxWorkers,
  timeout: testOptions.timeout,
  expect: testOptions.expect,

  // ==================== REPORTERS ====================
  reporter: reporters as any,

  // ==================== GLOBAL SETTINGS ====================
  use: useOptions,

  // ==================== BROWSER PROJECTS ====================
  projects: [
    // Desktop Browsers
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        ...useOptions,
        viewport: { width: 1280, height: 720 },
      },
    },
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
        ...useOptions,
        viewport: { width: 1280, height: 720 },
      },
    },
    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
        ...useOptions,
        viewport: { width: 1280, height: 720 },
      },
    },

    // Mobile Browsers
    {
      name: 'Mobile Chrome',
      use: {
        ...devices['Pixel 5'],
        ...useOptions,
      },
    },
    {
      name: 'Mobile Safari',
      use: {
        ...devices['iPhone 12'],
        ...useOptions,
      },
    },

    // Tablet Devices
    {
      name: 'iPad',
      use: {
        ...devices['iPad (gen 7)'],
        ...useOptions,
      },
    },
  ],

  // ==================== WEB SERVER (Optional) ====================
  // Uncomment if testing against a local dev server
  // webServer: {
  //   command: 'npm run dev',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !isCI,
  //   stdout: 'pipe',
  //   stderr: 'pipe',
  //   timeout: 120000,
  // },
});
