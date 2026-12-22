import { defineConfig, devices } from "@playwright/test";

const baseURL = "http://127.0.0.1:3100";

export default defineConfig({
  testDir: "./e2e",
  globalSetup: "./e2e/global-setup.ts",
  fullyParallel: true,
  // One retry in CI, so a failure records a trace. Playwright reports a pass on
  // retry as "flaky".
  retries: process.env.CI ? 1 : 0,
  use: {
    baseURL,
    trace: "on-first-retry",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
  ],
  webServer: {
    // CI builds first (see .github/workflows/ci.yml) and tests the production
    // server, so what ships is what is tested. Local runs use the dev server.
    command: process.env.CI
      ? "npm run start -- --hostname 127.0.0.1 --port 3100"
      : "npm run dev -- --hostname 127.0.0.1 --port 3100",
    url: baseURL,
    // Prints the server's own startup log, so CI output shows which server ran.
    stdout: "pipe",
    reuseExistingServer: !process.env.CI,
  },
});
