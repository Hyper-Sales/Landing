"use client";

import { QUILL_TIP } from "../src/geometry";
import { Quill } from "../src/react/Quill";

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
  /** The pen scribbles in place, as while it writes. */
  writing?: boolean;
  /** Change this number to play one click: a dip and a ring at the nib. */
  click?: number;
  /** How long a move takes, in ms. Use a short one to follow typing. */
  duration?: number;
  hidden?: boolean;
  className?: string;
};

const CSS = `
@keyframes hq-write{0%{transform:rotate(0deg) translate(0,0)}25%{transform:rotate(-4deg) translate(1px,-1.5px)}50%{transform:rotate(2deg) translate(2px,0)}75%{transform:rotate(-2.5deg) translate(.5px,-1px)}100%{transform:rotate(0deg) translate(0,0)}}
@keyframes hq-dip{0%{transform:rotate(0deg) scale(1)}35%{transform:rotate(-7deg) scale(.93)}100%{transform:rotate(0deg) scale(1)}}
@keyframes hq-ring{0%{transform:translate(-50%,-50%) scale(.2);opacity:.75}100%{transform:translate(-50%,-50%) scale(1);opacity:0}}
@media (prefers-reduced-motion:reduce){.hq-root{transition:none!important}.hq-pen,.hq-ring{animation:none!important}.hq-ring{opacity:0!important}}
`;

/**
 * Version 1 of the pen as a cursor, kept so it can be compared with the
 * new one in `../src`. A React component: put it in a `position: relative`
 * box and move it by changing `x` and `y`. It glides on a CSS transition,
 * rocks in place while `writing`, and a click is a dip and a ring. The app
 * works out where the nib goes; the pen does not lean as it moves.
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
  hidden = false,
  className,
}: QuillCursorProps) {
  const tipX = QUILL_TIP.x * size;
  const tipY = QUILL_TIP.y * size;
  return (
    <div
      aria-hidden
      // Pixels from the left in every language.
      dir="ltr"
      className={className ? `hq-root ${className}` : "hq-root"}
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        zIndex: 50,
        width: size,
        height: size,
        pointerEvents: "none",
        opacity: hidden ? 0 : 1,
        transform: `translate3d(${x - tipX}px, ${y - tipY}px, 0)`,
        transition: `transform ${duration}ms cubic-bezier(.22,1,.36,1), opacity 250ms ease`,
        willChange: "transform",
      }}
    >
      <style>{CSS}</style>
      {click > 0 && (
        <span
          key={click}
          className="hq-ring"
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
            animation: "hq-ring 520ms cubic-bezier(.22,1,.36,1)",
          }}
        />
      )}
      <div
        key={`pen-${click}`}
        className="hq-pen"
        style={{
          transformOrigin: `${QUILL_TIP.x * 100}% ${QUILL_TIP.y * 100}%`,
          animation: writing
            ? "hq-write 460ms ease-in-out infinite"
            : click > 0
              ? "hq-dip 320ms ease-out"
              : undefined,
        }}
      >
        <Quill size={size} detail="cursor" />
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
