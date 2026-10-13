import type { Page } from "@playwright/test";

// The clock is paused before the page loads and then moved by hand, so
// every typing line, deck slide and counter is in the same spot on every
// run.
const START = new Date("2026-10-01T09:00:00Z");

// Masked: WebGL and video frames, which differ from run to run on their
// own; the live demo's shimmering "Agent is waiting…" line, which starts
// whenever the demo finishes loading; and the website widget hero's page
// chips, which light up when their line's real-time animation ends.
export const mask = (page: Page) => [
  page.locator(
    'canvas, video, [style*="--spread"], button.font-mono[tabindex="-1"]',
  ),
];

/** Animations that run on the browser's own timeline rather than the page
 *  clock (SVG <animate>, CSS and Web Animations): finished ones jump to
 *  their end, endless ones stop at their start. */
export async function freezeAnimations(page: Page) {
  await page.evaluate(() => {
    for (const svg of document.querySelectorAll("svg")) {
      svg.pauseAnimations();
      svg.setCurrentTime(0);
    }
    for (const animation of document.getAnimations()) {
      const end = animation.effect?.getComputedTiming().endTime;
      if (end === Infinity) {
        animation.pause();
        animation.currentTime = 0;
      } else {
        animation.finish();
      }
    }
  });
}

/**
 * Reports every observed element as on screen, straight away. Sections that
 * reveal, hide or start playing as they scroll in and out would otherwise
 * depend on when the browser happened to report them, which differs from
 * run to run at the edges of the screen. Runs in the page before its code.
 */
function everythingOnScreen() {
  class OnScreenObserver {
    private elements = new Set<Element>();
    constructor(
      private callback: IntersectionObserverCallback,
      private options: IntersectionObserverInit = {},
    ) {}
    get root() {
      return this.options.root ?? null;
    }
    get rootMargin() {
      return this.options.rootMargin ?? "0px";
    }
    get thresholds() {
      const t = this.options.threshold ?? 0;
      return Array.isArray(t) ? t : [t];
    }
    observe(target: Element) {
      this.elements.add(target);
      Promise.resolve().then(() => {
        if (!this.elements.has(target)) return;
        const box = target.getBoundingClientRect();
        this.callback(
          [
            {
              target,
              isIntersecting: true,
              intersectionRatio: 1,
              boundingClientRect: box,
              intersectionRect: box,
              rootBounds: null,
              time: performance.now(),
            },
          ],
          this as unknown as IntersectionObserver,
        );
      });
    }
    unobserve(target: Element) {
      this.elements.delete(target);
    }
    disconnect() {
      this.elements.clear();
    }
    takeRecords() {
      return [];
    }
  }
  window.IntersectionObserver =
    OnScreenObserver as unknown as typeof IntersectionObserver;
}

/** Waits until no request has been in flight for a moment. Polled from
 *  here: the page's own timers are paused. */
function trackNetwork(page: Page) {
  let inFlight = 0;
  let lastChange = Date.now();
  const change = (by: number) => {
    inFlight += by;
    lastChange = Date.now();
  };
  page.on("request", () => change(1));
  page.on("requestfinished", () => change(-1));
  page.on("requestfailed", () => change(-1));
  return async function quiet() {
    const deadline = Date.now() + 10_000;
    while (Date.now() < deadline) {
      if (inFlight <= 0 && Date.now() - lastChange > 300) return;
      await page.waitForTimeout(50);
    }
  };
}

export async function scrollTo(page: Page, top: number) {
  await page.evaluate((y) => window.scrollTo(0, y), top);
  // Let scroll events, intersection observers and lazy images see the new
  // position (they arrive on the browser's own frames, not the page clock).
  await page.waitForTimeout(150);
}

/** Moves the page clock on, twice, so effects that a late scroll or
 *  intersection event started still finish before the screenshot. */
async function settle(page: Page, ms: number) {
  await page.clock.runFor(ms);
  await page.waitForTimeout(150);
  await page.clock.runFor(ms);
}

/**
 * Opens a page on the paused clock, scrolls it once so lazy images load,
 * and returns `steady(ms)`, which moves the clock on and waits until the
 * page is still enough to photograph.
 */
export async function openPage(page: Page, path: string) {
  const quiet = trackNetwork(page);
  await page.addInitScript(everythingOnScreen);
  await page.clock.install({ time: START });
  await page.clock.pauseAt(START);
  await page.goto(path, { waitUntil: "load" });
  // The footer's language link is the one thing Hebrew adds to English
  // pages; hidden (its space kept) so the rest is still compared exactly.
  await page.addStyleTag({
    content: "[data-language-switcher] { visibility: hidden !important; }",
  });
  await page.evaluate(() => document.fonts.ready);

  const steady = async (ms: number) => {
    await settle(page, ms);
    await quiet();
    // Some animations (CSS, and Motion's hardware-accelerated ones) run on
    // the browser's own clock, not the page's: give them real time to end.
    await page.waitForTimeout(700);
    await freezeAnimations(page);
  };

  const viewport = page.viewportSize()!.height;
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < height; y += viewport * 0.75) await scrollTo(page, y);
  await scrollTo(page, 0);
  await quiet();
  await steady(4_000);
  return steady;
}
