import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * A phone in the shape of the 2026 Pro Max (apple.com/iphone-18-pro/specs:
 * 78.0 × 163.4 mm, a 440 × 956 pt screen, at 6.04 pt to the mm), drawn in
 * code: no Apple image, logo or name. Drawn at that size in px and scaled
 * by its card, so everything inside is in plain px.
 *
 * Glacier finish (owner's pick): a pale icy-blue metal band, a thin black
 * border, then the screen.
 */

export const PHONE_W = 471;
export const PHONE_H = 986;
const BAND = 5;
const BEZEL = 15.5;
const BODY_RADIUS = 82;
const SCREEN_RADIUS = 66.5;

// The side buttons, in px from the top of the body.
const BUTTONS: { side: "left" | "right"; top: number; height: number }[] = [
  { side: "left", top: 196, height: 44 },
  { side: "left", top: 268, height: 72 },
  { side: "left", top: 356, height: 72 },
  { side: "right", top: 300, height: 112 },
  { side: "right", top: 596, height: 84 },
];

const METAL =
  "linear-gradient(140deg, #eef5f9 0%, #b3c8d7 20%, #dce8f0 46%, #97b0c3 72%, #cfdde8 100%)";

function StatusBar({ clock, tone }: { clock: string; tone: "light" | "dark" }) {
  const color = tone === "light" ? "#ffffff" : "#0b0b0f";
  return (
    <div
      className="absolute inset-x-0 top-0 z-30 flex h-[60px] items-center justify-between px-[26px] pt-[2px]"
      style={{ color }}
    >
      <span className="w-[96px] text-center text-[19px] font-semibold tracking-tight tabular-nums">
        {clock}
      </span>
      <span className="flex w-[96px] items-center justify-center gap-[7px]">
        {/* Signal */}
        <svg width="20" height="13" viewBox="0 0 20 13" fill={color}>
          <rect x="0" y="9" width="3.6" height="4" rx="1" />
          <rect x="5.4" y="6.3" width="3.6" height="6.7" rx="1" />
          <rect x="10.8" y="3.4" width="3.6" height="9.6" rx="1" />
          <rect x="16.2" y="0" width="3.6" height="13" rx="1" />
        </svg>
        {/* Wifi */}
        <svg width="18" height="13" viewBox="0 0 18 13" fill={color}>
          <path d="M9 12.6 6.3 9.9a3.8 3.8 0 0 1 5.4 0z" />
          <path d="M3.9 7.5a7.2 7.2 0 0 1 10.2 0L12.6 9a5.1 5.1 0 0 0-7.2 0z" />
          <path d="M1.4 5a10.7 10.7 0 0 1 15.2 0L15.1 6.5a8.6 8.6 0 0 0-12.2 0z" />
        </svg>
        {/* Battery */}
        <svg width="28" height="13" viewBox="0 0 28 13" fill="none">
          <rect
            x="0.6"
            y="0.6"
            width="23.8"
            height="11.8"
            rx="3.6"
            stroke={color}
            strokeOpacity="0.4"
            strokeWidth="1.2"
          />
          <rect x="2.4" y="2.4" width="17" height="8.2" rx="2" fill={color} />
          <path
            d="M26 4.3v4.4c.9-.3 1.5-1.2 1.5-2.2s-.6-1.9-1.5-2.2z"
            fill={color}
            fillOpacity="0.4"
          />
        </svg>
      </span>
    </div>
  );
}

export function PhoneFrame({
  clock,
  tone = "light",
  island,
  homeIndicator = "light",
  children,
  className,
}: {
  clock: string;
  /** Status bar text: light on dark or coloured screens, dark on light ones. */
  tone?: "light" | "dark";
  island?: ReactNode;
  homeIndicator?: "light" | "dark";
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn("relative text-start", className)}
      style={{ width: PHONE_W, height: PHONE_H }}
    >
      {BUTTONS.map((button) => (
        <span
          key={`${button.side}-${button.top}`}
          className="absolute w-[6px]"
          style={{
            top: button.top,
            height: button.height,
            [button.side]: -3,
            borderRadius:
              button.side === "left" ? "3px 0 0 3px" : "0 3px 3px 0",
            background: METAL,
            boxShadow: "inset 0 0 0 0.5px rgba(70,95,115,0.35)",
          }}
        />
      ))}
      {/* The metal band */}
      <div
        className="absolute inset-0"
        style={{
          borderRadius: BODY_RADIUS,
          background: METAL,
          boxShadow:
            "0 0 0 1px rgba(72,98,120,0.35), inset 0 0 0 1px rgba(255,255,255,0.9), inset 0 0 0 2.5px rgba(90,115,135,0.3)",
        }}
      />
      {/* The black border round the screen */}
      <div
        className="absolute bg-[#08090c]"
        style={{ inset: BAND, borderRadius: BODY_RADIUS - BAND }}
      />
      {/* The screen */}
      <div
        className="absolute isolate overflow-hidden bg-black"
        style={{ inset: BEZEL, borderRadius: SCREEN_RADIUS }}
      >
        {children}
        <StatusBar clock={clock} tone={tone} />
        {island}
        <span
          className={cn(
            "absolute bottom-[9px] left-1/2 z-30 h-[5px] w-[148px] -translate-x-1/2 rounded-full",
            homeIndicator === "light" ? "bg-white/90" : "bg-black/85",
          )}
        />
      </div>
    </div>
  );
}
