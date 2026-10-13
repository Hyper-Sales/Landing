"use client";

import { FileText } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useId, useRef, useState } from "react";

import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { cn } from "@/lib/utils";

import type { ReactNode, RefObject } from "react";

/**
 * The /product/website-widget hero, after attio.com/platform/web-agent (read
 * from their code, 2026-10-10), in Hyper's colours. One widget, live on every
 * page: lines shoot from the "Website widget" pill along a grid to the pages
 * of the made-up insurance site in WidgetBrowser, light each page as they
 * reach it, then race back. After that a page sends a pulse into the widget
 * every few seconds, or when it's hovered.
 *
 * Attio's numbers throughout: its timeline, its ten spots (in grid cells from
 * the pill) and its trails of stacked dashes. Its opening too (owner's call,
 * 2026-10-10): the pill waits mid-hero while the lines run, then at 3.95 s
 * flies up to its place in 700 ms as the scene rises one grid cell, and the
 * headline, text and buttons fade in after it. The copy's fade is CSS from
 * the first paint, so it shows even if the script never runs, and the scene
 * keeps time with it. One change: the grid lines up with the pill rather
 * than the pill with the grid, so the text never moves.
 *
 * No shadcn component does this: Magic UI's Animated Beam, the closest,
 * curves between two boxes and loops forever. The decoration is drawn only in
 * the browser, once measured, and hidden from screen readers. Reduced motion
 * shows the finished picture; pulses wait while the hero is off screen.
 */

type Stage =
  "hidden" | "grid" | "active" | "out" | "back" | "arrive" | "settled";
const STAGES: Stage[] = [
  "hidden",
  "grid",
  "active",
  "out",
  "back",
  "arrive",
  "settled",
];

const IN_OUT_CUBIC = [0.65, 0, 0.35, 1] as const;
const OUT_CUBIC = [0.33, 1, 0.68, 1] as const;
const css = (ease: readonly number[]) => `cubic-bezier(${ease.join(",")})`;

// When a line's head, eased from 0 to 175% of its path, reaches the end.
const HEAD_AT = (2 - Math.cbrt(6 / 7)) / 2;

const BACK_MS = 900;
// Attio's timeline, in ms from the first paint. "settled" is its lift: the
// pill flies up and the scene rises.
const LIFT_AT = 3950;
const LIFT_MS = 700;
const TIMELINE: [Stage, number][] = [
  ["grid", 0],
  ["active", 1050],
  ["out", 1350],
  ["back", 2850],
  ["arrive", 2850 + BACK_MS * HEAD_AT],
  ["settled", LIFT_AT],
];

// The copy fades in as the pill lands, one part every 100 ms, over 1 s on
// Attio's ease-in-out; the headline and text rise 4 px. Delays are
// LIFT_AT + LIFT_MS (4650 ms) onward, counted from the first paint.
const COPY_IN = cn(
  "[&>*]:animate-in [&>*]:fade-in [&>*]:fill-mode-both [&>*]:duration-1000 [&>*]:ease-[cubic-bezier(0.2,0,0,1)]",
  "[&>*:nth-child(-n+2)]:slide-in-from-bottom-1",
  "[&>*:nth-child(1)]:delay-4650 [&>*:nth-child(2)]:delay-4750 [&>*:nth-child(3)]:delay-4850",
  "motion-reduce:[&>*]:animate-none",
);

// Lines run 420 units a second on Attio's 40-unit grid.
const CELLS_PER_SECOND = 10.5;
const MAX_OUT_MS = 1500;

const PULSE_EVERY_MS = 2500;
const PULSE_MS = 1400;
// When a pulse's head, eased from 0 to 130% of its path, reaches the pill.
const PULSE_ARRIVE = 0.67;
const OUTLINE_MS = 1000;
const GLOW_MS = 350;

