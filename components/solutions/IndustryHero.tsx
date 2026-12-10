"use client";

import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { HeroGrid } from "@/components/Hero/HeroGrid";
import { PromptBox } from "@/components/Hero/PromptBox";
import { Link } from "@/i18n/navigation";

import type { ReactNode } from "react";

// No rotating phrases: the box stays empty, with its cursor, until the
// industry's own prompt types itself in.
const NO_PHRASES: readonly string[] = [];
const START_MS = 600;
const LETTER_MS = 18;

/**
 * The top of an industry page: the headline, then "start from this prompt"
 * as the hero itself. The industry's example prompt types itself into the
 * homepage's prompt box, with its tools already connected, so a visitor can
 * build the agent straight away or edit the prompt first. It types for
 * everyone, reduced motion included, like the homepage hero: text changing
 * in place, not movement.
 */
export function IndustryHero({
  breadcrumb,
  headline,
  summary,
  prompt,
  integrations,
}: {
  /** Without these three, only the prompt shows: the section that
   *  follows a photo hero (SolutionHero). */
  breadcrumb?: ReactNode;
  headline?: string;
  summary?: string;
  prompt: string;
  integrations: string[];
}) {
  const t = useTranslations("SolutionPage.industryHero");
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  // Set once the visitor types or clicks in: the prompt is then theirs.
  const touched = useRef(false);

  useEffect(() => {
    let length = 0;
    let timer: ReturnType<typeof setTimeout>;
    const type = () => {
      if (touched.current) return;
      length += 1;
      setValue(prompt.slice(0, length));
      if (length < prompt.length) timer = setTimeout(type, LETTER_MS);
    };
    timer = setTimeout(type, START_MS);
    return () => clearTimeout(timer);
  }, [prompt]);

  // The box grows with the prompt, so the whole of it shows on phones too.
  // (Done here because Safari has no `field-sizing: content`.)
  useEffect(() => {
    const box = textareaRef.current;
    if (!box) return;
    box.style.height = "auto";
    box.style.height = `${box.scrollHeight}px`;
  }, [value]);

  // Clicking into the box mid-way finishes the prompt, ready to edit.
  const takeOver = () => {
    if (touched.current) return;
    touched.current = true;
    setValue(prompt);
  };

  return (
    <section className="relative isolate overflow-hidden bg-white">
      <HeroGrid />
      <div
        className={
          headline
            ? "page-width flex flex-col items-center pt-32 pb-20 text-center md:pt-40 md:pb-28"
            : "page-width flex flex-col items-center py-16 text-center md:py-20"
        }
      >
        {headline && (
          <>
            {breadcrumb}
            <h1 className="mt-5 max-w-4xl text-4xl leading-[1.05] font-medium tracking-tight text-balance text-black sm:text-5xl lg:text-6xl">
              {headline}
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-stone-600 md:text-xl">
              {summary}
            </p>
          </>
        )}

        <p
          className={
            headline
              ? "mt-10 text-xs font-medium tracking-[1px] text-stone-500 uppercase"
              : "text-xs font-medium tracking-[1px] text-stone-500 uppercase"
          }
        >
          {t("start")}
        </p>
        <div className="mt-3 flex w-full justify-center" onFocus={takeOver}>
          <PromptBox
            value={value}
            onChange={(next) => {
              touched.current = true;
              setValue(next);
            }}
            textareaRef={textareaRef}
            animate={false}
            phrases={NO_PHRASES}
            initialIntegrations={integrations}
          />
        </div>

        <Link
          href="/#live-demo"
          className="group mt-6 inline-flex items-center gap-1 py-2 text-sm font-medium text-blue-700 no-underline hover:text-blue-900"
        >
          {t("hear")}
          <ArrowRight
            aria-hidden
            className="size-4 transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </section>
  );
}
