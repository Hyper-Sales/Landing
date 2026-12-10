import {
  ArrowRight,
  ArrowUpRight,
  Check,
  MessageSquare,
  PhoneForwarded,
  Play,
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
  RolloutTimeline,
  WIDGET,
} from "@/components/customers/RolloutTimeline";
import {
  Chapter,
  ClosingQuote,
  PullQuote,
} from "@/components/customers/StoryParts";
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

// The story and Sigalit's photo were supplied by the Hyper team on
// 2026-10-06. Company facts are from kisluke.com, where the widget is live.
//
// Sigalit Kisluk approved every quote below as written (2026-10-06). Change
// their wording only with her approval.

async function storyIn(locale: Locale) {
  const messages = await getMessages({ locale });
  return {
    messages,
    story: customerStories(messages.Customers).find(
      (s) => s.slug === "kisluk-engineering",
    )!,
  };
}

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const { story } = await storyIn(locale);
  const t = await getTranslations({ locale, namespace: "StoryKisluk" });
  return pageMetadata({
    title: t("seoTitle", { company: story.company }),
    description: story.summary,
    path: customerStoryHref(story),
    locale,
  });
}

// Made-up calls, to show what Sigalit sees: every call kept with its
// recording and outcome. Who called and the outcome are in the messages.
const CALL_LENGTHS = ["3:12", "1:48", "2:05"];

// The rollout's icons and channels; its words are in the messages.
const STEP_SETUP: Pick<RolloutStep, "icon" | "channels">[] = [
  { icon: MessageSquare, channels: [WIDGET] },
  { icon: Target, channels: [WIDGET] },
  { icon: PhoneForwarded, channels: [WIDGET] },
];

/** A drawn call history: every call kept, with its recording. */
async function RecordedCalls() {
  const t = await getTranslations("StoryKisluk");
  const calls = (await getMessages()).StoryKisluk.recorded.calls.map(
    (call, i) => ({ ...call, length: CALL_LENGTHS[i] }),
  );
  return (
    <figure className="mx-auto max-w-xl rounded-[24px] border border-stone-200 bg-white p-5 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.35)] sm:p-6">
      <figcaption className="flex items-center justify-between text-xs text-stone-500">
        <span className="font-medium text-stone-700">
          {t("recorded.title")}
        </span>
        <span>{t("recorded.example")}</span>
      </figcaption>
      <ul className="mt-4 divide-y divide-stone-100">
        {calls.map((call, index) => (
          <li key={call.who} className="flex items-center gap-3 py-3">
            <span
              aria-hidden
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-blue-700 text-white"
            >
              <Play className="size-3.5 translate-x-px fill-current" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[15px] font-medium text-black">
                {call.who}
              </span>
              <span className="block truncate text-sm text-stone-500">
                {call.outcome}
              </span>
            </span>
            {/* A still waveform, a little different on each row. */}
            <span aria-hidden className="hidden items-center gap-[3px] sm:flex">
              {Array.from({ length: 18 }, (_, bar) => (
                <span
                  key={bar}
                  className="w-[3px] rounded-full bg-stone-300"
                  style={{
                    height: 6 + ((bar * 7 + index * 5) % 13) * 1.3,
                  }}
                />
              ))}
            </span>
            <span className="w-10 text-end text-sm text-stone-500 tabular-nums">
              <span className="sr-only">{t("recorded.length")}</span>
              {call.length}
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

export default async function KislukStoryPage({ params }: Props) {
  const locale = toLocale((await params).locale);
  setRequestLocale(locale);
  const { messages, story } = await storyIn(locale);
  if (isStoryHidden(story)) notFound();
  const t = await getTranslations("StoryKisluk");
  const stories = await getTranslations("Stories");
  const copy = messages.StoryKisluk;

  const LEADER = story.person;
  const QUOTES = { hero: story.quote, ...copy.quotes };

  // An illustration of a visitor's conversation, built from kisluke.com (the
  // HM-51 mill and its 12 to 15 tons an hour, systems made to order).
  const websiteCall: ExampleCall = {
    direction: "website-call",
    note: copy.call.note,
    lang: "he",
    lines: copy.call.lines.map((line, i) => ({
      from: i % 2 === 0 ? "caller" : "agent",
      ...line,
    })),
    actions: copy.call.actions,
  };

  const steps: RolloutStep[] = STEP_SETUP.map((setup, i) => ({
    ...setup,
    ...copy.rollout[i],
  }));

  const related = solutionCatalog(messages.Solutions).USE_CASES.filter(
    (useCase) =>
      ["customer-support", "lead-qualification", "sales-agent"].includes(
        useCase.slug,
      ),
  );

  return (
    <>
      <main className="bg-white font-sans text-[#1A1A1A]">
        {/* Hero: Sigalit's words and portrait */}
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
                KISLUK ENGINEERING
              </span>
              <Image
                src={LEADER.photo}
                alt={`${LEADER.name}, ${LEADER.role}`}
                width={342}
                height={531}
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
          <dl className="grid gap-6 border-b border-stone-200 py-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.4fr_1fr_auto] lg:items-start lg:gap-10">
            {copy.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-xs font-medium tracking-[1px] text-stone-500 uppercase">
                  {fact.label}
                </dt>
                <dd className="mt-1.5 text-stone-900">{fact.value}</dd>
              </div>
            ))}
            <a
              href="https://kisluke.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 self-start text-[#1447e6] underline-offset-4 hover:underline lg:self-center"
            >
              kisluke.com
              <ArrowUpRight aria-hidden className="size-4" />
            </a>
          </dl>
        </section>

        {/* The story, in Sigalit's words */}
        <div className="page-width space-y-24 py-20 md:space-y-32 md:py-28">
          <Chapter number="01" title={copy.chapters[0].title}>
            <p>{copy.chapters[0].body}</p>
            <PullQuote person={LEADER}>{QUOTES.challenge}</PullQuote>
          </Chapter>

          <Chapter number="02" title={copy.chapters[1].title}>
            <p>{copy.chapters[1].body}</p>
            <PullQuote person={LEADER}>{QUOTES.hebrew}</PullQuote>
            <div className="mx-auto max-w-xl pt-2">
              <ExampleCallCard call={websiteCall} />
            </div>
          </Chapter>

          <Chapter number="03" title={copy.chapters[2].title}>
            <p>{copy.chapters[2].body}</p>
            <PullQuote person={LEADER}>{QUOTES.handoff}</PullQuote>
          </Chapter>

          <Chapter number="04" title={copy.chapters[3].title}>
            <p>{copy.chapters[3].body}</p>
            <PullQuote person={LEADER}>{QUOTES.control}</PullQuote>
            <RecordedCalls />
          </Chapter>
        </div>

        {/* How it works */}
        <section className="border-y border-stone-200 bg-stone-50">
          <div className="page-width py-20 md:py-24">
            <p className="font-mono text-sm text-blue-700">
              {t("how.eyebrow")}
            </p>
            <h2 className="mt-2 max-w-2xl text-3xl leading-tight font-medium tracking-tight text-black md:text-4xl">
              {t("how.title")}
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
          prompt={t("cta.prompt")}
        />
      </main>
      <Footer />
    </>
  );
}