/** A comet drawn as dashes along a path: the head, then a fading tail. */
type Trail = {
  count: number;
  dash: number;
  spacing: number;
  fade: (index: number) => number;
};
// A line shooting out or back, its tail 75% of the path long.
const LINE: Trail = {
  count: 24,
  dash: 0.0325,
  spacing: 0.75 / 24,
  fade: (i) => 1 - i / 24,
};
const PULSE: Trail = {
  count: 64,
  dash: 0.0047,
  spacing: 0.0045,
  fade: (i) => (1 - i / 64) ** 2,
};
const OUTLINE: Trail = {
  count: 24,
  dash: 0.025,
  spacing: 1 / 48,
  fade: (i) => (1 - i / 24) ** 2,
};

const DOMAIN = "example.com/";

type Spot = {
  page: string;
  /** Grid cells from the pill. */
  dx: number;
  dy: number;
  /** Seconds, as in Attio's scene. */
  delay: number;
  /** Counts rows from the first row clear of the copy, not from the pill. */
  below?: boolean;
};

// Attio's ten spots on wide screens, the widest labels on the inner ones.
const WIDE_SPOTS: Spot[] = [
  { page: "claims", dx: 6, dy: -2, delay: 0.1 },
  { page: "home-insurance", dx: 4, dy: -3, delay: 0.2 },
  { page: "car-insurance", dx: -4, dy: -1, delay: 0.45 },
  { page: "help", dx: -8, dy: -2, delay: 0.3 },
  { page: "pricing", dx: 9, dy: 1, delay: 0.55 },
  { page: "contact", dx: 6, dy: 3, delay: 0.65 },
  { page: "faq", dx: -8, dy: 1, delay: 0.35 },
  { page: "pet-insurance", dx: -5, dy: 4, delay: 0.8 },
  { page: "quote", dx: -8, dy: 6, delay: 0.7 },
  { page: "travel-insurance", dx: 3, dy: 6, delay: 0.15 },
];

// And its four on narrow ones: two above the pill, two below the copy.
const NARROW_SPOTS: Spot[] = [
  { page: "claims", dx: 2, dy: -2, delay: 0.1 },
  { page: "help", dx: -2, dy: -1, delay: 0.3 },
  { page: "pricing", dx: 2, dy: 0, delay: 0.15, below: true },
  { page: "quote", dx: -2, dy: 1, delay: 0.5, below: true },
];

const CHIP_H = 22;
// Geist Mono is 0.6em wide: 6.6 px a letter at 11 px, plus the icon.
const chipWidth = (page: string) => 34 + (DOMAIN.length + page.length) * 6.6;
// Below the fixed site header.
const SAFE_TOP = 88;
// The copy's top padding, which keeps it clear of the header.
const TOP_PAD = 64;
const EDGE = 16;
const PAD = 16;

type Box = { left: number; top: number; right: number; bottom: number };

/**
 * Chips and paths are in the scene's own coordinates: the hero's before the
 * lift, and one cell lower than the hero's after it, once the scene has risen.
 */
type Chip = {
  page: string;
  x: number;
  y: number;
  side: -1 | 1;
  delay: number;
  /** From the waiting pill to the page and back: the opening's lines. */
  intro: string;
  introBack: string;
  outMs: number;
  /** From the pill in its place to the page and back: faint lines, pulses. */
  path: string;
  back: string;
};

type Layout = {
  width: number;
  height: number;
  cell: number;
  cx: number;
  row: number;
  /** How far the scene rises at the lift: one cell, as on Attio. */
  lift: number;
  /** The row the pill waits on, mid-hero, and how far below its place. */
  introRow: number;
  drop: number;
  pill: { width: number; height: number };
  hole: { cx: number; cy: number; rx: number; ry: number };
  chips: Chip[];
};

const overlaps = (a: Box, b: Box) =>
  a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
const grow = (box: Box, by: number): Box => ({
  left: box.left - by,
  top: box.top - by,
  right: box.right + by,
  bottom: box.bottom + by,
});
const leg = (x1: number, y1: number, x2: number, y2: number): Box => ({
  left: Math.min(x1, x2) - 0.5,
  top: Math.min(y1, y2) - 0.5,
  right: Math.max(x1, x2) + 0.5,
  bottom: Math.max(y1, y2) + 0.5,
});

