import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { getImageProps } from "next/image";

import { Link } from "@/i18n/navigation";

import type { CSSProperties, ReactNode } from "react";
import type { SolutionHeroArt } from "@/lib/solution-content";

/**
 * A solution page's photo hero, after wonderful.ai's and elevenlabs.io's
 * industry pages: one still of the field's world fills the screen and is
 * slowly pushed in (14 s, once), the page's dark navy rises from the bottom
 * so the words read, and the headline slides in, its last words wiping in
 * on their own line. Nothing else sits on the photo (owner's call,
 * 2026-12-04: the example call is shown further down the page).
 *
 * Every animation is CSS that starts with the first paint and ends on the
 * finished hero (`globals.css`, "Solution photo hero"), so nothing waits for
 * a script, and reduced motion shows the finished hero at once. No blur
 * filters: the shades are gradients. The header turns white over it
 * (`data-header-tone="dark"`).
 */
export function SolutionHero({
  art,
  breadcrumb,
  headline,
  summary,
  buildHref,
  buildLabel,
  demo,
}: {
  art: SolutionHeroArt;
  breadcrumb: ReactNode;
  headline: string;
  summary: string;
  buildHref: string;
  /** Use-case pages say "Build this agent" in their own words. */
  buildLabel?: string;
  /** The second button; industry pages send people to the homepage demo. */
  demo?: { href: string; label: string };
}) {
  const t = useTranslations("SolutionPage");

  // The subject is the headline's ending, so the H1 keeps its exact words.
  const subject = headline.endsWith(art.subject) ? art.subject : "";
  const lead = headline.slice(0, headline.length - subject.length).trim();

  // Art direction: a tall crop for phones, the wide one from 640 px.
  const common = { alt: art.alt, fill: true, priority: true, quality: 80 };
  const {
    props: { srcSet: mobileSrcSet },
  } = getImageProps({ ...common, src: art.mobileImage, sizes: "100vw" });
  const { props: desktop } = getImageProps({
    ...common,
    src: art.image,
    sizes: "100vw",
  });

  return (
    <section
      data-header-tone="dark"
      className="relative isolate flex min-h-[max(40rem,min(100svh,60rem))] flex-col justify-end overflow-hidden bg-[#060a1c] text-white"
    >
      <picture>
        <source media="(max-width: 639px)" srcSet={mobileSrcSet} />
        {/* eslint-disable-next-line jsx-a11y/alt-text -- alt is in the props */}
        <img
          {...desktop}
          className="solution-hero-photo absolute inset-0 -z-20 size-full object-cover"
          style={
            {
              ...desktop.style,
              "--pos": art.position ?? "50% 50%",
              "--pos-mobile": art.mobilePosition ?? "50% 50%",
            } as CSSProperties
          }
        />
      </picture>

      {/* Shades, gradients only: a dark band under the header, the navy
          rising from the bottom, and a darker start side behind the words. */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-40 bg-[linear-gradient(to_bottom,rgba(6,10,28,0.7),rgba(6,10,28,0))]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(6,10,28,0)_38%,rgba(6,10,28,0.45)_64%,rgba(6,10,28,0.85)_87%,#060a1c_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 hidden bg-[linear-gradient(to_right,rgba(6,10,28,0.55),rgba(6,10,28,0)_60%)] lg:block rtl:bg-[linear-gradient(to_left,rgba(6,10,28,0.55),rgba(6,10,28,0)_60%)]"
      />

      <div className="page-width relative pt-36 pb-14 md:pb-20">
        {breadcrumb}

        <h1 className="mt-5 max-w-5xl text-[2.6rem] leading-[1.02] font-medium tracking-[-0.03em] text-balance sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
          <span className="solution-hero-lead block">
            {lead.split(" ").map((word, index) => (
              <span
                key={index}
                className="inline-block"
                style={{ "--i": index } as CSSProperties}
              >
                {word}
                {index < lead.split(" ").length - 1 ? " " : null}
              </span>
            ))}
          </span>
          {subject && (
            <>
              {" "}
              <span className="solution-hero-subject block text-[#9cc3ff]">
                {subject}
              </span>
            </>
          )}
        </h1>

        <div className="solution-hero-rest mt-10 flex flex-col gap-8 md:mt-12 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-md border-s-2 border-white/60 ps-5 text-lg leading-relaxed text-white/80 md:text-xl">
            {summary}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={buildHref}
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-black no-underline transition-colors hover:bg-stone-100"
            >
              {buildLabel ?? t("industry.build")}
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-1"
              />
            </a>
            <Link
              href={demo?.href ?? "/#live-demo"}
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 font-semibold text-white no-underline transition-colors hover:border-white hover:bg-white/10"
            >
              {demo?.label ?? t("hero.hear")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
