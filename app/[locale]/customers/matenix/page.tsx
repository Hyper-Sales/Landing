import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Headphones,
  ShoppingCart,
  Target,
} from "lucide-react";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import Image from "next/image";
import { notFound } from "next/navigation";

import { ClosingCta } from "@/components/ClosingCta";
import Footer from "@/components/Footer";
import {
  PHONE,
  RolloutTimeline,
  WIDGET,
} from "@/components/customers/RolloutTimeline";
import {
  Chapter,
  ClosingQuote,
  PullQuote,
} from "@/components/customers/StoryParts";
import { TimeToContactChart } from "@/components/customers/TimeToContactChart";
import { ExampleCallCard } from "@/components/solutions/ExampleCallCard";
import { Link } from "@/i18n/navigation";
import { type Locale, toLocale } from "@/i18n/routing";
import {
  customerStories,
  customerStoryHref,
  isStoryHidden,
} from "@/lib/customers";
import { pageMetadata } from "@/lib/seo";
import { solutionCatalog, solutionHref } from "@/lib/solutions";

import type { Metadata } from "next";
import type { RolloutStep } from "@/components/customers/RolloutTimeline";
import type { ExampleCall } from "@/lib/solution-content";

// The story and CEO photo were supplied by the Hyper team on 2026-10-04.
// Company facts are from matenix.co.il.
//
// DRAFT QUOTES: every quote below was written for Eliasaf Nahmani to review.
// Replace each one with the wording he approves before this page ships.

async function storyIn(locale: Locale) {
  const messages = await getMessages({ locale });
  return {
    messages,
    story: customerStories(messages.Customers).find(
      (s) => s.slug === "matenix",
    )!,
  };
}

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const { story } = await storyIn(locale);
  const t = await getTranslations({ locale, namespace: "StoryMatenix" });
  return pageMetadata({
    title: t("seoTitle", { company: story.company }),
    description: story.summary,
    path: customerStoryHref(story),
    locale,
  });
}

// The rollout's icons and channels; its words are in the messages.
const STEP_SETUP: Pick<RolloutStep, "icon" | "channels">[] = [
  { icon: Target, channels: [PHONE] },
  { icon: ShoppingCart, channels: [WIDGET] },
  { icon: Headphones, channels: [PHONE, WIDGET] },
];

