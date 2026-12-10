"use client";

import { ArrowRight } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import { useMessages, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { HERO_LOOK, HeroBackdrop } from "./HeroBackdrop";
import { PromptBox } from "./PromptBox";
import { INITIAL_LOAD_DURATION } from "@/lib/constants";
import { solutionCatalog } from "@/lib/solutions";
import { cn } from "@/lib/utils";

import { jsxText } from "@/i18n/jsx-text";

import type { Variants } from "motion/react";

// The home page shows a preloader first; start once it has gone.
const START_DELAY = INITIAL_LOAD_DURATION / 1000 + 0.1;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: START_DELAY } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export function PromptHero() {
  const t = useTranslations("Home.hero");
  /** Each chip fills the prompt box with a ready-to-build example. */
  const examples = solutionCatalog(useMessages().Solutions).USE_CASES.map(
    ({ title, prompt }) => ({ label: title, prompt }),
  );
  const [prompt, setPrompt] = useState("");
  const [loaded, setLoaded] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const timeout = setTimeout(
      () => setLoaded(true),
      INITIAL_LOAD_DURATION + 600,
    );
    return () => clearTimeout(timeout);
  }, []);

  const pickExample = (text: string) => {
    setPrompt(text);
    textareaRef.current?.focus();
  };

  return (
    // See-through (the page is white): the feather pen rests behind it.
    <section className="relative isolate overflow-hidden">
      <HeroBackdrop />
      {/* The server can't know the visitor's reduced-motion setting, so
          `initial` must not depend on it or hydration mismatches. Reduced
          motion instead drops the slide here and keeps only the fade. */}
      <MotionConfig reducedMotion="user">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="page-width flex flex-col items-center pt-36 pb-20 text-center md:pt-44 md:pb-28"
        >
          <motion.a
            variants={item}
            href="#live-demo"
            className="group inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/80 py-1 ps-1 pe-3 font-sans text-sm text-gray-700 shadow-[0_1px_2px_rgba(15,23,42,0.06)] backdrop-blur transition-colors hover:border-gray-300"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-900 px-2.5 py-1 text-xs font-medium text-white">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-400 opacity-75 motion-reduce:hidden" />
                <span className="relative inline-flex size-1.5 rounded-full bg-green-400" />
              </span>
              {t("pill")}
            </span>
            {t("pillCta")}
            <ArrowRight
              className="size-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </motion.a>

          <motion.h1
            variants={item}
            className="mt-7 max-w-4xl font-roboto text-[2.6rem] leading-[1.02] font-medium tracking-tighter text-balance text-foreground sm:text-6xl lg:text-7xl xl:text-[5rem]"
          >
            {jsxText((v) => t.rich("title", v), {
              line: (chunks) => <span className="block">{chunks}</span>,
            })}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 max-w-2xl text-base text-muted-foreground md:mt-6 md:text-xl"
          >
            {t("subtitle")}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 no-scrollbar w-full max-w-[760px] overflow-x-auto sm:mt-10 max-sm:ltr:[mask-image:linear-gradient(to_right,black_80%,transparent)] max-sm:rtl:[mask-image:linear-gradient(to_left,black_80%,transparent)]"
          >
            {/* Tighter from tablets up, so all the use cases fit on one line. */}
            <div className="flex w-max gap-2 pe-8 sm:w-auto sm:flex-wrap sm:justify-center sm:gap-1.5 sm:pe-0">
              {examples.map((example) => (
                <button
                  key={example.label}
                  type="button"
                  onClick={() => pickExample(example.prompt)}
                  className={cn(
                    "shrink-0 cursor-pointer rounded-full border border-gray-200 bg-white px-4 py-1.5 font-sans text-sm text-gray-600 transition-colors hover:border-gray-300 hover:text-gray-900 focus-visible:ring-2 focus-visible:ring-blue-600/40 focus-visible:outline-none sm:px-3",
                    prompt === example.prompt &&
                      "border-blue-200 bg-blue-50 text-blue-800 hover:border-blue-300 hover:text-blue-900",
                  )}
                >
                  {example.label}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-4 flex w-full justify-center"
          >
            <PromptBox
              value={prompt}
              onChange={setPrompt}
              textareaRef={textareaRef}
              // Types for everyone, reduced motion included: the owner's
              // call, since it is text changing in place, not movement.
              animate={loaded}
              frame={HERO_LOOK === "blue" ? "blue" : "lines"}
            />
          </motion.div>
        </motion.div>
      </MotionConfig>
    </section>
  );
}