/**
 * Where everything goes, in px from the hero's corner. The grid cell is
 * Attio's (its 40-unit grid scaled to cover the hero) on wide screens, and
 * on narrow ones a size that puts the last column just inside the edge.
 * Each page sits on a grid crossing; its line leaves the pill's side along
 * the pill's row, turns at the first column that keeps it clear of the text,
 * and comes in to the page. A page that won't fit is left out. Pages and
 * paths come back in the scene's coordinates (see Chip).
 */
function measure(
  hero: HTMLElement,
  pillEl: HTMLElement,
  block: HTMLElement,
  copy: HTMLElement,
): Layout {
  const origin = hero.getBoundingClientRect();
  const local = (rect: DOMRect): Box => ({
    left: rect.left - origin.left,
    top: rect.top - origin.top,
    right: rect.right - origin.left,
    bottom: rect.bottom - origin.top,
  });
  const { width, height } = origin;
  const wide = width >= 1024;
  const cell = Math.round(
    wide
      ? 40 * Math.max(width / 1280, height / 480)
      : (width / 2 - 8) / (width < 640 ? 4 : 6),
  );
  const pill = local(pillEl.getBoundingClientRect());
  // On pixel boundaries, so the 1 px lines stay sharp.
  const cx = Math.floor(width / 2) + 0.5;
  const row = Math.round((pill.top + pill.bottom) / 2) + 0.5;
  const maxCols = Math.floor((width / 2 - 4) / cell);
  const lift = cell;
  // The pill waits on the grid line nearest the middle of the hero below
  // the header, where Attio's waits.
  const introRow =
    row + cell * Math.round(((TOP_PAD + height) / 2 - row) / cell);
  const pillHalf = (pill.right - pill.left) / 2;
  const introPill = grow(
    {
      left: cx - pillHalf,
      top: introRow - (pill.bottom - pill.top) / 2,
      right: cx + pillHalf,
      bottom: introRow + (pill.bottom - pill.top) / 2,
    },
    8,
  );
  // Into the scene's coordinates once it has risen.
  const at = (y: number) => y + lift;

  // The copy's own lines of text, not the boxes around them.
  const text = [...copy.children].map((el) => {
    const range = document.createRange();
    range.selectNodeContents(el);
    return local(range.getBoundingClientRect());
  });
  const copyBottom = Math.max(...text.map((box) => box.bottom));
  // Pages keep PAD clear of the copy and lines half that; both keep clear of
  // the pill and the pages placed before them.
  const placed: Box[] = [grow(pill, 8)];
  const hits = (box: Box, pad: number) =>
    text.some((other) => overlaps(box, grow(other, pad))) ||
    placed.some((other) => overlaps(box, other));
  const lines: Box[] = [];
  const chips: Chip[] = [];
  const firstRowBelow = Math.ceil((copyBottom + PAD + CHIP_H / 2 - row) / cell);
  // Pages stay on screen and off the outermost column, which lines take to
  // go round the copy.
  const reach = Math.min(width / 2 - EDGE, maxCols * cell - 8);

  for (const spot of wide ? WIDE_SPOTS : NARROW_SPOTS) {
    const half = chipWidth(spot.page) / 2;
    const side = spot.dx < 0 ? -1 : 1;
    let col = Math.abs(spot.dx);
    while (col > 0 && col * cell + half > reach) col -= 1;
    if (col === 0) continue;

    const x = cx + side * col * cell;
    const y = row + (spot.below ? firstRowBelow + spot.dy : spot.dy) * cell;
    const box = {
      left: x - half,
      top: y - CHIP_H / 2,
      right: x + half,
      bottom: y + CHIP_H / 2,
    };
    // On screen both before the lift (one cell lower) and after it.
    if (box.top < SAFE_TOP || box.bottom + lift > height - EDGE) continue;
    if (hits(box, PAD)) continue;
    if (
      overlaps({ ...box, top: at(box.top), bottom: at(box.bottom) }, introPill)
    )
      continue;
    if (lines.some((line) => overlaps(grow(box, 4), line))) continue;

    const startX = side < 0 ? pill.left : pill.right;
    let route: { turn: number; legs: Box[] } | null = null;
    for (let k = col; k <= maxCols && !route; k++) {
      const turn = cx + side * k * cell;
      const legs = [leg(turn, row, turn, y), leg(turn, y, x, y)];
      if (legs.every((l) => !hits(l, PAD / 2))) {
        route = { turn, legs: [leg(startX, row, turn, row), ...legs] };
      }
    }
    if (!route) continue;

    const { turn } = route;
    // The opening's lines run as Attio's do: along the waiting pill's row to
    // the page's column, then straight to the page (the copy isn't there yet).
    const introX = cx + side * Math.min(pillHalf, Math.abs(x - cx));
    const introLength = Math.abs(x - introX) + Math.abs(at(y) - introRow);
    placed.push(grow(box, 8));
    lines.push(...route.legs);
    chips.push({
      page: spot.page,
      x,
      y: at(y),
      side,
      delay: spot.delay,
      intro: `M ${introX} ${introRow} H ${x} V ${at(y)}`,
      introBack: `M ${x} ${at(y)} V ${introRow} H ${introX}`,
      outMs: Math.min(
        (introLength / (CELLS_PER_SECOND * cell)) * 1000,
        MAX_OUT_MS,
      ),
      path: `M ${startX} ${at(row)} H ${turn} V ${at(y)}${turn === x ? "" : ` H ${x}`}`,
      back: `M ${x} ${at(y)}${turn === x ? "" : ` H ${turn}`} V ${at(row)} H ${startX}`,
    });
  }

  const around = local(block.getBoundingClientRect());
  return {
    width,
    height,
    cell,
    cx,
    row,
    lift,
    introRow,
    drop: introRow - row,
    pill: { width: pill.right - pill.left, height: pill.bottom - pill.top },
    hole: {
      cx: (around.left + around.right) / 2,
      cy: at((around.top + around.bottom) / 2),
      rx: wide ? 9.5 * cell : 1.2 * width,
      ry: (around.bottom - around.top) / 2 + cell,
    },
    chips,
  };
}

