import { defineConfig } from "@playwright/test";
import { loadEnvConfig } from "@next/env";

// Use the same public contact settings as the Next.js build.
loadEnvConfig(process.cwd());
const baseURL = "http://127.0.0.1:3210";
export default defineConfig({
  testDir: "./tests",
  timeout: 55000,
  workers: 2,
  reporter: "line",
  use: {
    baseURL,
    channel: process.env.BROWSER_CHANNEL || "chrome",
    actionTimeout: 7500,
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1366, height: 768 } } },
    {
      name: "phone",
      use: {
        viewport: { width: 390, height: 844 },
        hasTouch: true,
        isMobile: true,
        reducedMotion: "reduce",
      },
    },
  ],
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 3210",
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 90000,
  },
});
