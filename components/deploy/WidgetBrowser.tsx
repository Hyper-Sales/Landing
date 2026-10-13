"use client";

import { Mic, PhoneOff } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useState } from "react";

import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { clientEnv } from "@/lib/env";
import { cn } from "@/lib/utils";

import { jsxText } from "@/i18n/jsx-text";

import type { RefObject } from "react";

/**
 * The /product/website-widget hero: a made-up insurance company's car
 * insurance page in a drawn browser window, with the widget open in the
 * corner. A visitor talks to Jasmin in the browser; when Jasmin answers from
 * the page, the plan she read lights up, since the widget reads the page
 * it's on. Pauses off screen; the waveform only moves while someone is
 * speaking.
 */

// Who says each line; the words are in messages/<locale>/WidgetPage.json.
const LINES: {
  speaker: "visitor" | "agent";
  /** The plan Jasmin reads from the page. */
  reads?: number;
}[] = [
  { speaker: "visitor" },
  { speaker: "agent", reads: 0 },
  { speaker: "visitor" },
  { speaker: "agent" },
];

const LINE_MS = 2600;
const BARS = 9;

export function WidgetBrowser() {
  const t = useTranslations("WidgetPage.browser");
  const plans: { name: string; price: string }[] = t.raw("plans");
  const texts: string[] = t.raw("lines");
  const speakerName = (speaker: "visitor" | "agent") =>
    speaker === "agent" ? t("agent") : t("visitor");
  const [line, setLine] = useState(0);
  const [tick, setTick] = useState(0);
  const [viewRef, inView] = useIntersectionObserver({ threshold: 0.3 });

  useEffect(() => {
    if (!inView) return;
    const timeout = setTimeout(
      () => setLine((current) => (current + 1) % LINES.length),
      LINE_MS,
    );
    return () => clearTimeout(timeout);
  }, [line, inView]);

  useEffect(() => {
    if (!inView) return;
    const interval = setInterval(() => setTick((current) => current + 1), 140);
    return () => clearInterval(interval);
  }, [inView]);

  const current = LINES[line];
  const previous = line > 0 ? LINES[line - 1] : null;
  const readRow = current.reads ?? null;
  // A steady, deterministic wave (no randomness, so server and client
  // render the same first frame).
  const barHeight = (index: number) =>
    25 + Math.round(65 * Math.abs(Math.sin(tick * 0.55 + index * 0.9)));

  return (
    <div
      ref={viewRef as RefObject<HTMLDivElement>}
      role="img"
      aria-label={t("ariaLabel")}
      className="overflow-hidden rounded-3xl border border-stone-200 bg-white text-start shadow-[0_24px_48px_-24px_rgba(15,23,42,0.18)]"
    >
      {/* Browser chrome: a browser looks the same in every language. */}
      <div
        dir="ltr"
        className="flex items-center gap-3 border-b border-stone-200 bg-stone-50 px-4 py-2.5"
      >
        <span className="flex gap-1.5">
          {["bg-red-300", "bg-amber-300", "bg-green-300"].map((color) => (
            <span key={color} className={cn("size-2.5 rounded-full", color)} />
          ))}
        </span>
        <span className="flex-1 truncate rounded-md bg-white px-3 py-1 text-xs text-stone-500 ring-1 ring-stone-200">
          example.com/car-insurance
        </span>
      </div>

      <div className="relative grid gap-4 p-4 sm:p-6 md:min-h-[22rem] md:grid-cols-[1fr_18rem] md:gap-6">
        {/* The insurance company's page */}
        <div className="min-w-0">
          <p className="text-lg font-medium tracking-tight text-stone-900">
            {t("title")}
          </p>
          <span className="mt-2 block h-1.5 w-2/3 rounded-full bg-stone-200" />
          <ul className="mt-5 space-y-2.5">
            {plans.map((row, index) => (
              <li
                key={row.name}
                className={cn(
                  "flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm transition-[border-color,background-color,box-shadow] duration-300",
                  readRow === index
                    ? "border-blue-300 bg-blue-50 shadow-[0_0_0_4px_rgba(37,99,235,0.12)]"
                    : "border-stone-200 bg-white",
                )}
              >
                <span className="min-w-0">
                  <span className="block truncate font-medium text-stone-800">
                    {row.name}
                  </span>
                  <span className="mt-1.5 block h-1 w-24 rounded-full bg-stone-200" />
                </span>
                <span className="shrink-0 font-semibold text-stone-900">
                  {row.price}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* The widget, open */}
        <div className="flex flex-col rounded-2xl border border-stone-200 bg-white shadow-[0_12px_32px_-12px_rgba(15,23,42,0.25)]">
          <div className="flex items-center gap-3 border-b border-stone-200 px-4 py-3">
            <Image
              src="/images/agents/jasmin.webp"
              alt=""
              width={72}
              height={72}
              className="size-9 rounded-full object-cover"
            />
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium text-stone-900">
                {t("agent")}
              </span>
              <span className="block text-xs text-stone-500">
                {current.speaker === "agent" ? t("speaking") : t("listening")}
              </span>
            </span>
            <span className="rounded-full bg-violet-50 px-2 py-0.5 text-[10px] font-medium text-violet-700">
              {t("onThisPage")}
            </span>
          </div>

          <div className="flex min-h-[8.5rem] flex-1 flex-col justify-end gap-2 px-4 py-3 text-sm">
            {previous && (
              <p className="text-stone-400">
                <span className="font-medium">
                  {speakerName(previous.speaker)}:
                </span>{" "}
                {texts[line - 1]}
              </p>
            )}
            <p className="text-stone-700">
              <span className="font-medium text-stone-900">
                {speakerName(current.speaker)}:
              </span>{" "}
              {texts[line]}
            </p>
          </div>

          <div className="flex items-center gap-3 border-t border-stone-200 px-4 py-3">
            <span className="flex h-8 flex-1 items-center justify-center gap-1">
              {Array.from({ length: BARS }, (_, index) => (
                <span
                  key={index}
                  style={{ height: `${barHeight(index)}%` }}
                  className={cn(
                    "w-1 rounded-full transition-[height] duration-150",
                    current.speaker === "agent"
                      ? "bg-blue-500"
                      : "bg-stone-400",
                  )}
                />
              ))}
            </span>
            <span className="flex size-8 items-center justify-center rounded-full bg-stone-100 text-stone-600">
              <Mic className="size-4" />
            </span>
            <span className="flex size-8 items-center justify-center rounded-full bg-red-500 text-white">
              <PhoneOff className="size-4" />
            </span>
          </div>
          <p className="pb-2 text-center text-[10px] text-stone-400">
            {jsxText((v) => t.rich("poweredBy", v), {
              name: clientEnv.NEXT_PUBLIC_PROJECT_NAME,
            })}
          </p>
        </div>
      </div>
    </div>
  );
}