/** Runs a trail's dashes along its path, from head `from` to head `to`. */
function TrailPath({
  d,
  trail,
  from,
  to,
  duration,
  delay = 0,
  easing,
}: {
  d: string;
  trail: Trail;
  from: number;
  to: number;
  duration: number;
  delay?: number;
  easing: string;
}) {
  const ref = useRef<SVGGElement>(null);

  useEffect(() => {
    const dashes = ref.current?.children;
    if (!dashes) return;
    const runs = [...dashes].map((dash, i) => {
      const behind = i * trail.spacing + trail.dash;
      return dash.animate(
        [
          { strokeDashoffset: behind - from },
          { strokeDashoffset: behind - to },
        ],
        { duration, delay, easing, fill: "both" },
      );
    });
    return () => runs.forEach((run) => run.cancel());
  }, [d, trail, from, to, duration, delay, easing]);

  return (
    <g ref={ref}>
      {Array.from({ length: trail.count }, (_, i) => (
        <path
          key={i}
          d={d}
          pathLength={1}
          strokeDasharray={`${trail.dash} 2`}
          strokeDashoffset={i * trail.spacing + trail.dash - from}
          strokeOpacity={trail.fade(i)}
        />
      ))}
    </g>
  );
}

/** The grid, the faint lines to each page, and the lines and pulses. */
function Backdrop({
  id,
  layout,
  reduced,
  outStarted,
  backStarted,
  settled,
  pulses,
}: {
  id: string;
  layout: Layout;
  reduced: boolean;
  outStarted: boolean;
  backStarted: boolean;
  settled: boolean;
  pulses: { id: number; chip: Chip }[];
}) {
  const { width, cell, cx, row, lift, introRow, hole, chips } = layout;
  // A cell taller than the hero, so nothing shows below it once it rises.
  const height = layout.height + lift;
  const offset = (n: number) => ((n % cell) + cell) % cell;

  return (
    <motion.svg
      aria-hidden
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      className="pointer-events-none absolute top-0 left-0 z-0"
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7, ease: OUT_CUBIC }}
    >
      <defs>
        <pattern
          id={`${id}-grid`}
          x={offset(cx - 0.5)}
          y={offset(row - 0.5)}
          width={cell}
          height={cell}
          patternUnits="userSpaceOnUse"
        >
          <path
            d={`M ${cell} 0.5 H 0.5 V ${cell}`}
            className="stroke-gray-200"
          />
        </pattern>
        {/* Reveals the grid from the waiting pill outward. */}
        <radialGradient id={`${id}-reveal-fill`}>
          <stop offset="55%" stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </radialGradient>
        <mask
          id={`${id}-reveal`}
          maskUnits="userSpaceOnUse"
          x={0}
          y={0}
          width={width}
          height={height}
        >
          <motion.circle
            cx={cx}
            cy={introRow}
            fill={`url(#${id}-reveal-fill)`}
            initial={reduced ? false : { r: 0 }}
            animate={{ r: Math.hypot(width, height) }}
            transition={{ duration: 0.65, ease: OUT_CUBIC }}
          />
        </mask>
        {/* Clears the grid behind the copy as it arrives. */}
        <radialGradient id={`${id}-hole-fill`}>
          <stop offset="0%" stopColor="black" />
          <stop offset="45%" stopColor="black" />
          <stop offset="100%" stopColor="white" />
        </radialGradient>
        <mask
          id={`${id}-hole`}
          maskUnits="userSpaceOnUse"
          x={0}
          y={0}
          width={width}
          height={height}
        >
          <rect width={width} height={height} fill="white" />
          <motion.ellipse
            cx={hole.cx}
            cy={hole.cy}
            fill={`url(#${id}-hole-fill)`}
            initial={reduced ? false : { rx: 0, ry: 0 }}
            animate={settled ? { rx: hole.rx, ry: hole.ry } : { rx: 0, ry: 0 }}
            transition={{ duration: LIFT_MS / 1000, ease: IN_OUT_CUBIC }}
          />
        </mask>
      </defs>

      <g
        style={{
          opacity: settled ? 0.5 : 1,
          transition: `opacity ${LIFT_MS}ms ${css(IN_OUT_CUBIC)}`,
        }}
      >
        <g mask={`url(#${id}-reveal)`}>
          <rect
            width={width}
            height={height}
            fill={`url(#${id}-grid)`}
            mask={`url(#${id}-hole)`}
          />
        </g>
        {settled && (
          <motion.path
            d={chips.map((chip) => chip.path).join(" ")}
            className="stroke-gray-300"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ duration: 0.5 }}
          />
        )}
        {pulses.map((pulse) => (
          <motion.g
            key={pulse.id}
            className="stroke-blue-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{
              duration: PULSE_MS / 1000,
              times: [0, 0.08, 0.88, 1],
            }}
          >
            <TrailPath
              d={pulse.chip.back}
              trail={PULSE}
              from={0}
              to={1.3}
              duration={PULSE_MS}
              easing="ease-in-out"
            />
          </motion.g>
        ))}
      </g>

      {outStarted &&
        !settled &&
        chips.map((chip) => (
          <g key={`out-${chip.page}`} className="stroke-blue-500">
            <TrailPath
              d={chip.intro}
              trail={LINE}
              from={0}
              to={1.75}
              delay={600 * chip.delay}
              duration={chip.outMs}
              easing={css(IN_OUT_CUBIC)}
            />
          </g>
        ))}
      {backStarted &&
        !settled &&
        chips.map((chip) => (
          <g key={`back-${chip.page}`} className="stroke-blue-500">
            <TrailPath
              d={chip.introBack}
              trail={LINE}
              from={0}
              to={1.75}
              duration={BACK_MS}
              easing={css(IN_OUT_CUBIC)}
            />
          </g>
        ))}
    </motion.svg>
  );
}

