import fs from "node:fs";
import path from "node:path";

import { expect, type Page, type TestInfo } from "@playwright/test";
import { PNG } from "pngjs";

import { mask } from "./helpers";

/**
 * Compares a screenshot with the recorded baseline, pixel for pixel.
 *
 * A few screens settle into one of two or three states that differ by a few
 * anti-aliased pixels between identical runs, so a screen may have more than
 * one recorded state (`name.png`, `name.2.png`, …); it passes when it
 * matches any of them exactly.
 *
 *   VISUAL=record  npx playwright test   # record the baseline from scratch
 *   VISUAL=add     npx playwright test   # add any new steady states seen
 *   npx playwright test                  # compare
 */
const MODE = process.env.VISUAL ?? "compare";
const ROOT = path.join(__dirname, "__screenshots__");

function recordedStates(base: string) {
  const states: string[] = [];
  if (fs.existsSync(`${base}.png`)) states.push(`${base}.png`);
  for (let i = 2; fs.existsSync(`${base}.${i}.png`); i++)
    states.push(`${base}.${i}.png`);
  return states;
}

/** Red where two images differ, over a faded copy of the expected one. */
function diffImage(expected: Buffer, actual: Buffer) {
  const a = PNG.sync.read(expected);
  const b = PNG.sync.read(actual);
  const width = Math.max(a.width, b.width);
  const height = Math.max(a.height, b.height);
  const out = new PNG({ width, height });
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const o = (y * width + x) * 4;
      const inA = x < a.width && y < a.height;
      const inB = x < b.width && y < b.height;
      const ia = (y * a.width + x) * 4;
      const ib = (y * b.width + x) * 4;
      const same =
        inA &&
        inB &&
        a.data[ia] === b.data[ib] &&
        a.data[ia + 1] === b.data[ib + 1] &&
        a.data[ia + 2] === b.data[ib + 2];
      if (same) {
        const grey = 255 - (255 - a.data[ia + 1]) * 0.2;
        out.data[o] = out.data[o + 1] = out.data[o + 2] = grey;
      } else {
        out.data[o] = 255;
        out.data[o + 1] = out.data[o + 2] = 0;
      }
      out.data[o + 3] = 255;
    }
  }
  return PNG.sync.write(out);
}

export async function expectScreen(
  page: Page,
  testInfo: TestInfo,
  name: string,
  options: { fullPage?: boolean } = {},
) {
  const shoot = () =>
    page.screenshot({
      ...options,
      animations: "disabled",
      caret: "hide",
      scale: "css",
      mask: mask(page),
    });

  // Two identical shots in a row, so nothing was still moving.
  let image = await shoot();
  for (let i = 0; i < 5; i++) {
    const next = await shoot();
    if (next.equals(image)) break;
    image = next;
    await page.waitForTimeout(100);
  }

  const base = path.join(ROOT, testInfo.project.name, name);
  const states = recordedStates(base);

  if (MODE === "record" || states.length === 0) {
    fs.mkdirSync(path.dirname(base), { recursive: true });
    for (const state of states) fs.rmSync(state);
    fs.writeFileSync(`${base}.png`, image);
    return;
  }

  if (states.some((state) => fs.readFileSync(state).equals(image))) return;

  if (MODE === "add") {
    fs.writeFileSync(`${base}.${states.length + 1}.png`, image);
    return;
  }

  const file = name.replaceAll("/", "-");
  fs.writeFileSync(testInfo.outputPath(`${file}-actual.png`), image);
  fs.writeFileSync(
    testInfo.outputPath(`${file}-diff.png`),
    diffImage(fs.readFileSync(states[0]), image),
  );
  expect
    .soft(false, `${testInfo.project.name}/${name} differs from its baseline`)
    .toBe(true);
}
