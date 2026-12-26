import { defineConfig, devices } from "@playwright/test";

// End-to-end tests (`npm run e2e`): a real browser against a production build.
// By default Playwright builds the site and serves it on port 3100 with the mail
// transport stubbed, so no test sends a real e-mail and the message limits of the
// contact form start from zero. E2E_BASE_URL points the tests at a server that is
// already running instead (it must run with MAIL_TRANSPORT=json).
const PORT = 3100;
const externalServer = process.env.E2E_BASE_URL;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  // four browsers at once load the machine: a page may need more than the default 5 s
  expect: { timeout: 15_000 },
  use: {
    baseURL: externalServer ?? `http://localhost:${PORT}`,
    locale: "pl-PL",
    // entrance animations and the logo strips stand still: what a test sees does
    // not depend on when it looks
    reducedMotion: "reduce",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
    { name: "mobile-safari", use: { ...devices["iPhone 14"] } },
  ],
  webServer: externalServer
    ? undefined
    : {
        command: `npx next build && npx next start -p ${PORT}`,
        url: `http://localhost:${PORT}`,
        // a server left over from another run has used-up message limits
        reuseExistingServer: false,
        timeout: 300_000,
        env: { MAIL_TRANSPORT: "json" },
      },
});