const RINGS = [
  { base: 0.9, className: "-inset-2 rounded-[21px]" },
  { base: 0.6, className: "-inset-4 rounded-[29px]" },
  { base: 0.35, className: "-inset-6 rounded-[37px]" },
];

/** The pill's blue border, and the rings that ripple out as lines leave. */
function Accent({
  arrived,
  rings,
}: {
  arrived: boolean;
  rings: "hidden" | "shown" | "gone";
}) {
  return (
    <motion.span
      aria-hidden
      className="pointer-events-none absolute -inset-px rounded-[inherit]"
      initial={{ opacity: 1 }}
      animate={{ opacity: arrived ? 0 : 1 }}
      transition={{ duration: 0.4, ease: OUT_CUBIC }}
    >
      {RINGS.map((ring, i) => (
        <motion.span
          key={ring.className}
          className={cn("absolute border border-blue-300", ring.className)}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={
            rings === "shown"
              ? { opacity: [0, 1, ring.base], scale: 1 }
              : { opacity: 0, scale: 0.9 }
          }
          transition={
            rings === "shown"
              ? {
                  delay: 0.18 * i,
                  duration: 0.55,
                  ease: OUT_CUBIC,
                  times: [0, 0.45, 1],
                }
              : {
                  delay: rings === "gone" ? (RINGS.length - 1 - i) * 0.18 : 0,
                  duration: 0.35,
                  ease: OUT_CUBIC,
                }
          }
        />
      ))}
      <motion.span
        className="absolute inset-0 rounded-[inherit] border border-blue-300 shadow-[0_4px_12px_-2px_rgba(37,99,235,0.18)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, ease: OUT_CUBIC }}
      />
    </motion.span>
  );
}

