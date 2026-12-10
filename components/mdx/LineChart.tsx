"use client";

import { useTranslations } from "next-intl";
import { useId } from "react";

import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";

export type Series = {
  name: string;
  /** Defaults to the brand ramp by index. */
  color?: string;
  points: [number, number][];
  dashed?: boolean;
  /** Draw a dot at each sample. */
  markers?: boolean;
};

type LineChartProps = {
  series: Series[];
  xLabel?: string;
  yLabel?: string;
  xTicks?: number[];
  yTicks?: number[];
  /** Log-scaled x axis, for sample-count / compute sweeps. */
  logX?: boolean;
  yUnit?: string;
  className?: string;
};

const RAMP = ["#1447e6", "#3997d3", "#262262", "#40a9ff", "#8b5cf6"];

const W = 660;
const H = 380;
const PAD = { top: 18, right: 20, bottom: 46, left: 54 };

function niceTicks(min: number, max: number, count = 5) {
  const span = max - min || 1;
  const raw = span / count;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const norm = raw / mag;
  const step = (norm >= 5 ? 10 : norm >= 2 ? 5 : norm >= 1 ? 2 : 1) * mag;
  const start = Math.floor(min / step) * step;
  const out: number[] = [];
  for (let v = start; v <= max + step * 0.5; v += step) {
    if (v >= min - step * 0.001) out.push(Number(v.toFixed(10)));
  }
  return out;
}

