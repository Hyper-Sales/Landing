"use client";

import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { Odometer } from "./Odometer";
import { BAND_BLUE } from "@/components/section-styles";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { LIVE_MINUTES, SAMPLE_MINUTES, minutesAt } from "@/lib/live-stats";
import { buildAgentHref } from "@/lib/solutions";
import { cn } from "@/lib/utils";

import { jsxText } from "@/i18n/jsx-text";

import type { RefObject } from "react";

/**
 * The homepage's live minutes, after zapier.com/ai ("No AI hype here. Just
 * results.") and the growth curve on attio.com, in Hyper blue: a big count
 * of minutes on the phone that keeps climbing, a curve that draws in, the
 * facts the site already states, and an invitation to check it on a real
 * call. The owner took the newsletter sign-up off (2026-10-10). The count
 * is real or absent: see lib/live-stats.ts.
 */

// The curve, after Attio's: flat at first, then climbing steeply.
const W = 600;
const H = 260;
const BASE = 240;
const curveY = (x: number) =>
  BASE - ((Math.exp((4 * x) / W) - 1) / (Math.exp(4) - 1)) * (BASE - 16);
const CURVE = Array.from({ length: 61 }, (_, i) => (i * W) / 60)
  .map((x, i) => `${i ? "L" : "M"}${x.toFixed(1)} ${curveY(x).toFixed(1)}`)
  .join(" ");
const HATCH = Array.from({ length: 50 }, (_, i) => 6 + i * 12);

function GrowthCurve({ drawn }: { drawn: boolean }) {
  const t = useTranslations("Home.liveMinutes");
  const end = { x: W - 2, y: curveY(W - 2) };
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="h-auto w-full overflow-visible"
      aria-hidden
    >
      <defs>
        {/* Reveals the curve and its hatching from left to right. */}
        <clipPath id="live-minutes-reveal">
          <rect
            width={W}
            height={H}
            className="origin-left transition-transform duration-[1600ms] ease-out [transform-box:fill-box] motion-reduce:transition-none"
            style={{ transform: `scaleX(${drawn ? 1 : 0})` }}
          />
        </clipPath>
      </defs>
      <line x1={0} x2={W} y1={BASE} y2={BASE} className="stroke-white/20" />
      <g clipPath="url(#live-minutes-reveal)">
        {HATCH.map((x) => (
          <line
            key={x}
            x1={x}
            x2={x}
            y1={BASE}
            y2={curveY(x)}
            className="stroke-white/15"
          />
        ))}
        <path
          d={CURVE}
          fill="none"
          strokeWidth={2.5}
          strokeLinecap="round"
          className="stroke-[#40a9ff]"
        />
      </g>
      <g
        className={cn(
          "transition-opacity duration-300 motion-reduce:transition-none",
          drawn ? "opacity-100 delay-[1500ms]" : "opacity-0",
        )}
      >
        <circle cx={end.x} cy={end.y} r={10} className="fill-[#40a9ff]/25" />
        <circle cx={end.x} cy={end.y} r={4.5} className="fill-white" />
      </g>
      <text x={W} y={H} textAnchor="end" className="fill-white/60 text-[13px]">
        {t("today")}
      </text>
    </svg>
  );
}

// How long the count takes to roll up from 0 when it first comes on screen.
const ROLL_MS = 1800;

