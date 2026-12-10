"use client";

import { ArrowRight } from "lucide-react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { EYEBROW } from "@/components/section-styles";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import type { ComponentType, ReactNode } from "react";

/**
 * How the website widget works, after livekit.com's "How it works" (owner's
 * call, 2026-10-11). The card pins while the visitor scrolls three screen
 * heights; the steps on the left light one at a time, and on the right an
 * exploded stack of layers spreads around the step's layer.
 *
 * The story starts from what the visitor knows (owner's call): your
 * website, the widget on it, the workflow the widget runs, the agent the
 * workflow runs. Each layer is a plain line drawing (owner's call: an
 * abstract diagram, not app screens) carrying a small blue mark of the
 * layer inside it. On the last step the agent answers back to the website.
 *
 * The numbers are LiveKit's, read from its code: steps start at 25% of the
 * scroll and each takes 75% / steps; layers sit 50 × 30.5 px apart
 * (30 × 18 on phones), the lit one 90 px (60) further from each side, on a
 * skewY(30deg); moves take 350 ms ease-out, 50 ms later per layer away.
 */

/** Each step's title and description are in messages/<locale>/WidgetPage.json. */
type Step = {
  /** The layers this step lights: the layer and the next one in. */
  highlight: number[];
  /** 1: from the first lit layer inwards. -1: back out to the first. */
  direction: 1 | -1;
};

const STEPS: Step[] = [
  { highlight: [0, 1], direction: 1 },
  { highlight: [1, 2], direction: 1 },
  { highlight: [2, 3], direction: 1 },
  { highlight: [0, 3], direction: -1 },
];

// The layers' names are in messages/<locale>/WidgetPage.json, in this order.
const LAYERS: { Glyph: ComponentType<{ lit: boolean }> }[] = [
  { Glyph: WebsiteGlyph },
  { Glyph: WidgetGlyph },
  { Glyph: WorkflowGlyph },
  { Glyph: AgentGlyph },
];

// LiveKit's spacing: its desktop numbers from 1280 px, its phone numbers
// below. `shift` centres the stack, with room for the labels on its right.
const WIDE = { size: 160, x: 50, y: 30.5, spread: 90, shift: -110 };
const NARROW = { size: 120, x: 30, y: 18, spread: 60, shift: -50 };
// 1024–1279 px: the phone numbers beside the steps, in a narrower space.
const BESIDE = { ...NARROW, shift: -85 };
// Below 360 px: further left, so the lit layer's name isn't cut off.
const TINY = { ...NARROW, shift: -64 };
type Spacing = typeof WIDE;

