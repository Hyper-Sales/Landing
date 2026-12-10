"use client";

import { useEffect, useRef, useState } from "react";

import { QUILL_TIP } from "../src/geometry";
import { Quill } from "../src/react/Quill";
import { swingStep, swingTarget } from "../src/swing";

export type QuillCursorProps = {
  /** Where the nib touches, in px from the top left of the positioned parent. */
  x: number;
  y: number;
  /** The pen's box in px. 56 reads well; below 40 the feather gets vague. */
  size?: number;
  /** A name tag beside the nib, as on a shared canvas: "Master agent". */
  label?: string;
  /** Which side of the nib the tag sits on; use "left" near a right edge. */
  labelSide?: "right" | "left";
  /** The tag's and the click ring's colour. */
  color?: string;
  /** The pen rocks in place, as while it writes. */
  writing?: boolean;
  /** Change this number to play one click: a dip and a ring at the nib. */
  click?: number;
  /** How long a move takes, in ms. Use a short one to follow typing. */
  duration?: number;
  /** How far the feather swings as the pen moves: 1 is the default, 0 none. */
  lean?: number;
  hidden?: boolean;
  className?: string;
};

const CSS = `
@keyframes hq3-write{0%{transform:rotate(0deg) translate(0,0)}25%{transform:rotate(-4deg) translate(1px,-1.5px)}50%{transform:rotate(2deg) translate(2px,0)}75%{transform:rotate(-2.5deg) translate(.5px,-1px)}100%{transform:rotate(0deg) translate(0,0)}}
@keyframes hq3-dip{0%{transform:rotate(0deg) scale(1)}35%{transform:rotate(-7deg) scale(.93)}100%{transform:rotate(0deg) scale(1)}}
@keyframes hq3-ring{0%{transform:translate(-50%,-50%) scale(.2);opacity:.75}100%{transform:translate(-50%,-50%) scale(1);opacity:0}}
@media (prefers-reduced-motion:reduce){.hq3-pen,.hq3-ring{animation:none!important}.hq3-ring{opacity:0!important}}
`;

/** CSS's `cubic-bezier(.22, 1, .36, 1)`: the curve version 1 glides on. */
function ease(t: number) {
  const x1 = 0.22;
  const x2 = 0.36;
  let u = t;
  for (let i = 0; i < 6; i++) {
    const m = 1 - u;
    const x = 3 * m * m * u * x1 + 3 * m * u * u * x2 + u * u * u - t;
    const slope = 3 * m * m * x1 + 6 * m * u * (x2 - x1) + 3 * u * u * (1 - x2);
    if (Math.abs(slope) < 1e-6) break;
    u -= x / slope;
  }
  u = Math.max(0, Math.min(1, u));
  const m = 1 - u;
  // Both of the curve's handles sit at height 1.
  return 3 * m * m * u + 3 * m * u * u + u * u * u;
}

/**
 * Version 3 of the pen as a cursor: version 1 with the feather's swing.
 * A React component: put it in a `position: relative` box and move it by
 * changing `x` and `y`. It glides in a straight line on version 1's curve,
 * and as it goes its feather leans back from the move and settles when it
 * stops. It rocks in place while `writing` and leaves no ink; a click is a
 * dip and a ring. The app works out where the nib goes.
 */