export function LineChart({
  series,
  xLabel,
  yLabel,
  xTicks,
  yTicks,
  logX = false,
  yUnit = "",
  className,
}: LineChartProps) {
  const t = useTranslations("Mdx.lineChart");
  const ref = useReveal<HTMLDivElement>();
  const uid = useId().replace(/:/g, "");

  const all = series.flatMap((s) => s.points);
  if (all.length === 0) return null;

  const xsRaw = all.map((p) => p[0]);
  const ys = all.map((p) => p[1]);

  const tx = (v: number) => (logX ? Math.log10(Math.max(v, 1e-9)) : v);

  const xMin = Math.min(...xsRaw.map(tx));
  const xMax = Math.max(...xsRaw.map(tx));
  const yMinRaw = Math.min(...ys);
  const yMaxRaw = Math.max(...ys);
  const yPad = (yMaxRaw - yMinRaw || 1) * 0.12;
  const yMin = yMinRaw - yPad;
  const yMax = yMaxRaw + yPad;

  const px = (v: number) =>
    PAD.left +
    ((tx(v) - xMin) / (xMax - xMin || 1)) * (W - PAD.left - PAD.right);
  const py = (v: number) =>
    H -
    PAD.bottom -
    ((v - yMin) / (yMax - yMin || 1)) * (H - PAD.top - PAD.bottom);

  const xTickVals =
    xTicks ??
    (logX
      ? [...new Set(xsRaw)].sort((a, b) => a - b)
      : niceTicks(Math.min(...xsRaw), Math.max(...xsRaw)));
  const yTickVals = yTicks ?? niceTicks(yMinRaw, yMaxRaw);

  return (
    <div
      ref={ref}
      data-reveal=""
      className={cn("not-prose w-full px-2 py-4 font-sans", className)}
    >
      {/* Scrolls on phones so the ticks stay readable; LTR so Hebrew doesn't push the y labels into the plot. */}
      <div dir="ltr" className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full min-w-[560px]"
          role="img"
          aria-label={t("label", {
            of: yLabel ? t("of", { label: yLabel }) : "",
            against: xLabel ? t("against", { label: xLabel }) : "",
            series: series.map((s) => s.name).join(", "),
          })}
        >
          {/* horizontal gridlines */}
          {yTickVals.map((t) => (
            <g key={`y${t}`}>
              <line
                x1={PAD.left}
                x2={W - PAD.right}
                y1={py(t)}
                y2={py(t)}
                stroke="var(--prose-rule)"
                strokeWidth="1"
              />
              <text
                x={PAD.left - 10}
                y={py(t)}
                textAnchor="end"
                dominantBaseline="middle"
                fill="var(--prose-muted)"
                fontSize="11"
              >
                {t}
                {yUnit}
              </text>
            </g>
          ))}

          {/* x ticks */}
          {xTickVals.map((t) => (
            <text
              key={`x${t}`}
              x={px(t)}
              y={H - PAD.bottom + 18}
              textAnchor="middle"
              fill="var(--prose-muted)"
              fontSize="11"
            >
              {t}
            </text>
          ))}

          {/* axes */}
          <line
            x1={PAD.left}
            x2={W - PAD.right}
            y1={H - PAD.bottom}
            y2={H - PAD.bottom}
            stroke="var(--foreground)"
            strokeWidth="1"
          />

          {xLabel ? (
            <text
              x={PAD.left + (W - PAD.left - PAD.right) / 2}
              y={H - 8}
              textAnchor="middle"
              fill="var(--prose-muted)"
              fontSize="12"
            >
              {xLabel}
            </text>
          ) : null}

          {yLabel ? (
            <text
              transform={`rotate(-90) translate(${-(PAD.top + (H - PAD.top - PAD.bottom) / 2)} 14)`}
              textAnchor="middle"
              fill="var(--prose-muted)"
              fontSize="12"
            >
              {yLabel}
            </text>
          ) : null}

          {series.map((s, i) => {
            const color = s.color ?? RAMP[i % RAMP.length];
            const pts = [...s.points].sort((a, b) => a[0] - b[0]);
            const d = pts
              .map(
                (p, j) =>
                  `${j === 0 ? "M" : "L"} ${px(p[0]).toFixed(2)} ${py(p[1]).toFixed(2)}`,
              )
              .join(" ");

            return (
              <g key={s.name}>
                <path
                  d={d}
                  fill="none"
                  stroke={color}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={s.dashed ? "5 4" : undefined}
                  className={`ln-${uid}`}
                  style={{ animationDelay: `${i * 120}ms` }}
                />
                {s.markers !== false &&
                  pts.map((p) => (
                    <circle
                      key={`${p[0]}-${p[1]}`}
                      cx={px(p[0])}
                      cy={py(p[1])}
                      r="3"
                      fill="#fff"
                      stroke={color}
                      strokeWidth="1.75"
                      className={`pt-${uid}`}
                      style={{ animationDelay: `${i * 120 + 400}ms` }}
                    />
                  ))}
              </g>
            );
          })}
        </svg>
      </div>

      <ul className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
        {series.map((s, i) => (
          <li
            key={s.name}
            className="flex items-center gap-2 text-[12px] text-prose-muted"
          >
            <span
              aria-hidden="true"
              className="inline-block h-[3px] w-4 rounded-full"
              style={{ background: s.color ?? RAMP[i % RAMP.length] }}
            />
            {s.name}
          </li>
        ))}
      </ul>

      {/* Lines render fully drawn unless JS has marked the figure hidden,
          so a chart is never blank when scripts do not run. */}
      <style>{`
        [data-reveal="hidden"] .ln-${uid} { stroke-dasharray: 2000; stroke-dashoffset: 2000; }
        [data-reveal="hidden"] .pt-${uid} { opacity: 0; }
        [data-reveal="shown"] .ln-${uid} { animation: draw-${uid} 1.1s cubic-bezier(0.4,0,0.2,1) both; }
        [data-reveal="shown"] .pt-${uid} { animation: fade-${uid} 0.4s ease both; }
        @keyframes draw-${uid} {
          from { stroke-dasharray: 2000; stroke-dashoffset: 2000; }
          to { stroke-dasharray: 2000; stroke-dashoffset: 0; }
        }
        @keyframes fade-${uid} { from { opacity: 0; } to { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) {
          [data-reveal="hidden"] .ln-${uid},
          [data-reveal="shown"] .ln-${uid} { stroke-dasharray: none; stroke-dashoffset: 0; animation: none; }
          [data-reveal="hidden"] .pt-${uid},
          [data-reveal="shown"] .pt-${uid} { opacity: 1; animation: none; }
        }
      `}</style>
    </div>
  );
}
