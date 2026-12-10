"use client";

import { HeroGrid } from "./HeroGrid";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { GridPattern } from "@/components/ui/grid-pattern";

/**
 * The homepage hero's look. "blue" is the Hyper-blue backdrop and the
 * prompt box's travelling blue frame (2026-12-04, after softr.io and
 * attio.com); "classic" is the grey grid and colour hairlines from
 * before. Change this one word to switch back.
 */
export const HERO_LOOK: "blue" | "classic" = "blue";

/** Where the grid shows: an ellipse around the copy, fading out. */
const GRID_MASK =
  "[mask-image:radial-gradient(ellipse_70%_60%_at_50%_42%,black_30%,transparent_100%)]";

/**
 * Hyper-blue hero backdrop, back to front: a brand glow that peaks behind
 * the prompt box and fades out (eased) before the headline and before the
 * section below, the dashed grid tinted blue, and a few grid squares
 * lighting up around (never behind) the copy.
 *
 * No blur filters anywhere: every glow is soft from its gradient alone
 * (Safari redraws blurred layers unevenly next to the typing prompt box).
 */
export function HeroBackdrop() {
  if (HERO_LOOK === "classic") return <HeroGrid />;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Brand glow, centred low, where the prompt box sits. A mask, not
          a white layer, fades it top and bottom: the feather pen rests
          behind this see-through hero and must show through. */}
      <div className="absolute inset-0 bg-[radial-gradient(90%_60%_at_50%_74%,rgba(64,169,255,0.24)_0%,rgba(20,71,230,0.15)_40%,rgba(20,71,230,0.05)_68%,transparent_85%)] [mask-image:linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.35)_30%,black_55%,black_72%,rgba(0,0,0,0.55)_86%,rgba(0,0,0,0.15)_95%,transparent_100%)]" />

      <GridPattern
        width={80}
        height={80}
        x={-1}
        y={-1}
        strokeDasharray="4 4"
        className={`${GRID_MASK} fill-transparent stroke-[#1447e6]/[0.16]`}
      />

      {/* A few squares light up in brand blue: a ring around the copy,
          from tablets up, and none for reduced motion. */}
      <AnimatedGridPattern
        width={80}
        height={80}
        x={-1}
        y={-1}
        numSquares={14}
        maxOpacity={0.09}
        duration={4}
        repeatDelay={1.5}
        className="hidden [mask-image:radial-gradient(ellipse_70%_60%_at_50%_42%,transparent_28%,black_55%,transparent_95%)] fill-transparent stroke-transparent text-[#1447e6] motion-reduce:hidden sm:block"
      />

      {/* Prompt box glow, in blues. */}
      <div className="absolute top-[70%] left-1/2 h-[380px] w-[min(1000px,100vw)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(20,71,230,0.14),rgba(64,169,255,0.07)_60%,transparent)]" />
    </div>
  );
}