export function QuillCursor({
  x,
  y,
  size = 56,
  label,
  labelSide = "right",
  color = "#1447e6",
  writing = false,
  click = 0,
  duration = 650,
  lean = 1,
  hidden = false,
  className,
}: QuillCursorProps) {
  const tipX = QUILL_TIP.x * size;
  const tipY = QUILL_TIP.y * size;
  const root = useRef<HTMLDivElement>(null);
  const swing = useRef<HTMLDivElement>(null);
  // Where the pen is first drawn. After that the frame loop moves it, so
  // React never writes its position again.
  const [first] = useState({ x, y });
  const motion = useRef({
    x: first.x,
    y: first.y,
    fromX: first.x,
    fromY: first.y,
    toX: first.x,
    toY: first.y,
    start: 0,
    duration: 0,
    vx: 0,
    vy: 0,
    angle: 0,
    spin: 0,
    lean,
    tipX,
    tipY,
    frame: 0,
    last: 0,
  });

  useEffect(() => {
    const m = motion.current;
    m.lean = lean;
    m.tipX = tipX;
    m.tipY = tipY;
  }, [lean, tipX, tipY]);

  // A new spot: glide there from wherever the pen is now.
  useEffect(() => {
    const m = motion.current;
    if (m.toX === x && m.toY === y) return;
    const paint = () => {
      if (root.current) {
        root.current.style.transform = `translate3d(${(m.x - m.tipX).toFixed(
          2,
        )}px,${(m.y - m.tipY).toFixed(2)}px,0)`;
      }
      if (swing.current) {
        swing.current.style.transform = `rotate(${m.angle.toFixed(4)}rad)`;
      }
    };
    m.fromX = m.x;
    m.fromY = m.y;
    m.toX = x;
    m.toY = y;
    m.start = performance.now();
    m.duration = duration;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // No glide and no swing: the pen is simply there.
      cancelAnimationFrame(m.frame);
      m.frame = 0;
      m.x = x;
      m.y = y;
      m.vx = m.vy = m.angle = m.spin = 0;
      paint();
      return;
    }
    if (m.frame) return;
    const tick = (time: number) => {
      const dt = Math.max(0.001, Math.min(0.034, (time - m.last) / 1000));
      m.last = time;
      const k = m.duration > 0 ? (time - m.start) / m.duration : 1;
      const moving = k < 1;
      const e = moving ? ease(Math.max(0, k)) : 1;
      const px = m.fromX + (m.toX - m.fromX) * e;
      const py = m.fromY + (m.toY - m.fromY) * e;

      // How fast the nib is going. Version 1's curve leaves at full speed,
      // so the speed is smoothed for longer here, and only speed (not the
      // jolt of that start) leans the feather: it sweeps back, then eases
      // home as the pen slows.
      const blend = 1 - Math.exp(-dt / 0.1);
      const vx = m.vx + ((px - m.x) / dt - m.vx) * blend;
      const vy = m.vy + ((py - m.y) / dt - m.vy) * blend;
      const wanted = swingTarget(vx, vy, 0, 0) * m.lean;
      [m.angle, m.spin] = swingStep(m.angle, m.spin, wanted, dt);
      m.vx = vx;
      m.vy = vy;
      m.x = px;
      m.y = py;

      // Once the pen has stopped and the feather is still, the loop rests.
      const still =
        !moving &&
        Math.hypot(vx, vy) < 2 &&
        Math.abs(m.angle) < 0.003 &&
        Math.abs(m.spin) < 0.03;
      if (still) m.angle = m.spin = m.vx = m.vy = 0;
      paint();
      m.frame = still ? 0 : requestAnimationFrame(tick);
    };
    m.last = performance.now();
    m.frame = requestAnimationFrame(tick);
  }, [x, y, duration]);

  useEffect(() => {
    const m = motion.current;
    return () => {
      cancelAnimationFrame(m.frame);
      m.frame = 0;
    };
  }, []);

  return (
    <div
      ref={root}
      aria-hidden
      // Pixels from the left in every language.
      dir="ltr"
      className={className}
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        zIndex: 50,
        width: size,
        height: size,
        pointerEvents: "none",
        opacity: hidden ? 0 : 1,
        transform: `translate3d(${first.x - tipX}px, ${first.y - tipY}px, 0)`,
        transition: "opacity 250ms ease",
        willChange: "transform",
      }}
    >
      <style>{CSS}</style>
      {click > 0 && (
        <span
          key={click}
          className="hq3-ring"
          style={{
            position: "absolute",
            left: tipX,
            top: tipY,
            width: size * 0.9,
            height: size * 0.9,
            borderRadius: "50%",
            border: `2px solid ${color}`,
            background: `${color}1f`,
            opacity: 0,
            animation: "hq3-ring 520ms cubic-bezier(.22,1,.36,1)",
          }}
        />
      )}
      {/* The feather's swing, turned about the nib by the frame loop. */}
      <div
        ref={swing}
        style={{
          transformOrigin: `${QUILL_TIP.x * 100}% ${QUILL_TIP.y * 100}%`,
          willChange: "transform",
        }}
      >
        <div
          key={`pen-${click}`}
          className="hq3-pen"
          style={{
            transformOrigin: `${QUILL_TIP.x * 100}% ${QUILL_TIP.y * 100}%`,
            animation: writing
              ? "hq3-write 460ms ease-in-out infinite"
              : click > 0
                ? "hq3-dip 320ms ease-out"
                : undefined,
          }}
        >
          <Quill size={size} detail="cursor" />
        </div>
      </div>
      {label && (
        <span
          style={{
            position: "absolute",
            ...(labelSide === "right"
              ? { left: tipX + 12, borderRadius: "3px 11px 11px 11px" }
              : {
                  right: size - tipX + 12,
                  borderRadius: "11px 3px 11px 11px",
                }),
            top: tipY + 10,
            padding: "3px 9px 4px",
            background: color,
            color: "#fff",
            font: "600 12px/1.3 ui-sans-serif, system-ui, sans-serif",
            letterSpacing: "0.01em",
            whiteSpace: "nowrap",
            boxShadow: "0 2px 6px rgba(13,42,120,.25)",
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
}
