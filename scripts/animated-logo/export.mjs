// Bundles <AnimatedLogo> and <AnimatedLogoMonochrome> into one standalone
// .tsx file each, to send or use in another React project: the engine, the
// player, the component and the shapes, importing nothing but React.
//
//   npm run logo:export -- <dir>
//
// Run it after `npm run logo:build` or any change in components/AnimatedLogo.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "../..");
const SRC = path.join(REPO, "components", "AnimatedLogo");
const OUT = process.argv[2] && path.resolve(process.argv[2]);
if (!OUT) {
  console.error("usage: npm run logo:export -- <dir>");
  process.exit(1);
}

const read = (file) => fs.readFileSync(path.join(SRC, file), "utf8");
/** Drop a module's leading doc comment: the bundle has one header. */
const withoutHeader = (src) => src.replace(/^\s*\/\*\*[\s\S]*?\*\/\s*/, "");
/** Everything after a module's import block. */
const afterImports = (src, lastImport) => {
  const i = src.indexOf(lastImport);
  if (i < 0) throw new Error(`missing: ${lastImport}`);
  return src.slice(i + lastImport.length).trimStart();
};

let engine = withoutHeader(read("engine.ts"));
for (const name of ["pathAt", "lightAt", "frameAt"])
  engine = engine.replace(`export function ${name}(`, `function ${name}(`);
engine = engine.replace("export const isMoving", "const isMoving");

const player = withoutHeader(read("player.ts")).replace(
  "export function createPlayer(",
  "function createPlayer(",
);

const door = afterImports(
  read("DoorLogo.tsx"),
  'import { useMediaQuery } from "@/hooks/useMediaQuery";',
)
  .replace(
    'useMediaQuery("(prefers-reduced-motion: reduce)")',
    "usePrefersReducedMotion()",
  )
  .replace("export function DoorLogo(", "function DoorLogo(");
if (door.includes("useMediaQuery") || door.includes("export function DoorLogo"))
  throw new Error("DoorLogo.tsx changed shape; update export.mjs");

const reducedMotionHook = `/** Whether the visitor asked for less motion (false on the server). */
function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia("(prefers-reduced-motion: reduce)");
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}`;

const LOGOS = [
  {
    component: "AnimatedLogo",
    data: "frames-color.ts",
    name: "colorLogo",
    about:
      "The full-color Hyper logo with its door opening, for dark backgrounds.",
  },
  {
    component: "AnimatedLogoMonochrome",
    data: "frames-monochrome.ts",
    name: "monochromeLogo",
    about:
      "The monochrome Hyper logo (outlined, black light) with its door opening, for light backgrounds.",
  },
];

fs.mkdirSync(OUT, { recursive: true });
const written = [];
for (const { component, data, name, about } of LOGOS) {
  const shapes = afterImports(
    read(data),
    'import type { LogoAnimationData } from "./engine";',
  ).replace(`export const ${name}:`, `const ${name}:`);
  const file = path.join(OUT, `${component}.tsx`);
  fs.writeFileSync(
    file,
    `"use client";

/**
 * ${component}: ${about}
 *
 * The H stays still, the door swings open on its hinge and the light comes
 * out of the doorway until the frame is the Hyper logo. One self-contained
 * file: it needs only React (19 for the ref handle; the rest works on 18).
 *
 *   <${component} className="w-80" />                  plays when in view
 *   <${component} play="mount" duration={3} loop />    on load, slower, looping
 *   <${component} open={hovered} />                    opens/closes as you drive it
 *   <${component} progress={0.5} />                    one moment, for scroll effects
 *
 * Props (all optional; the defaults are the approved animation):
 *   play           "mount" | "visible" (default) | "manual"
 *   hold           seconds the door stays closed (0.4)
 *   duration       seconds the door takes to open (2.4)
 *   delay          seconds before starting (0)
 *   easing         "sine" (approved) | "linear" | "cubic" | "quart" | "expo",
 *                  or a function of time (0-1) to progress (0-1)
 *   loop           true, or a number of extra plays; loopDelay seconds between (1.5)
 *   replayOnHover  close and open again when the pointer moves onto it
 *   open           true opens from wherever it is, false closes it backwards
 *                  (e.g. on hover, as on the Hyper contact page)
 *   progress       show one moment, 0 (closed) to 1 (the logo), instead of playing
 *   colors         { light, door, knob, h, outline }: recolor any part
 *   title          accessible name ("Hyper"); className, style
 *   onComplete     called each time the door finishes opening
 *   ref            { replay(), pause(), resume(), seek(progress) }
 *
 * Visitors who turn off motion see the logo itself. Size it with className
 * or style (it fills its width).
 *
 * Generated by the Hyper landing site's scripts/animated-logo/export.mjs
 * from components/AnimatedLogo; the shapes at the end are data.
 */

import {
  type CSSProperties,
  type Ref,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

// ---------------------------------------------------------------- engine

${engine.trim()}

// ---------------------------------------------------------------- player

${player.trim()}

// ---------------------------------------------------------------- component

${reducedMotionHook}

${door.trim()}

// ---------------------------------------------------------------- the logo

/**
 * ${about}
 * Size it with \`className\` (it fills its width). All props are optional.
 */
export function ${component}(props: AnimatedLogoProps) {
  return <DoorLogo {...props} data={${name}} />;
}

// ---------------------------------------------------------------- shapes

// The moving shapes at evenly spaced moments of the opening.
${shapes.trim()}
`,
  );
  written.push(file);
}

execFileSync(
  path.join(REPO, "node_modules", ".bin", "prettier"),
  ["--write", ...written],
  { stdio: "ignore" },
);
console.log(`wrote ${written.join(", ")}`);