const START = 0.25;
const SHARE = 0.75 / STEPS.length;
const RING = 2 * Math.PI * 12;
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export function WidgetLayers() {
  const t = useTranslations("WidgetPage.layers");
  const stepCopy: { title: string; description: string }[] = t.raw("steps");
  const layerNames: string[] = t.raw("names");
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const narrow = useMediaQuery("(max-width: 1279px)");
  const beside = useMediaQuery("(min-width: 1024px)");
  const tiny = useMediaQuery("(max-width: 359px)");
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  // Step 1 lit until the first scroll, so the server render shows it.
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start end", "end end"],
  });
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.floor((value - START) / SHARE);
    setStep(next);
    setProgress((value - (next * SHARE + START)) / SHARE);
  });

  const current = reduced ? -1 : step;
  const lit = STEPS[current];
  const spacing = !narrow ? WIDE : beside ? BESIDE : tiny ? TINY : NARROW;

  // Short phones pin the card higher, so its bottom stays on screen.
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const observer = new ResizeObserver(([entry]) =>
      card.style.setProperty(
        "--card-h",
        `${entry.borderBoxSize[0].blockSize}px`,
      ),
    );
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={trackRef} className={cn(!reduced && "h-[300vh]")}>
      <div
        ref={cardRef}
        className={cn(
          "relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0b1033] text-white shadow-[0_24px_48px_-24px_rgba(15,23,42,0.4)] lg:h-[580px] lg:flex-row",
          !reduced &&
            "sticky top-[84px] lg:top-[max(calc((100vh_-_580px)/2),88px)] max-lg:[@media(max-height:740px)]:top-[max(8px,min(84px,calc(100svh_-_var(--card-h,0px)_-_12px)))]",
        )}
      >
        <div className="relative z-10 flex flex-col gap-6 p-6 pt-8 sm:gap-8 sm:p-8 sm:pt-12 lg:w-[416px] lg:pe-0 max-lg:[@media(max-height:740px)]:gap-4 max-lg:[@media(max-height:740px)]:pt-6">
          <div>
            <p className={cn(EYEBROW, "text-blue-300")}>{t("eyebrow")}</p>
            <h2 className="mt-3 text-2xl leading-tight font-medium tracking-tight text-balance sm:text-3xl md:text-4xl">
              {t("title")}
            </h2>
          </div>

          <ol className="flex w-full flex-col gap-4 lg:gap-5">
            {STEPS.map((_, index) => (
              <li key={stepCopy[index].title} className="flex flex-col gap-1">
                <div className="flex gap-4">
                  <StepDot
                    index={index}
                    current={current}
                    progress={current === index ? progress : 0}
                    connector={index !== STEPS.length - 1}
                  />
                  <span
                    className={cn(
                      "-mt-0.5 text-sm leading-snug font-medium text-pretty transition-all duration-300 ease-out lg:max-w-xs lg:text-base",
                      current === index || reduced
                        ? "translate-x-1 text-white"
                        : "translate-x-0 text-white/50",
                    )}
                  >
                    {stepCopy[index].title}
                  </span>
                </div>
                <p
                  key={current === index ? "shown" : "hidden"}
                  className={cn(
                    "max-w-sm ps-10 text-sm text-pretty text-white/60 max-lg:sr-only",
                    current === index
                      ? "motion-safe:animate-[step-in_0.7s_ease-out]"
                      : !reduced && "sr-only",
                  )}
                >
                  {stepCopy[index].description}
                </p>
              </li>
            ))}
          </ol>

          <Link
            href="/product/phone-calls"
            className="group mt-auto hidden w-fit items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-sm font-medium text-white no-underline transition-colors hover:border-white/30 lg:inline-flex"
          >
            {t("phoneLink")}
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <div
          role="img"
          aria-label={t("ariaLabel")}
          className="relative h-[290px] w-full overflow-hidden lg:absolute lg:inset-y-0 lg:start-[416px] lg:end-0 lg:h-auto lg:w-auto lg:overflow-visible max-lg:[@media(max-height:740px)]:h-[210px]"
        >
          {/* The stack is drawn left to right in every language. */}
          <div className="absolute inset-0 max-lg:[@media(max-height:740px)]:scale-[0.75]">
            <div
              dir="ltr"
              className="absolute inset-0 top-[52px] scale-[0.66] min-[360px]:scale-[0.8] sm:scale-100 lg:top-[120px]"
              style={{
                translate: `${spacing.shift}px 0`,
                perspective: "1000px",
              }}
            >
              {LAYERS.map(({ Glyph }, index) => {
                const name = layerNames[index];
                const selected = reduced || !!lit?.highlight.includes(index);
                const glow = lit
                  ? lit.direction === -1
                    ? lit.highlight[lit.highlight.length - 1] === index
                    : lit.highlight[0] === index
                  : false;
                const between =
                  !!lit &&
                  lit.highlight.length > 1 &&
                  lit.highlight[0] < index &&
                  lit.highlight[1] > index;
                return (
                  <Layer
                    key={name}
                    index={index}
                    current={lit?.highlight[0] ?? 0}
                    spacing={spacing}
                    name={name}
                    selected={selected}
                    between={between}
                    glow={glow && !reduced}
                    direction={lit?.direction ?? 1}
                  >
                    <Glyph lit={selected && !reduced} />
                  </Layer>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StepDot({
  index,
  current,
  progress,
  connector,
}: {
  index: number;
  current: number;
  progress: number;
  connector: boolean;
}) {
  const filled = current >= index + 1 ? 1 : progress;
  return (
    <div className="relative">
      <div
        className={cn(
          "relative flex size-5 items-center justify-center rounded-full border text-[10px] font-bold transition-all duration-300",
          current === index
            ? "border-blue-500 bg-blue-500 text-white"
            : "border-white/15 bg-white/10 text-white",
        )}
      >
        {index + 1}
        {current >= index && (
          <svg
            aria-hidden
            viewBox="0 0 28 28"
            className="absolute -top-[5px] -left-[5px] size-7 text-blue-400"
          >
            <circle
              cx="14"
              cy="14"
              r="12"
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.5"
              strokeDasharray={RING}
            />
            <circle
              cx="14"
              cy="14"
              r="12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray={RING}
              strokeDashoffset={RING - filled * RING}
              transform={`rotate(${-90 - 180 * filled}, 14, 14)`}
            />
          </svg>
        )}
      </div>
      {connector && (
        <div
          className={cn(
            "absolute top-5 left-1/2 h-[calc(100%-8px)] w-[1.5px] origin-top translate-y-[3px] bg-blue-400 transition-transform duration-200 ease-out lg:h-[calc(100%-4px)]",
            current > index ? "scale-y-100" : "scale-y-0",
          )}
        />
      )}
    </div>
  );
}

function Layer({
  index,
  current,
  spacing,
  name,
  selected,
  between,
  glow,
  direction,
  children,
}: {
  index: number;
  current: number;
  spacing: Spacing;
  name: string;
  selected: boolean;
  between: boolean;
  glow: boolean;
  direction: 1 | -1;
  children: ReactNode;
}) {
  // Layers before the lit one move further back, the ones after it
  // further in, along the same diagonal.
  const away = current - index;
  const side = away > 0 ? -1 : away < 0 ? 1 : 0;
  const x = index * spacing.x + spacing.spread * side;
  const y =
    -(index * spacing.y) - (spacing.spread / (spacing.x / spacing.y)) * side;
  const beam = {
    transformOrigin: "bottom center",
    transitionDuration: glow ? "1000ms" : "100ms",
    opacity: glow ? 0.1 : 0,
  };

  return (
    <div
      className={cn(
        "absolute top-1/2 left-1/2 rounded-md border bg-[#0b1033] transition-all ease-out",
        selected ? "border-blue-400" : "border-white/15",
      )}
      style={{
        transform: `translate(calc(-50% + ${x}px), calc(-59% + ${y}px)) skewY(30deg)`,
        zIndex: 1000 - index,
        transitionDelay: `${Math.abs(0.05 * away)}s`,
        transitionDuration: "350ms",
        width: spacing.size,
        height: spacing.size,
        opacity: between ? 0.2 : 1,
      }}
    >
      <div className="absolute inset-0 rounded-md bg-white/[0.04]" />
      <div
        className={cn(
          "absolute inset-0 z-10 transition-opacity duration-300",
          !selected && "opacity-20",
        )}
      >
        {children}
      </div>
      <span
        className={cn(
          "absolute -right-4 bottom-1 translate-x-full text-[10px] leading-none font-medium tracking-[1px] whitespace-nowrap uppercase",
          selected ? "text-blue-100" : "opacity-0",
        )}
      >
        {selected && <Scramble text={name} />}
      </span>
      <div className="absolute bottom-0 left-full h-px w-[1000px] border-b border-dashed border-white/10" />
      <div className="absolute top-full right-0 h-[1000px] w-px border-r border-dashed border-white/10" />
      {direction === 1 && (
        <>
          <div
            className="pointer-events-none absolute top-0 left-0 h-40 w-full transition-opacity ease-out"
            style={{
              ...beam,
              transform: "translateY(-100%) skewX(-40deg)",
              background:
                "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,1) 100%)",
            }}
          />
          <div
            className="pointer-events-none absolute top-0 right-0 h-full w-32 transition-opacity ease-out"
            style={{
              ...beam,
              transform: "translateX(100%) skewY(-50deg) translateY(-76px)",
              background:
                "linear-gradient(-90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,1) 100%)",
            }}
          />
        </>
      )}
      {glow &&
        [0, 1, 2, 3, 4].map((echo) => (
          <div
            key={`${echo}-${direction}`}
            className="pointer-events-none absolute inset-0 rounded-md border border-blue-400 opacity-40"
            style={{
              animation: `${direction === 1 ? "layer-echo" : "layer-echo-back"} 2s linear ${echo * 0.5}s infinite`,
            }}
          />
        ))}
    </div>
  );
}

/** The layer's name, its letters settling one by one when it lights. */
function Scramble({ text }: { text: string }) {
  const [shown, setShown] = useState(text);
  useEffect(() => {
    let settled = 0;
    let frame = 0;
    const tick = () => {
      settled += 1;
      setShown(
        [...text]
          .map((letter, i) =>
            i < settled || letter === " "
              ? letter
              : LETTERS[Math.floor(Math.random() * LETTERS.length)],
          )
          .join(""),
      );
      if (settled < text.length) frame = window.setTimeout(tick, 40);
    };
    frame = window.setTimeout(tick, 0);
    return () => window.clearTimeout(frame);
  }, [text]);
  return shown;
}

// The drawings, on a 160 × 160 grid. White is the layer itself; blue is the
// mark of the layer inside it.

const LINE = {
  fill: "none",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function WebsiteGlyph() {
  return (
    <svg aria-hidden viewBox="0 0 160 160" className="size-full" {...LINE}>
      <g stroke="white">
        <rect x="22" y="30" width="116" height="100" rx="6" />
        <path d="M22 46h116" />
        <path d="M32 38h0M40 38h0M48 38h0" strokeWidth="4" />
        <path d="M36 62h56M36 74h76M36 86h44" />
        <rect x="36" y="98" width="40" height="18" rx="3" />
      </g>
      <g className="stroke-blue-400">
        <circle cx="120" cy="112" r="9" />
        <path d="M116 110.5v3M120 108v8M124 110.5v3" />
      </g>
    </svg>
  );
}

function WidgetGlyph() {
  return (
    <svg aria-hidden viewBox="0 0 160 160" className="size-full" {...LINE}>
      <g stroke="white">
        <rect x="42" y="24" width="76" height="108" rx="12" />
        <path d="M56 40h30" />
        <rect x="54" y="104" width="52" height="16" rx="8" />
        <path d="M72 112h16" />
      </g>
      <g className="stroke-blue-400">
        <circle cx="62" cy="68" r="4" />
        <circle cx="80" cy="57" r="4" />
        <circle cx="80" cy="79" r="4" />
        <circle cx="98" cy="68" r="4" />
        <path d="M65.5 66l11-7M65.5 70l11 7M83.5 59l11 7M83.5 77l11-7" />
      </g>
    </svg>
  );
}

function WorkflowGlyph() {
  return (
    <svg aria-hidden viewBox="0 0 160 160" className="size-full" {...LINE}>
      <g stroke="white">
        <circle cx="34" cy="80" r="7" />
        <circle cx="78" cy="46" r="7" />
        <circle cx="78" cy="114" r="7" />
        <path d="M40 76l32-25M40 84l32 25M84 50l25 21M84 110l25-21" />
      </g>
      <g className="stroke-blue-400">
        <circle cx="122" cy="80" r="16" />
        <circle cx="122" cy="75" r="4.5" />
        <path d="M113 89c1-5 5-7 9-7s8 2 9 7" />
      </g>
    </svg>
  );
}

function AgentGlyph({ lit }: { lit: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 160 160" className="size-full" {...LINE}>
      <g stroke="white">
        <circle cx="70" cy="62" r="18" />
        <path d="M38 124c0-24 14-36 32-36s32 12 32 36" />
      </g>
      <g className="stroke-blue-400">
        {[
          { d: "M116 62v16", delay: 0 },
          { d: "M124 54v32", delay: 0.15 },
          { d: "M132 62v16", delay: 0.3 },
        ].map((bar) => (
          <path
            key={bar.d}
            d={bar.d}
            className={cn(
              "origin-center [transform-box:fill-box]",
              lit &&
                "motion-safe:animate-[layer-voice_0.9s_ease-in-out_infinite]",
            )}
            style={{ animationDelay: `${bar.delay}s` }}
          />
        ))}
      </g>
    </svg>
  );
}
