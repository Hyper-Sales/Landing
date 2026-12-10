"use client";

import { useLocale } from "next-intl";
import { useEffect, useRef } from "react";

import { useMediaQuery } from "@/hooks/useMediaQuery";
import { INITIAL_LOAD_DURATION } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { QUILL_AXIS, QUILL_TIP } from "@/master-cursor/src/geometry";
import { Quill } from "@/master-cursor/src/react";
import { swingStep, swingTarget } from "@/master-cursor/src/swing";

/*
 * The Master agent's feather pen as the homepage's guide (owner's design,
 * 2026-11-13). From 1280 px wide, a big pen rests beside the hero's prompt
 * box. As the page scrolls it drops to the next heading and draws an ink
 * underline under it, leaves off the far edge, then comes back in from the
 * start edge and points its nib at the live demo's Start conversation
 * button, where it stays. Its feather swings with its speed and settles
 * with one swing, the motion the owner likes most (`master-cursor`'s
 * swing). Narrower screens get a small pen resting under the prompt box,
 * and the underline draws as the heading scrolls up.
 *
 * The pen sits behind the content and never takes a click. The server
 * draws it at rest and the underline finished, so nothing waits on the
 * script; people who ask for less motion keep that picture.
 */

/** The underline, in a 0 0 100 10 drawing: its x moves evenly with t. */
const INK = { y0: 7, y1: 3.5, y2: 7.5, y3: 4 };
const INK_PATH = `M0 ${INK.y0} C33.333 ${INK.y1} 66.667 ${INK.y2} 100 ${INK.y3}`;
/** The underline's height at a share `t` of its length, out of 10. */
function inkY(t: number) {
  const m = 1 - t;
  return (
    m * m * m * INK.y0 +
    3 * m * m * t * INK.y1 +
    3 * m * t * t * INK.y2 +
    t * t * t * INK.y3
  );
}

/**
 * The ink line under a heading the pen writes on. Drawn finished; the pen
 * reveals it from the start edge as it writes.
 */