/** Below the fold on arrival, for a visitor who hasn't asked for less motion. */
const waitsBelow = (element: Element | null) =>
  !!element &&
  element.getBoundingClientRect().top > window.innerHeight &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function LiveMinutes() {
  const t = useTranslations("Home.liveMinutes");
  const facts: { value: string; label: string }[] = t.raw("stats");
  // The real count, or a labeled sample while developing; nothing otherwise.
  const stats =
    LIVE_MINUTES ??
    (process.env.NODE_ENV === "development" ? SAMPLE_MINUTES : null);
  const sample = LIVE_MINUTES === null && stats !== null;

  // The server draws the counted total and the finished curve, so nothing
  // is hidden without the script. In the browser, a count or curve still
  // below the fold resets (0, undrawn) and plays when it is itself on
  // screen, not when the section's heading is.
  const [value, setValue] = useState(stats?.total ?? 0);
  const [rolling, setRolling] = useState(false);
  const [drawn, setDrawn] = useState(true);
  const [counting, setCounting] = useState(false);
  const [countRef, countInView] = useIntersectionObserver({ threshold: 0.6 });
  const [curveRef, curveInView] = useIntersectionObserver({ threshold: 0.5 });

  if (countInView && !counting) setCounting(true);
  if (curveInView && !drawn) setDrawn(true);

  useEffect(() => {
    if (waitsBelow(countRef.current)) {
      setValue(0);
      setRolling(true);
    }
    if (waitsBelow(curveRef.current)) setDrawn(false);
  }, [countRef, curveRef]);

  // Once seen, the count rolls to now and keeps climbing.
  useEffect(() => {
    if (!stats || !counting) return;
    const tick = () => setValue(minutesAt(stats, Date.now()));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [stats, counting]);

  useEffect(() => {
    if (!rolling || !counting) return;
    const timer = setTimeout(() => setRolling(false), ROLL_MS);
    return () => clearTimeout(timer);
  }, [rolling, counting]);

  return (
    <section className={cn(BAND_BLUE, "font-sans")}>
      <div className="page-width py-16 md:py-24">
        <div className="border border-white/15">
          {/* Heading */}
          <div className="border-b border-white/15 px-6 py-10 md:px-12 md:py-14">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-white/90">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-400 opacity-75 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-green-400" />
              </span>
              {t("badge")}
            </span>
            <h2 className="mt-5 text-4xl leading-[1.05] font-medium tracking-tight md:text-5xl lg:text-6xl">
              {jsxText((v) => t.rich("title", v), {
                blue: (chunks) => (
                  <span className="text-[#40a9ff]">{chunks}</span>
                ),
                // Hebrew puts the blue words on their own line until the
                // heading fits on one, as English wraps by itself.
                br: () => <br className="xl:hidden" />,
              })}
            </h2>
          </div>

          {/* The count */}
          {stats && (
            <div className="border-b border-white/15 px-6 py-10 md:px-12 md:py-14">
              <div ref={countRef as RefObject<HTMLDivElement>}>
                <Odometer
                  value={value}
                  minDigits={String(stats.total).length}
                  duration={rolling ? ROLL_MS : 700}
                  className="text-[clamp(3rem,10.5vw,9.5rem)] font-medium tracking-tighter"
                />
              </div>
              <p className="mt-4 text-lg text-[#40a9ff] md:text-2xl">
                {t("countLabel")}
              </p>
              {sample && (
                <p className="mt-3 inline-flex rounded-md bg-amber-300 px-2 py-0.5 text-xs font-semibold text-black">
                  Sample number, development only: real figures go in
                  lib/live-stats.ts
                </p>
              )}
            </div>
          )}

          {/* The curve, beside the facts and the invitation */}
          <div className="grid lg:grid-cols-2">
            <div
              ref={curveRef as RefObject<HTMLDivElement>}
              className="border-b border-white/15 px-6 py-10 md:px-12 md:py-12 lg:border-e lg:border-b-0"
            >
              <GrowthCurve drawn={drawn} />
            </div>
            <div className="flex flex-col justify-between gap-10 px-6 py-10 md:px-12 md:py-12">
              <ul className="grid gap-6 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                {facts.map((stat) => (
                  <li
                    key={stat.value}
                    className="border-s-2 border-[#40a9ff] ps-4"
                  >
                    <p className="text-3xl font-medium tracking-tight">
                      {/* "150+" stays "150+" in Hebrew. */}
                      <span dir="ltr">{stat.value}</span>
                    </p>
                    <p className="mt-1 text-[15px] text-white/70">
                      {stat.label}
                    </p>
                  </li>
                ))}
              </ul>
              <div className="rounded-2xl bg-white/[0.06] p-6 md:p-7">
                <p className="text-xl font-medium tracking-tight">
                  {t("proofTitle")}
                </p>
                <p className="mt-2 text-[15px] text-white/70">
                  {t("proofBody")}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="#live-demo"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-semibold text-black no-underline transition-colors hover:bg-stone-100"
                  >
                    {t("tryDemo")}
                  </a>
                  <a
                    href={buildAgentHref()}
                    className="group inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 font-semibold text-white no-underline transition-colors hover:border-white/60"
                  >
                    {t("build")}
                    <ArrowRight
                      aria-hidden
                      className="size-4 transition-transform group-hover:translate-x-1"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
