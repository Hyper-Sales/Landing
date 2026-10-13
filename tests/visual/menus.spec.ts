import { test } from "@playwright/test";

import { expectScreen } from "./compare";
import { openPage } from "./helpers";

// The header's menus only exist while open, so page screenshots never show
// them. Open each one on the homepage and photograph it.

const DESKTOP_MENUS = ["Product", "Solutions", "Developers", "Resources"];

test("English desktop menus", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "1440", "desktop only");
  const steady = await openPage(page, "/");
  for (const label of DESKTOP_MENUS) {
    await page
      .getByRole("navigation")
      .getByRole("button", { name: label, exact: true })
      .click();
    await steady(1_000);
    await expectScreen(page, testInfo, `menus/${label.toLowerCase()}`);
    await page.keyboard.press("Escape");
    await steady(1_000);
  }
});

test("English mobile menu", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "390", "phone only");
  // Tall enough for the longest open section to fit on screen.
  await page.setViewportSize({ width: 390, height: 1400 });
  const steady = await openPage(page, "/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await steady(2_000);
  await expectScreen(page, testInfo, "menus/mobile");

  // Each section, opened in turn (the desktop menu is hidden at this width).
  for (const label of DESKTOP_MENUS) {
    await page.getByRole("button", { name: label, exact: true }).click();
    await steady(1_000);
    await expectScreen(page, testInfo, `menus/mobile-${label.toLowerCase()}`);
  }
});
