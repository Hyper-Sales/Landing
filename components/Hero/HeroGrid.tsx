import { GridPattern } from "@/components/ui/grid-pattern";

/**
 * The hero backdrop: a dashed square grid that fades out toward the edges,
 * and a faint glow where the prompt box sits. The glow is soft from its
 * radial gradient alone: no blur filter, which Safari redraws unevenly.
 */
export function HeroGrid() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <GridPattern
        width={80}
        height={80}
        x={-1}
        y={-1}
        strokeDasharray="4 4"
        className="[mask-image:radial-gradient(ellipse_70%_60%_at_50%_42%,black_30%,transparent_100%)] fill-transparent stroke-gray-300/70"
      />
      <div className="absolute top-[68%] left-1/2 h-[360px] w-[min(960px,95vw)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(29,78,216,0.10),rgba(236,72,153,0.05)_60%,transparent)]" />
    </div>
  );
}
