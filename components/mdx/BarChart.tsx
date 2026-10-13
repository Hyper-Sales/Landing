"use client";

import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";

export type Bar = {
  label: string;
  value: number;
  /** Pull this row out in brand blue — the "our result" row. */
  highlight?: boolean;
  /** Optional note shown under the label. */
  note?: string;
};

type BarChartProps = {
  data: Bar[];
  /** Appended to every value, e.g. "%" or "ms". */
  unit?: string;
  /** Axis ceiling. Defaults to the largest value, rounded up. */
  max?: number;
  /** Decimal places on the printed value. */
  precision?: number;
  /** Width of the label gutter. */
  labelWidth?: string;
  className?: string;
};

/**
 * Horizontal bars, animated on first scroll into view. DOM-based rather
 * than SVG so labels wrap and reflow naturally on narrow screens. Below a
 * 28rem container the label sits above its bar, so the label gutter never
 * squeezes the bars on a phone.
 */
export function BarChart({
  data,
  unit = "",
  max,
  precision = 1,
  labelWidth = "11rem",
  className,
}: BarChartProps) {
  const ref = useReveal<HTMLDivElement>();
  const ceiling = max ?? Math.max(...data.map((d) => d.value)) * 1.08;

  return (
    <div
      ref={ref}
      data-reveal=""
      className={cn(
        "not-prose @container w-full px-5 py-6 font-sans",
        className,
      )}
      style={{ ["--bar-label-w" as string]: labelWidth }}
    >
      <div className="flex flex-col gap-3">
        {data.map((bar, i) => {
          const pct = Math.max(0, Math.min(100, (bar.value / ceiling) * 100));
          return (
            <div
              key={bar.label}
              className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 @md:grid-cols-[var(--bar-label-w)_1fr_auto] @md:gap-y-3"
            >
              <div className="col-span-2 min-w-0 @md:col-span-1 @md:text-right">
                <div
                  className={cn(
                    "truncate text-[13px] tracking-tight",
                    bar.highlight
                      ? "font-medium text-foreground"
                      : "text-prose-muted",
                  )}
                  title={bar.label}
                >
                  {bar.label}
                </div>
                {bar.note ? (
                  <div className="truncate text-[11px] text-prose-muted/70">
                    {bar.note}
                  </div>
                ) : null}
              </div>

              <div className="h-6 w-full overflow-hidden rounded-[3px] bg-surface-sunken">
                <div
                  className={cn(
                    "h-full origin-left rounded-[3px]",
                    bar.highlight ? "bg-brand-blue" : "bg-brand-navy/35",
                  )}
                  style={{
                    width: `${pct}%`,
                    transformOrigin: "left",
                    animationDelay: `${i * 70}ms`,
                  }}
                  data-bar-fill=""
                />
              </div>

              <div
                className={cn(
                  "w-14 text-right text-[13px] tabular-nums",
                  bar.highlight
                    ? "font-medium text-foreground"
                    : "text-prose-muted",
                )}
              >
                {bar.value.toFixed(precision)}
                {unit}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bars are drawn by default; the hidden state (JS-only, below the
          fold) collapses them so the reveal has something to animate. */}
      <style>{`
        [data-reveal="hidden"] [data-bar-fill] { transform: scaleX(0); }
        [data-reveal="shown"] [data-bar-fill] { animation: bar-grow 0.75s cubic-bezier(0.22,1,0.36,1) both; }
        @keyframes bar-grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @media (prefers-reduced-motion: reduce) {
          [data-reveal="hidden"] [data-bar-fill],
          [data-reveal="shown"] [data-bar-fill] { transform: scaleX(1); animation: none; }
        }
      `}</style>
    </div>
  );
}