/** A light that runs round the pill's border from the side a pulse came in. */
function Outline({
  side,
  width,
  height,
}: {
  side: -1 | 1;
  width: number;
  height: number;
}) {
  const r = 12.5;
  const mid = height / 2;
  const right = width - 0.5;
  const bottom = height - 0.5;
  const halves = [
    `M 0.5 ${mid} V ${r + 0.5} A ${r} ${r} 0 0 1 ${r + 0.5} 0.5 H ${right - r} A ${r} ${r} 0 0 1 ${right} ${r + 0.5} V ${mid}`,
    `M 0.5 ${mid} V ${bottom - r} A ${r} ${r} 0 0 0 ${r + 0.5} ${bottom} H ${right - r} A ${r} ${r} 0 0 0 ${right} ${bottom - r} V ${mid}`,
  ];
  return (
    <svg
      aria-hidden
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      className="pointer-events-none absolute -inset-px overflow-visible"
    >
      <motion.g
        className="stroke-blue-500"
        transform={side > 0 ? `translate(${width} 0) scale(-1 1)` : undefined}
        initial={{ opacity: 1 }}
        animate={{ opacity: [1, 1, 0] }}
        transition={{ duration: OUTLINE_MS / 1000, times: [0, 0.8, 1] }}
      >
        {halves.map((d) => (
          <TrailPath
            key={d}
            d={d}
            trail={OUTLINE}
            from={OUTLINE.dash}
            to={OUTLINE.dash + 1.5}
            duration={OUTLINE_MS}
            easing={css(OUT_CUBIC)}
          />
        ))}
      </motion.g>
    </svg>
  );
}

