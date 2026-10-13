import { defineConfig } from "@playwright/test";

/**
 * Visual safety net for the Hebrew work: full-page screenshots of every
 * English page at a phone and a desktop width, compared pixel for pixel.
 *
 *   npm run build && npm run start -- -p 3100
 *   npx playwright test --update-snapshots   # record the baseline
 *   npx playwright test                      # compare against it
 *
 * The screenshots are kept out of git (`tests/visual/__screenshots__`).
 */
export default defineConfig({
  testDir: "tests/visual",
  snapshotPathTemplate: "{testDir}/__screenshots__/{projectName}/{arg}{ext}",
  outputDir: "tests/visual/__results__",
  fullyParallel: true,
  // A real change shows on every try; a retry only absorbs the odd
  // anti-aliased edge of something that was still settling.
  retries: 2,
  workers: 4,
  timeout: 300_000,
  reporter: [["list"]],
  expect: {
    timeout: 30_000,
    toHaveScreenshot: {
      threshold: 0,
      maxDiffPixels: 0,
      animations: "disabled",
      caret: "hide",
      scale: "css",
    },
  },
  use: {
    baseURL: process.env.VISUAL_BASE_URL ?? "http://localhost:3100",
    colorScheme: "light",
    locale: "en-US",
    timezoneId: "UTC",
    deviceScaleFactor: 1,
  },
  projects: [
    { name: "390", use: { viewport: { width: 390, height: 844 } } },
    { name: "1440", use: { viewport: { width: 1440, height: 900 } } },
  ],
});