export default async function MatenixStoryPage({ params }: Props) {
  const locale = toLocale((await params).locale);
  setRequestLocale(locale);
  const { messages, story } = await storyIn(locale);
  if (isStoryHidden(story)) notFound();
  const t = await getTranslations("StoryMatenix");
  const stories = await getTranslations("Stories");
  const copy = messages.StoryMatenix;

  const LEADER = story.person;
  const QUOTES = { hero: story.quote, ...copy.quotes };

  // An illustration of the website flow Eliasaf describes, built from what
  // Matenix offers on matenix.co.il (load management, payments, installation).
  const websiteChat: ExampleCall = {
    direction: "website-chat",
    lines: copy.chat.lines.map((text, i) => ({
      from: i % 2 === 0 ? "caller" : "agent",
      text,
    })),
    actions: copy.chat.actions,
  };

  const steps: RolloutStep[] = STEP_SETUP.map((setup, i) => ({
    ...setup,
    ...copy.rollout[i],
  }));

  const { USE_CASES } = solutionCatalog(messages.Solutions);
  const related = USE_CASES.filter((useCase) =>
    ["lead-qualification", "sales-agent", "customer-support"].includes(
      useCase.slug,
    ),
  );
  const leadQualification = USE_CASES.find(
    (useCase) => useCase.slug === "lead-qualification",
  )!;

  return (
    <>
      <main className="bg-white font-sans text-[#1A1A1A]">
        {/* Hero: Eliasaf's words and portrait */}
        <section className="page-width grid items-center gap-12 pt-32 pb-20 md:pt-40 lg:grid-cols-[1.25fr_1fr] lg:gap-20 lg:pb-28">
          <div>
            <nav
              aria-label={stories("breadcrumb")}
              className="text-sm text-stone-500"
            >
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link
                    href="/customers"
                    className="-my-2 inline-block py-2 underline-offset-4 hover:text-black hover:underline"
                  >
                    {stories("customerStories")}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-stone-900">
                  {story.company}
                </li>
              </ol>
            </nav>
            <h1 className="sr-only">{story.title}</h1>
            <figure className="mt-8">
              <span
                aria-hidden
                className="block font-serif text-7xl leading-none text-blue-700"
              >
                “
              </span>
              <blockquote className="-mt-4 text-4xl leading-[1.1] font-medium tracking-tight text-black sm:text-5xl lg:text-[3.4rem]">
                {QUOTES.hero}
              </blockquote>
              <figcaption className="mt-8 text-lg">
                <span className="font-medium text-black">{LEADER.name}</span>
                <span className="text-stone-500">, {LEADER.role}</span>
              </figcaption>
            </figure>
            <p className="mt-8 max-w-xl text-lg text-stone-600">{t("intro")}</p>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative overflow-hidden rounded-[32px] bg-[linear-gradient(160deg,#44b4ff_0%,#2563eb_45%,#1a0d8a_100%)] px-8 pt-10">
              <div
                aria-hidden
                className="absolute -start-16 -top-20 size-72 rounded-full bg-white/30 blur-3xl"
              />
              <span className="relative block text-sm font-semibold tracking-[0.25em] text-white">
                MATENIX
              </span>
              <Image
                src={LEADER.photo}
                alt={`${LEADER.name}, ${LEADER.role}`}
                width={896}
                height={1195}
                priority
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="relative mt-6 aspect-[4/4.4] w-full rounded-t-[24px] object-cover object-top"
              />
            </div>
            <p className="absolute start-6 -bottom-5 flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 text-sm font-medium text-black shadow-[0_16px_40px_-12px_rgba(15,23,42,0.35)] sm:start-auto sm:-end-4">
              <span className="flex size-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <Check aria-hidden className="size-3.5" />
              </span>
              {t("badge")}
            </p>
          </div>
        </section>

        {/* Results at a glance */}
        <section className="bg-[#0b1033] text-white">
          <dl className="page-width grid divide-y divide-white/10 py-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:py-14">
            {copy.stats.map((stat) => (
              <div
                key={stat.value}
                className="py-6 sm:px-8 sm:py-0 sm:first:ps-0"
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block text-5xl font-semibold tracking-tight md:text-6xl">
                    {stat.value}
                  </span>
                  <span className="mt-3 block text-white/65">{stat.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Company facts */}
        <section className="page-width">
          <dl className="grid gap-6 border-b border-stone-200 py-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1.4fr_1fr_auto] lg:items-start lg:gap-10">
            {copy.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-xs font-medium tracking-[1px] text-stone-500 uppercase">
                  {fact.label}
                </dt>
                <dd className="mt-1.5 text-stone-900">{fact.value}</dd>
              </div>
            ))}
            <a
              href="https://matenix.co.il"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 self-start text-[#1447e6] underline-offset-4 hover:underline lg:self-center"
            >
              matenix.co.il
              <ArrowUpRight aria-hidden className="size-4" />
            </a>
          </dl>
        </section>

        {/* The story, in Eliasaf's words */}
        <div className="page-width space-y-24 py-20 md:space-y-32 md:py-28">
          <Chapter number="01" title={copy.chapters[0].title}>
            <p>{copy.chapters[0].body}</p>
            <PullQuote person={LEADER}>{QUOTES.challenge}</PullQuote>
          </Chapter>

          <Chapter number="02" title={copy.chapters[1].title}>
            <p>{copy.chapters[1].body}</p>
            <PullQuote person={LEADER}>{QUOTES.leads}</PullQuote>
            <TimeToContactChart />
          </Chapter>

          <Chapter number="03" title={copy.chapters[2].title}>
            <p>{copy.chapters[2].body}</p>
            <PullQuote person={LEADER}>{QUOTES.website}</PullQuote>
            <div className="mx-auto max-w-xl pt-2">
              <ExampleCallCard call={websiteChat} />
            </div>
          </Chapter>

          <Chapter number="04" title={copy.chapters[3].title}>
            <p>{copy.chapters[3].body}</p>
            <PullQuote person={LEADER}>{QUOTES.company}</PullQuote>
          </Chapter>
        </div>

        {/* How it grew */}
        <section className="border-y border-stone-200 bg-stone-50">
          <div className="page-width py-20 md:py-24">
            <p className="font-mono text-sm text-blue-700">
              {t("grew.eyebrow")}
            </p>
            <h2 className="mt-2 max-w-2xl text-3xl leading-tight font-medium tracking-tight text-black md:text-4xl">
              {t("grew.title")}
            </h2>
            <div className="mt-12">
              <RolloutTimeline steps={steps} />
            </div>
          </div>
        </section>

        {/* Closing words */}
        <ClosingQuote person={LEADER}>{QUOTES.closing}</ClosingQuote>

        {/* Build your own */}
        <section className="page-width pb-16 md:pb-20">
          <h2 className="text-2xl font-medium tracking-tight text-black md:text-3xl">
            {t("build")}
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {related.map((useCase) => (
              <li key={useCase.slug}>
                <Link
                  href={solutionHref(useCase)}
                  className="group flex h-full flex-col rounded-2xl border border-stone-200 p-6 no-underline transition-colors hover:bg-stone-50"
                >
                  <span className="flex items-center gap-1 text-lg font-medium tracking-tight text-black">
                    {useCase.title}
                    <ArrowRight
                      aria-hidden
                      className="size-4 text-stone-400 transition-transform group-hover:translate-x-1"
                    />
                  </span>
                  <span className="mt-2 text-[15px] text-stone-600">
                    {useCase.summary}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <ClosingCta
          title={t("cta.title")}
          body={t("cta.body")}
          prompt={leadQualification.prompt}
        />
      </main>
      <Footer />
    </>
  );
}