/** One of the site's pages: lights as its line arrives, dims after. */
function PageChip({
  chip,
  reduced,
  released,
  glowing,
  onPulse,
}: {
  chip: Chip;
  reduced: boolean;
  released: boolean;
  glowing: boolean;
  onPulse?: () => void;
}) {
  const [reached, setReached] = useState(reduced);

  useEffect(() => {
    if (reduced) return;
    const timer = window.setTimeout(
      () => setReached(true),
      600 * chip.delay + chip.outMs * HEAD_AT,
    );
    return () => clearTimeout(timer);
  }, [chip, reduced]);

  const lit = (reached && !released) || glowing;
  const dim = released && !lit;

  return (
    <motion.div
      className="absolute top-0 left-0"
      style={{
        transform: `translate(calc(-50% + ${chip.x}px), calc(-50% + ${chip.y}px))`,
      }}
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.6 * chip.delay, duration: 0.4, ease: "easeOut" }}
    >
      <button
        type="button"
        tabIndex={-1}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") onPulse?.();
        }}
        onClick={onPulse}
        className={cn(
          "group pointer-events-auto relative flex cursor-default items-center gap-1.5 border border-gray-200 bg-white py-1 pr-1.5 pl-1 font-mono text-[11px] leading-[1.4] whitespace-nowrap text-stone-500 transition-[border-color,color,box-shadow] duration-200",
          "after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2",
          "hover:border-blue-300 hover:text-blue-600 hover:shadow-[0_1px_3px_rgba(15,23,42,0.08)]",
          lit && "border-blue-300 text-blue-600",
          dim && "border-gray-200/50 text-stone-500/55",
          glowing && "shadow-[0_1px_3px_rgba(15,23,42,0.08)]",
        )}
      >
        <FileText
          aria-hidden
          className={cn(
            "size-3.5 shrink-0 transition-opacity duration-200 group-hover:opacity-100",
            dim && "opacity-40",
          )}
        />
        {DOMAIN}
        {chip.page}
      </button>
    </motion.div>
  );
}

