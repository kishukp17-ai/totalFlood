require("dotenv").config();
import { defineConfig, devices } from "@playwright/test";
/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: "./tests/",  
  testIgnore: [
      "*tests/performance/**/*.spec.ts",
      // Exclude all tests inside these UI subfolders
      "functional/ui/floodMaintenance/**",
      "functional/ui/floodMars/**",
    ],
  timeout: 60 * 1000 * 5,
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  //workers: process.env.CI ? 1 : 1,
  workers: 1,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ["@lereta/pw-console-reporter"],
    ["@lereta/pw-datadog-reporter"],
    ["@lereta/pw-powerbi-reporter"],
    ["junit", { outputFile: "test-results/functional-junit-results.xml" }],    
    ["html", { outputFolder: "playwright-report", open: "never" }],

  ],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    headless: false,
    screenshot: "on",
    video: "on",
    navigationTimeout: 30000,
    launchOptions: {
      slowMo: 1000,
    },
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: "on-first-retry",
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: "flood",
      use: {
        ...devices["Desktop Chrome"],
        // viewport: { width: 1920, height: 1080 },
      },
    },
    // {
    //   name: "chrome:latest:Windows 11@lambdatest",
    //   use: {
    //     viewport: { width: 1280, height: 720 },
    //   },
    // },
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://127.0.0.1:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