export function InkUnderline({ className }: { className?: string }) {
  return (
    <svg
      data-pen="ink"
      viewBox="0 0 100 10"
      preserveAspectRatio="none"
      aria-hidden
      // A drawing, not text: it never mirrors; its reveal starts from the
      // reading side.
      direction="ltr"
      className={cn("pointer-events-none overflow-visible", className)}
    >
      <path
        d={INK_PATH}
        fill="none"
        stroke="#1447e6"
        strokeWidth={3}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

type Point = { x: number; y: number };
type Pose = Point & { turn: number };

/*
 * In English the pen is drawn mirrored, nib on the right, so its feather
 * trails behind it as it writes left to right; in Hebrew it is the drawing
 * as it is, writing right to left (owner's call, 2026-11-13).
 */

/** Where the nib touches, as a share of the pen's box. */
const TIP = QUILL_TIP;
const tipX = (mirror: boolean) => (mirror ? 1 - TIP.x : TIP.x);

/** The nib's direction in the drawing as it lies (radians, screen axes). */
const nibWay = (mirror: boolean) =>
  Math.atan2(-QUILL_AXIS.y, mirror ? QUILL_AXIS.x : -QUILL_AXIS.x);

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const easeInOut = (k: number) => k * k * (3 - 2 * k);
const easeIn = (k: number) => k * k;
const easeOut = (k: number) => 1 - (1 - k) * (1 - k);

/**
 * How far a pen of `size`, turned by `turn` about its nib, reaches from
 * the nib on each side: [left, right] in px (left is negative).
 */
function reach(size: number, turn: number, tip: number): [number, number] {
  const cos = Math.cos(turn);
  const sin = Math.sin(turn);
  const xs = [0, 1].flatMap((cx) =>
    [0, 1].map((cy) => {
      const dx = (cx - tip) * size;
      const dy = (cy - TIP.y) * size;
      return dx * cos - dy * sin;
    }),
  );
  return [Math.min(...xs), Math.max(...xs)];
}

/** Everything measured for the journey, in the guide's box. */
type Course = {
  rest: Pose;
  /** The underline's start (where the pen begins writing) and its box. */
  ink: { left: number; right: number; top: number; height: number };
  /** Off the far edge after writing. */
  gone: Pose;
  /** Off the start edge, already turned to point; then pointing. */
  back: Pose | null;
  point: Pose | null;
  /** Scroll positions: start writing, done writing, gone, back, pointing. */
  s1: number;
  s2: number;
  s3: number;
  s4: number;
  s5: number;
};

/**
 * The guide itself: place it right after the hero, inside the box that
 * holds the hero, the underlined heading and the live demo. It sits at the
 * hero's bottom edge, which is where the resting pen is placed from.
 */
export function PenGuide() {
  const home = useRef<HTMLDivElement>(null);
  const pen = useRef<HTMLDivElement>(null);
  const rtl = useLocale() === "he";
  const wide = useMediaQuery("(min-width: 1280px)");
  const still = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    const homeEl = home.current;
    const penEl = pen.current;
    const box = homeEl?.parentElement;
    if (!homeEl || !penEl || !box || still) return;
    const ink = box.querySelector<SVGSVGElement>('[data-pen="ink"]');
    if (!ink) return;
    const side = rtl ? -1 : 1;
    const mirror = !rtl;
    const tip = tipX(mirror);

    let course: Course | null = null;
    let frame = 0;
    let last = 0;
    // Where the page is drawn from (smoothed scroll), the pen's pose and
    // its motion across the page, and the feather's swing.
    let shown = window.scrollY;
    let at: Point | null = null;
    let velocity = { x: 0, y: 0 };
    let angle = 0;
    let spin = 0;

    const measure = (): Course => {
      const vh = window.innerHeight;
      const boxRect = box.getBoundingClientRect();
      const top = boxRect.top + window.scrollY;
      const rel = (r: DOMRect) => ({
        left: r.left - boxRect.left,
        right: r.right - boxRect.left,
        top: r.top - boxRect.top,
        bottom: r.bottom - boxRect.top,
        height: r.height,
      });
      const line = rel(ink.getBoundingClientRect());
      const inkDoc = top + line.top;
      const s1 = Math.max(inkDoc - 0.62 * vh, 0.15 * vh);
      const s2 = Math.max(inkDoc - 0.36 * vh, s1 + 0.12 * vh);
      const s3 = s2 + 0.18 * vh;

      const size = penEl.offsetWidth;
      const rest: Pose = {
        x: homeEl.offsetLeft + penEl.offsetLeft + tip * size,
        y: homeEl.offsetTop + penEl.offsetTop + TIP.y * size,
        turn: 0,
      };
      const [l0, r0] = reach(size, 0, tip);
      const endY = line.top + (line.height * inkY(1)) / 10;
      const gone: Pose = {
        x: rtl ? -r0 - 12 : boxRect.width - l0 + 12,
        y: endY - 0.15 * size,
        turn: 0,
      };

      // Pointing: the pen comes in from the start edge, in front of the
      // demo, and stops with its nib just short of the button's start edge,
      // aimed 45° down at it. Its shaft crosses only the panel's margin.
      let back: Pose | null = null;
      let point: Pose | null = null;
      let s4 = s3;
      let s5 = s3;
      const button = box.querySelector<HTMLElement>('[data-pen="start"]');
      if (button) {
        const b = rel(button.getBoundingClientRect());
        const way = { x: side * Math.SQRT1_2, y: Math.SQRT1_2 };
        const turn = Math.atan2(way.y, way.x) - nibWay(mirror);
        const edge = rtl ? b.right : b.left;
        const y = (b.top + b.bottom) / 2;
        point = { x: edge - way.x * 10, y: y - way.y * 10, turn };
        const [l, r] = reach(size, turn, tip);
        back = { x: rtl ? boxRect.width - l + 12 : -r - 12, y, turn };
        s5 = top + y - 0.55 * vh;
        s4 = Math.max(s3 + 0.12 * vh, s5 - 0.4 * vh);
        s5 = Math.max(s5, s4 + 0.12 * vh);
      }
      return {
        rest,
        ink: {
          left: line.left,
          right: line.right,
          top: line.top,
          height: line.height,
        },
        gone,
        back,
        point,
        s1,
        s2,
        s3,
        s4,
        s5,
      };
    };

    /** Where the nib is while it writes, a share `u` of the way along. */
    const writing = (c: Course, u: number): Pose => {
      const t = rtl ? 1 - u : u;
      return {
        x: mix(c.ink.left, c.ink.right, t),
        y: c.ink.top + (c.ink.height * inkY(t)) / 10,
        turn: 0,
      };
    };

    /** The pen's pose and how much of the underline is drawn, at scroll `s`. */
    const poseAt = (c: Course, s: number): [Pose, number] => {
      if (s <= c.s1) {
        // Drop first, then glide: a curve whose bends sit below the rest.
        const k = easeInOut(clamp01(s / c.s1));
        const start = writing(c, 0);
        const bend = { x: c.rest.x, y: start.y };
        const m = 1 - k;
        const curve = (a: number, b: number, e: number) =>
          m * m * m * a + 3 * m * m * k * b + 3 * m * k * k * b + k * k * k * e;
        return [
          {
            x: curve(c.rest.x, bend.x, start.x),
            y: curve(c.rest.y, bend.y, start.y),
            turn: 0,
          },
          0,
        ];
      }
      if (s <= c.s2) {
        const u = easeInOut(clamp01((s - c.s1) / (c.s2 - c.s1)));
        return [writing(c, u), u];
      }
      const end = writing(c, 1);
      if (s <= c.s3 || !c.back || !c.point) {
        const k = easeIn(clamp01((s - c.s2) / (c.s3 - c.s2)));
        return [
          { x: mix(end.x, c.gone.x, k), y: mix(end.y, c.gone.y, k), turn: 0 },
          1,
        ];
      }
      if (s <= c.s4) return [c.back, 1];
      const k = easeOut(clamp01((s - c.s4) / (c.s5 - c.s4)));
      return [
        {
          x: mix(c.back.x, c.point.x, k),
          y: mix(c.back.y, c.point.y, k),
          turn: c.point.turn,
        },
        1,
      ];
    };

    const reveal = (u: number) => {
      const hidden = `${((1 - u) * 100).toFixed(2)}%`;
      ink.style.clipPath = rtl
        ? `inset(-8px -8px -8px ${hidden})`
        : `inset(-8px ${hidden} -8px -8px)`;
    };

    const tick = (now: number) => {
      frame = 0;
      if (!course) return;
      const dt = Math.min(0.034, Math.max(0.001, (now - (last || now)) / 1000));
      last = now;
      const target = window.scrollY;
      const vh = window.innerHeight;
      let jumped = Math.abs(target - shown) > 1.5 * vh;
      shown = jumped
        ? target
        : shown + (target - shown) * (1 - Math.exp(-dt / 0.08));
      if (Math.abs(target - shown) < 0.5) shown = target;

      if (!wide) {
        // Narrow screens: no travel, only the underline as the heading rises.
        reveal(
          easeInOut(clamp01((shown - course.s1) / (course.s2 - course.s1))),
        );
        if (shown !== target) frame = requestAnimationFrame(tick);
        return;
      }

      const [pose, drawn] = poseAt(course, shown);
      reveal(drawn);
      // The pen re-enters from the other side unseen: no swing carried over.
      if (at && Math.abs(pose.x - at.x) > 0.6 * box.clientWidth) jumped = true;
      if (!at || jumped) {
        at = { x: pose.x, y: pose.y };
        velocity = { x: 0, y: 0 };
        angle = 0;
        spin = 0;
      }
      const blend = 1 - Math.exp(-dt / 0.04);
      const vx = mix(velocity.x, (pose.x - at.x) / dt, blend);
      const vy = mix(velocity.y, (pose.y - at.y) / dt, blend);
      const ax = (vx - velocity.x) / dt;
      const ay = (vy - velocity.y) / dt;
      velocity = { x: vx, y: vy };
      at = { x: pose.x, y: pose.y };
      // The swing reads motion in the drawing's own frame, so a pen that
      // is turned to point still leans away from where it is going. For
      // the mirrored pen, the frame and the lean are mirrored too.
      const cos = Math.cos(-pose.turn);
      const sin = Math.sin(-pose.turn);
      const flip = mirror ? -1 : 1;
      const wanted =
        flip *
        swingTarget(
          flip * (vx * cos - vy * sin),
          vx * sin + vy * cos,
          flip * (ax * cos - ay * sin),
          ax * sin + ay * cos,
        );
      [angle, spin] = swingStep(angle, spin, wanted, dt);

      // Behind the content until it comes back to point, then in front of
      // it (it is off screen at the switch, and never takes a click).
      homeEl.style.zIndex = course.back && shown > course.s3 ? "10" : "";
      penEl.style.transform = `translate3d(${(pose.x - course.rest.x).toFixed(2)}px, ${(pose.y - course.rest.y).toFixed(2)}px, 0) rotate(${(pose.turn + angle).toFixed(4)}rad)`;

      const settled =
        shown === target &&
        Math.hypot(vx, vy) < 2 &&
        Math.abs(angle - wanted) < 0.003 &&
        Math.abs(spin) < 0.03;
      if (!settled) frame = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (frame) return;
      last = 0;
      frame = requestAnimationFrame(tick);
    };
    const remeasure = () => {
      course = measure();
      wake();
    };

    course = measure();
    // A heading already on screen stays drawn; one below the fold waits.
    if (course.s1 > window.scrollY) reveal(0);
    wake();

    window.addEventListener("scroll", wake, { passive: true });
    const sizes = new ResizeObserver(remeasure);
    sizes.observe(box);
    sizes.observe(ink);
    // The demo swaps its panel for the call, and its code row moves the
    // button: sizes alone don't report that.
    const demo = box.querySelector("#live-demo");
    let pending = 0;
    const changes = new MutationObserver(() => {
      if (pending) return;
      pending = requestAnimationFrame(() => {
        pending = 0;
        remeasure();
      });
    });
    if (demo) changes.observe(demo, { childList: true, subtree: true });
    void document.fonts?.ready.then(remeasure);
    // After the splash and the hero's entrance have settled.
    const settle = window.setTimeout(remeasure, INITIAL_LOAD_DURATION + 1200);

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(pending);
      window.clearTimeout(settle);
      window.removeEventListener("scroll", wake);
      sizes.disconnect();
      changes.disconnect();
      penEl.style.transform = "";
      homeEl.style.zIndex = "";
      ink.style.clipPath = "";
    };
  }, [rtl, wide, still]);

  return (
    <div
      ref={home}
      aria-hidden
      // Behind the content: the sections above it are see-through, so the
      // pen reads as part of the page and never covers text or controls.
      className="pointer-events-none relative -z-10 h-0"
    >
      <div
        ref={pen}
        className={cn(
          "absolute animate-[fade-in_700ms_ease-out_both] motion-reduce:animate-none",
          // Narrow: a small pen lying under the prompt box's start corner.
          "top-[-118px] w-[88px] md:top-[-134px]",
          rtl
            ? "start-[max(4%,calc(50%-380px))] rotate-[36deg] rtl:start-[calc(max(4%,calc(50%-380px))+28px)]"
            : "start-[calc(max(4%,calc(50%-380px))+28px)] -rotate-[36deg]",
          // Wide: the big pen beside the prompt box, nib level with its
          // bottom, centred in the space beside it.
          "xl:start-[calc(25%-190px-var(--pen)/2)] xl:top-[calc(-120px-var(--pen)*0.914)] xl:w-(--pen) xl:rotate-0 xl:will-change-transform rtl:xl:start-[calc(25%-190px-var(--pen)/2)]",
        )}
        style={{
          ["--pen" as string]: "clamp(180px, calc(50% - 428px), 220px)",
          transformOrigin: `${tipX(!rtl) * 100}% ${TIP.y * 100}%`,
          animationDelay: `${INITIAL_LOAD_DURATION + 400}ms`,
        }}
      >
        {/* English: the mirror copy, so the feather trails the writing. */}
        <div className={rtl ? undefined : "-scale-x-100"}>
          <Quill detail="full" size={220} style={{ width: "100%" }} />
        </div>
      </div>
    </div>
  );
}