export function WidgetHero({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const id = useId().replace(/[^\w-]/g, "");
  const reduced = useReducedMotion() ?? false;
  const [viewRef, inView] = useIntersectionObserver({ threshold: 0.2 });
  const pillRef = useRef<HTMLParagraphElement>(null);
  const blockRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const [stage, setStage] = useState<Stage>("hidden");
  const [pulses, setPulses] = useState<{ id: number; chip: Chip }[]>([]);
  const [outlines, setOutlines] = useState<{ id: number; side: -1 | 1 }[]>([]);
  const [glow, setGlow] = useState<Record<string, number>>({});
  const lastId = useRef(0);
  const timers = useRef(new Set<number>());

  // Measure once drawn, and again whenever the hero or its copy resizes.
  useEffect(() => {
    const hero = viewRef.current;
    const pill = pillRef.current;
    const block = blockRef.current;
    const copy = copyRef.current;
    if (!(hero instanceof HTMLElement) || !pill || !block || !copy) return;
    const observer = new ResizeObserver(() =>
      setLayout(measure(hero, pill, block, copy)),
    );
    observer.observe(hero);
    observer.observe(copy);
    return () => observer.disconnect();
  }, [viewRef]);

  const ready = layout !== null;
  useEffect(() => {
    if (!ready || reduced) return;
    // Keep time with the copy's CSS fade, which started with the first
    // paint: a late script skips ahead rather than holding the copy back.
    const fade = copyRef.current?.firstElementChild?.getAnimations()[0];
    const elapsed = Number(fade?.currentTime ?? 0);
    if (elapsed >= LIFT_AT) {
      setStage("settled");
      return;
    }
    const pending = TIMELINE.map(([next, at]) =>
      window.setTimeout(() => setStage(next), Math.max(0, at - elapsed)),
    );
    return () => pending.forEach(clearTimeout);
  }, [ready, reduced]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const shown: Stage = reduced ? "settled" : stage;
  const reached = (at: Stage) => STAGES.indexOf(shown) >= STAGES.indexOf(at);
  const settled = shown === "settled";
  // The opening is running: the copy is still to come.
  const waiting = ready && !settled;

  const later = useCallback((run: () => void, ms: number) => {
    const timer = window.setTimeout(() => {
      timers.current.delete(timer);
      run();
    }, ms);
    timers.current.add(timer);
  }, []);

  // A page sends a pulse into the widget: the page glows, the pulse runs
  // along its line, and a light runs round the pill when it arrives.
  const sendPulse = useCallback(
    (chip: Chip) => {
      if (reduced) return;
      const pulseId = ++lastId.current;
      const arrive = PULSE_MS * PULSE_ARRIVE;
      setPulses((list) => [...list, { id: pulseId, chip }]);
      setGlow((current) => ({ ...current, [chip.page]: pulseId }));
      later(
        () =>
          setGlow((current) =>
            current[chip.page] === pulseId
              ? Object.fromEntries(
                  Object.entries(current).filter(
                    ([page]) => page !== chip.page,
                  ),
                )
              : current,
          ),
        GLOW_MS,
      );
      later(
        () =>
          setOutlines((list) => [...list, { id: pulseId, side: chip.side }]),
        arrive,
      );
      later(
        () => setPulses((list) => list.filter((pulse) => pulse.id !== pulseId)),
        PULSE_MS,
      );
      later(
        () =>
          setOutlines((list) =>
            list.filter((outline) => outline.id !== pulseId),
          ),
        arrive + OUTLINE_MS,
      );
    },
    [reduced, later],
  );

  const chips = layout?.chips;
  useEffect(() => {
    if (!settled || reduced || !inView || !chips?.length) return;
    const timer = window.setInterval(
      () => sendPulse(chips[Math.floor(Math.random() * chips.length)]),
      PULSE_EVERY_MS,
    );
    return () => clearInterval(timer);
  }, [settled, reduced, inView, chips, sendPulse]);

  return (
    <section
      ref={viewRef as RefObject<HTMLElement>}
      // As rendered on the server until measured, whatever the motion setting.
      data-stage={layout ? shown : "hidden"}
      className="relative isolate h-svh min-h-[640px] overflow-hidden bg-white"
    >
      {/* The scene: it rises one cell as the pill flies up. */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          transform: `translateY(${layout && settled ? -layout.lift : 0}px)`,
          transition:
            layout && !reduced
              ? `transform ${LIFT_MS}ms ${css(IN_OUT_CUBIC)}`
              : undefined,
        }}
      >
        {layout && reached("grid") && (
          <Backdrop
            id={id}
            layout={layout}
            reduced={reduced}
            outStarted={reached("out")}
            backStarted={reached("back")}
            settled={settled}
            pulses={pulses}
          />
        )}
        {layout && reached("out") && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-10"
          >
            {layout.chips.map((chip) => (
              <PageChip
                key={chip.page}
                chip={chip}
                reduced={reduced}
                released={reached("back")}
                glowing={glow[chip.page] !== undefined}
                onPulse={settled ? () => sendPulse(chip) : undefined}
              />
            ))}
          </div>
        )}
      </div>

      <div className="pointer-events-none relative z-20 flex h-full flex-col items-center justify-center pt-16 pb-[8vh]">
        <div ref={blockRef} className="page-width flex flex-col items-center">
          {/* The pill's place, measured; the pill waits mid-hero below it
              until the lift, then flies up into it. */}
          <div ref={pillRef} className="relative mb-6 w-fit">
            <motion.p
              className="pointer-events-auto relative flex w-fit items-center rounded-[13px] border border-stone-200 bg-white px-3 py-1.5 text-[13px] leading-[1.4] font-medium text-stone-600"
              initial={{ opacity: 0 }}
              animate={{
                opacity: reached("grid") ? 1 : 0,
                y: layout && !settled ? layout.drop : 0,
              }}
              transition={{
                opacity: { duration: reduced ? 0 : 0.6, ease: "easeOut" },
                y:
                  settled && !reduced
                    ? { duration: LIFT_MS / 1000, ease: IN_OUT_CUBIC }
                    : { duration: 0 },
              }}
            >
              {layout && !settled && reached("active") && (
                <Accent
                  arrived={reached("arrive")}
                  rings={
                    reached("back")
                      ? "gone"
                      : reached("out")
                        ? "shown"
                        : "hidden"
                  }
                />
              )}
              {layout &&
                outlines.map((outline) => (
                  <Outline
                    key={outline.id}
                    side={outline.side}
                    width={layout.pill.width}
                    height={layout.pill.height}
                  />
                ))}
              {label}
            </motion.p>
          </div>
          <div
            ref={copyRef}
            className={cn(
              "flex w-full flex-col items-center text-center",
              COPY_IN,
              !waiting && "[&>*]:pointer-events-auto",
            )}
          >
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
