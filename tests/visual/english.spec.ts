import { test } from "@playwright/test";

import { expectScreen } from "./compare";
import { openPage, scrollTo } from "./helpers";
import { ENGLISH_PAGES, screenshotName } from "./pages";

for (const path of ENGLISH_PAGES) {
  test(`English ${path}`, async ({ page }, testInfo) => {
    const name = screenshotName(path).replace(/\.png$/, "");
    const steady = await openPage(page, path);

    // The whole page as it stands at the top: catches any change in height
    // or layout.
    await expectScreen(page, testInfo, `${name}/full`, { fullPage: true });

    // Screen by screen, so pinned sections and anything that changes as it
    // scrolls is compared too.
    const viewport = page.viewportSize()!.height;
    const height = await page.evaluate(
      () => document.documentElement.scrollHeight,
    );
    const step = viewport - 120;
    for (let i = 0, y = 0; ; i++, y += step) {
      await scrollTo(page, y);
      await steady(1_000);
      await expectScreen(
        page,
        testInfo,
        `${name}/${String(i).padStart(2, "0")}`,
      );
      if (y + viewport >= height) break;
    }
  });
}
