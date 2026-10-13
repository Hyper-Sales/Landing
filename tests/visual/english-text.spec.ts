import { expect, test } from "@playwright/test";

import { ENGLISH_PAGES, screenshotName } from "./pages";

// Everything a screenshot can't show: the head (title, description, share
// tags, canonical and alternate links, structured data), text that is
// hidden until opened (menus, tabs, answers), and alt, aria and title
// attributes. Read from the server's HTML with scripts off, so it is the
// same on every run.
test.use({ javaScriptEnabled: false });

for (const path of ENGLISH_PAGES) {
  test(`English text ${path}`, async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "1440", "the HTML is the same");
    await page.goto(path, { waitUntil: "load" });

    const snapshot = await page.evaluate(() => {
      const squash = (s: string | null) =>
        (s ?? "").replace(/\s+/g, " ").trim();

      const head = [
        `html lang=${document.documentElement.lang} dir=${document.documentElement.dir}`,
        `title: ${document.title}`,
        ...Array.from(
          document.head.querySelectorAll("meta[name], meta[property]"),
        ).map(
          (m) =>
            `meta ${m.getAttribute("name") ?? m.getAttribute("property")}: ${m.getAttribute("content")}`,
        ),
        ...Array.from(
          document.querySelectorAll("link[rel=canonical], link[rel=alternate]"),
        ).map(
          (l) =>
            `link ${l.getAttribute("rel")} ${l.getAttribute("hreflang") ?? ""} ${l.getAttribute("href")}`,
        ),
        ...Array.from(
          document.querySelectorAll('script[type="application/ld+json"]'),
        ).map((s) => `ld+json: ${squash(s.textContent)}`),
      ];

      const attributes = Array.from(
        document.body.querySelectorAll(
          "[alt], [aria-label], [title], [placeholder]",
        ),
      ).flatMap((el) =>
        ["alt", "aria-label", "title", "placeholder"]
          .filter((a) => el.hasAttribute(a))
          .map(
            (a) =>
              `${el.tagName.toLowerCase()} ${a}: ${squash(el.getAttribute(a))}`,
          ),
      );

      // A plain walk: TreeWalker filters can't run with scripts off.
      const text: string[] = [];
      const skip = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE"]);
      const walk = (node: Node) => {
        for (const child of Array.from(node.childNodes)) {
          if (child.nodeType === Node.TEXT_NODE) {
            const t = squash(child.textContent);
            if (t) text.push(t);
          } else if (child instanceof Element && !skip.has(child.tagName)) {
            walk(child);
          }
        }
      };
      walk(document.body);

      return [
        "## head",
        ...head,
        "## attributes",
        ...attributes,
        "## text",
        ...text,
      ].join("\n");
    });

    expect(snapshot).toMatchSnapshot(
      screenshotName(path).replace(/\.png$/, ".txt"),
    );
  });
}
