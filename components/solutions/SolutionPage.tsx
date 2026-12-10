import { ArrowRight } from "lucide-react";
import { useLocale, useMessages, useTranslations } from "next-intl";
import Image from "next/image";

import { CallReplayCard } from "./CallReplayCard";
import { ExampleCallCard } from "./ExampleCallCard";
import { IndustryHero } from "./IndustryHero";
import { SolutionHero } from "./SolutionHero";
import { CustomAccordion } from "@/components/CustomAccordion";
import Footer from "@/components/Footer";
import { INTEGRATIONS, IntegrationIcon } from "@/components/Hero/integrations";
import { JsonLd } from "@/components/JsonLd";
import { LiveDemoPanel } from "@/components/LiveDemo";
import {
  BAND_BLUE,
  BAND_GREY,
  EYEBROW,
  H2,
  PRIMARY_BUTTON,
  SECONDARY_BUTTON,
} from "@/components/section-styles";
import { ClientMessages } from "@/i18n/client-messages";
import { jsxText } from "@/i18n/jsx-text";
import { Link } from "@/i18n/navigation";
import { callReplay } from "@/lib/call-replays";
import { demoAgent } from "@/lib/demo-agents";
import { clientEnv } from "@/lib/env";
import { homeFaqs } from "@/lib/faqs";
import { breadcrumbJsonLd } from "@/lib/seo";
import { SOLUTION_ICONS, type SolutionContent } from "@/lib/solution-content";
import {
  buildAgentHref,
  solutionCatalog,
  solutionHref,
  type SolutionEntry,
} from "@/lib/solutions";
import { cn } from "@/lib/utils";

// Shared homepage answers added to every page's FAQ.
const SHARED_FAQ_IDS = ["setup-time", "ai-voice-demo"];

const PLATFORM_LOGOS = [
  { name: "Twilio", logo: "/images/logos/twilio.svg" },
  { name: "Meta", logo: "/images/logos/meta.svg" },
  { name: "Google Cloud", logo: "/images/logos/google-cloud.svg" },
  { name: "AWS", logo: "/images/logos/aws.svg" },
];

function Breadcrumb({
  entry,
  label,
  className,
  dark = false,
}: {
  entry: SolutionEntry;
  label: string;
  className?: string;
  /** On a dark hero. */
  dark?: boolean;
}) {
  const t = useTranslations("SolutionPage.breadcrumb");
  const link = cn(
    "py-3 underline-offset-4 hover:underline",
    dark ? "hover:text-white" : "hover:text-black",
  );
  return (
    <nav
      aria-label={t("label")}
      className={cn("text-sm", dark ? "text-white/60" : "text-stone-500")}
    >
      <ol className={cn("flex flex-wrap items-center gap-2", className)}>
        <li>
          <Link href="/solutions" className={link}>
            {t("solutions")}
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link href={`/solutions#${entry.kind}`} className={link}>
            {label}
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li
          aria-current="page"
          className={dark ? "text-white" : "text-stone-900"}
        >
          {entry.title}
        </li>
      </ol>
    </nav>
  );
}

export function SolutionPage({
  entry,
  content,
}: {
  entry: SolutionEntry;
  content: SolutionContent;
}) {
  const t = useTranslations("SolutionPage");
  const seo = useTranslations("Seo");
  const messages = useMessages();
  const locale = useLocale();
  const kind = solutionCatalog(messages.Solutions).SOLUTION_KINDS[entry.kind];
  const integrations = content.integrations
    .map((id) => INTEGRATIONS.find((integration) => integration.id === id))
    .filter((integration) => integration !== undefined);
  const build = buildAgentHref(entry.prompt, content.integrations);
  const replay = callReplay(entry.slug, locale);
  const faqs = [
    ...content.faqs.map((faq, index) => ({ id: `faq-${index}`, ...faq })),
    ...homeFaqs(messages.Faqs).filter((faq) => SHARED_FAQ_IDS.includes(faq.id)),
  ];
  const related = kind.entries.filter((other) => other.slug !== entry.slug);
  const useCase = entry.kind === "use-cases";
  // A use case with its own demo agent has the live demo on its page.
  const agent = useCase
    ? demoAgent(messages.DemoAgents, entry.slug)
    : undefined;
  const stepItems: { title: string; body: string }[] = t.raw("steps.items");

  const breadcrumbData = (
    <JsonLd
      data={breadcrumbJsonLd(
        [
          { name: seo("home"), path: "/" },
          { name: t("breadcrumb.solutions"), path: "/solutions" },
          { name: entry.title, path: solutionHref(entry) },
        ],
        locale,
      )}
    />
  );

  const buildArrow = (
    <ArrowRight
      aria-hidden
      className="size-4 transition-transform group-hover:translate-x-1"
    />
  );

  // "Start from this prompt", just above the related use cases on use-case
  // pages. Industry pages open with it instead (IndustryHero).
  const promptSection = (
    <section className="page-width">
      <div className="rounded-[28px] bg-stone-50 p-6 sm:p-10 lg:p-14">
        <p className={EYEBROW}>{t("prompt.eyebrow")}</p>
        <blockquote className="mt-4 max-w-4xl text-2xl leading-snug tracking-tight text-black md:text-3xl">
          {jsxText((v) => t.rich("prompt.quoted", v), { text: entry.prompt })}
        </blockquote>
        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm text-stone-500">{t("prompt.connects")}</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {integrations.map((integration) => (
                <li
                  key={integration.id}
                  className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-3 py-1.5 text-sm text-stone-700"
                >
                  <IntegrationIcon integration={integration} size="menu" />
                  {integration.name}
                </li>
              ))}
            </ul>
          </div>
          <a href={build} className={`${PRIMARY_BUTTON} shrink-0 self-start`}>
            {t("prompt.build")}
            {buildArrow}
          </a>
        </div>
      </div>
    </section>
  );

  const taskCards = (
    <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {content.tasks.map(({ icon: Icon, title, body }) => (
        <li key={title} className="rounded-2xl border border-stone-200 p-6">
          <span className="flex size-10 items-center justify-center rounded-xl bg-[linear-gradient(140deg,#44b4ff_0%,#2563eb_55%,#1a0d8a_100%)] text-white">
            <Icon aria-hidden className="size-5" />
          </span>
          <h3 className="mt-5 text-lg font-medium tracking-tight text-black">
            {title}
          </h3>
          <p className="mt-2 text-[15px] text-stone-600">{body}</p>
        </li>
      ))}
    </ul>
  );

  const steps = (
    <>
      <p className={EYEBROW}>{t("steps.eyebrow")}</p>
      <h2 className={`mt-3 max-w-2xl ${H2}`}>{t("steps.title")}</h2>
      <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {stepItems.map((step, index) => (
          <li key={step.title} className="border-t border-stone-300 pt-5">
            <span className="text-sm font-medium text-blue-700">
              {jsxText((v) => t.rich("steps.step", v), { n: index + 1 })}
            </span>
            <h3 className="mt-2 text-lg font-medium tracking-tight text-black">
              {step.title}
            </h3>
            <p className="mt-2 text-[15px] text-stone-600">{step.body}</p>
          </li>
        ))}
      </ol>
    </>
  );

  const note = content.note && (
    <div className="flex flex-col gap-4 rounded-2xl border border-blue-200 bg-blue-50 p-6 md:flex-row md:items-center md:justify-between">
      <p className="text-[15px] text-blue-950">{content.note.text}</p>
      <Link
        href={content.note.href}
        className="-my-3 inline-flex shrink-0 items-center gap-1 py-3 text-sm font-medium text-blue-700 no-underline hover:text-blue-900"
      >
        {content.note.cta}
        <ArrowRight aria-hidden className="size-4" />
      </Link>
    </div>
  );

  const faqSection = (
    <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
      <div>
        <p className={EYEBROW}>{t("faq.eyebrow")}</p>
        <h2 className={`mt-3 ${H2}`}>{t("faq.title")}</h2>
        <p className="mt-4 text-stone-600">
          {jsxText((v) => t.rich("faq.more", v), {
            link: (chunks) => (
              <Link
                href="/contact-us"
                className="text-blue-700 underline-offset-4 hover:underline"
              >
                {chunks}
              </Link>
            ),
          })}
        </p>
      </div>
      <CustomAccordion items={faqs} />
    </div>
  );

  const relatedList = (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-2xl font-medium tracking-tight text-black md:text-3xl">
          {jsxText((v) => t.rich("related.more", v), {
            kind: kind.label.toLowerCase(),
          })}
        </h2>
        <Link
          href={`/solutions#${entry.kind}`}
          className="-my-3 inline-flex items-center gap-1 py-3 text-sm font-medium text-blue-700 no-underline hover:text-blue-900"
        >
          {jsxText((v) => t.rich("related.all", v), {
            kind: kind.label.toLowerCase(),
          })}
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((other) => {
          const Icon = SOLUTION_ICONS[other.slug];
          return (
            <li key={other.slug}>
              <Link
                href={solutionHref(other)}
                className="group flex h-full items-start gap-4 rounded-2xl border border-stone-200 bg-white p-5 no-underline transition-colors hover:border-stone-300"
              >
                {Icon && (
                  <Icon
                    aria-hidden
                    className="mt-0.5 size-5 shrink-0 text-blue-700"
                  />
                )}
                <span>
                  <span className="flex items-center gap-1 font-medium tracking-tight text-black">
                    {other.title}
                    <ArrowRight
                      aria-hidden
                      className="size-4 text-stone-400 transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                  <span className="mt-1 block text-sm text-stone-600">
                    {other.summary}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );

  // Industry pages (the owner's design, 2026-10-10): the prompt is the hero,
  // and sections alternate white, grey and Hyper blue. They end on the other
  // industries, with no closing panel (owner's call, 2026-10-10).
  if (!useCase) {
    return (
      <>
        <main className="bg-white font-sans text-[#1A1A1A]">
          {breadcrumbData}
          {content.hero ? (
            // The photo hero (pilot: insurance, 2026-12-04); the prompt
            // that used to be the hero follows it.
            <>
              <SolutionHero
                art={content.hero}
                breadcrumb={
                  <Breadcrumb entry={entry} label={kind.label} dark />
                }
                headline={content.headline}
                summary={entry.summary}
                buildHref={build}
              />
              <ClientMessages namespaces={["SolutionPage", "PromptBox"]}>
                <IndustryHero
                  prompt={entry.prompt}
                  integrations={content.integrations}
                />
              </ClientMessages>
            </>
          ) : (
            <ClientMessages namespaces={["SolutionPage", "PromptBox"]}>
              <IndustryHero
                breadcrumb={
                  <Breadcrumb
                    entry={entry}
                    label={kind.label}
                    className="justify-center"
                  />
                }
                headline={content.headline}
                summary={entry.summary}
                prompt={entry.prompt}
                integrations={content.integrations}
              />
            </ClientMessages>
          )}

          {/* An example call, on Hyper blue */}
          <section className={BAND_BLUE}>
            <div
              className={cn(
                "page-width grid items-center gap-12 py-20 md:py-28 lg:gap-16",
                // The app's call window needs room: it takes about 60%
                // of the band, the example card about half.
                replay
                  ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-12"
                  : "lg:grid-cols-[1fr_1.1fr]",
              )}
            >
              <div>
                <p className="text-xs font-medium tracking-[1px] text-white/60 uppercase">
                  {t("industry.callEyebrow")}
                </p>
                <h2 className="mt-3 text-3xl leading-tight font-medium tracking-tight text-balance md:text-4xl lg:text-5xl">
                  {t("industry.callTitle")}
                </h2>
                <p className="mt-5 max-w-md text-lg text-white/75">
                  {t("industry.callBody")}
                </p>
                <a
                  href={build}
                  className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-black no-underline transition-colors hover:bg-stone-100"
                >
                  {t("industry.build")}
                  {buildArrow}
                </a>
              </div>
              {replay ? (
                <CallReplayCard data={replay} />
              ) : (
                <ExampleCallCard call={content.call} />
              )}
            </div>
          </section>

          {/* What it handles, led by the overview */}
          <section className="page-width py-20 md:py-28">
            <p className={EYEBROW}>{t("handles.eyebrow")}</p>
            <h2 className={`mt-3 max-w-2xl ${H2}`}>{t("handles.title")}</h2>
            <p className="mt-5 max-w-3xl text-lg text-stone-600 md:text-xl">
              {content.intro}
            </p>
            {taskCards}
          </section>

          <section className={BAND_GREY}>
            <div className="page-width py-20 md:py-28">{steps}</div>
          </section>

          <WhyHyper />

          <section className="page-width space-y-16 py-20 md:py-28">
            {note}
            {faqSection}
          </section>

          <section className={BAND_GREY}>
            <div className="page-width py-16 md:py-20">{relatedList}</div>
          </section>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <main className="bg-white font-sans text-[#1A1A1A]">
        {breadcrumbData}
        {/* Hero: the photo hero once the page has its photo. */}
        {content.hero ? (
          <SolutionHero
            art={content.hero}
            breadcrumb={<Breadcrumb entry={entry} label={kind.label} dark />}
            headline={content.headline}
            summary={entry.summary}
            buildHref={build}
            buildLabel={t("useCase.build")}
            demo={{
              href: agent ? "#live-demo" : "/#live-demo",
              label: t("useCase.demo"),
            }}
          />
        ) : (
          <section
            className={cn(
              "page-width grid items-center gap-12 pt-32 pb-16 md:pt-40 lg:gap-16 lg:pb-24",
              // The app's call window needs more room than the example
              // card: side by side only from xl, and wider there.
              replay
                ? "xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]"
                : "lg:grid-cols-[1.05fr_1fr]",
            )}
          >
            <div>
              <Breadcrumb entry={entry} label={kind.label} />
              <h1 className="mt-5 text-4xl leading-[1.05] font-medium tracking-tight text-black sm:text-5xl lg:text-6xl">
                {content.headline}
              </h1>
              <p className="mt-6 max-w-xl text-lg text-stone-600 md:text-xl">
                {entry.summary}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={build} className={PRIMARY_BUTTON}>
                  {t("useCase.build")}
                  {buildArrow}
                </a>
                <Link
                  href={agent ? "#live-demo" : "/#live-demo"}
                  className={SECONDARY_BUTTON}
                >
                  {t("useCase.demo")}
                </Link>
              </div>
            </div>
            {replay ? (
              <div className="mx-auto w-full max-w-2xl min-w-0 xl:max-w-none">
                <CallReplayCard data={replay} />
              </div>
            ) : (
              <ExampleCallCard call={content.call} />
            )}
          </section>
        )}

        {/* Live demo with this use case's own agent */}
        {agent && (
          <section
            id="live-demo"
            className="flex scroll-mt-16 flex-col items-center pt-8 md:pt-12"
          >
            <p className={EYEBROW}>{t("useCase.liveEyebrow")}</p>
            <h2 className={`mt-3 px-[4vw] text-center ${H2}`}>
              {jsxText((v) => t.rich("useCase.talkTo", v), {
                name: agent.name,
              })}
            </h2>
            <ClientMessages namespaces={["LiveDemo"]}>
              <LiveDemoPanel
                widgetId={agent.widgetId}
                color={agent.color}
                colorShift={agent.colorShift}
                agentLabel={agent.label}
              />
            </ClientMessages>
          </section>
        )}

        {/* Overview */}
        <section className="border-y border-stone-200 bg-stone-50">
          <div className="page-width grid gap-6 py-16 md:py-20 lg:grid-cols-[1fr_2.2fr] lg:gap-16">
            <p className={EYEBROW}>{t("useCase.overview")}</p>
            <p className="text-2xl leading-snug tracking-tight text-black md:text-3xl">
              {content.intro}
            </p>
          </div>
        </section>

        {/* Tasks */}
        <section className="page-width py-20 md:py-28">
          <p className={EYEBROW}>{t("handles.eyebrow")}</p>
          <h2 className={`mt-3 max-w-2xl ${H2}`}>{t("handles.title")}</h2>
          {taskCards}
        </section>

        {/* How it works */}
        <section className="page-width py-20 md:py-28">{steps}</section>

        {/* Note */}
        {note && (
          <section className="page-width pt-20 md:pt-28">{note}</section>
        )}

        {/* FAQ */}
        <section className="page-width py-20 md:py-28">{faqSection}</section>

        {/* The prompt, just above the related use cases */}
        <div className="pb-16 md:pb-24">{promptSection}</div>

        {/* Related; use-case pages end here (the owner's call). */}
        <section className="page-width pb-20 md:pb-28">{relatedList}</section>
      </main>
      <Footer />
    </>
  );
}

/** "More than a voice that answers": industry pages only (the owner's call). */
function WhyHyper() {
  const t = useTranslations("SolutionPage.why");
  const reasons: { title: string; body: string }[] = t.raw("reasons");
  return (
    <section className="bg-[#0b1033] text-white">
      <div className="page-width py-20 md:py-28">
        <p className="text-xs font-medium tracking-[1px] text-white/60 uppercase">
          {jsxText((v) => t.rich("eyebrow", v), {
            name: clientEnv.NEXT_PUBLIC_PROJECT_NAME,
          })}
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl leading-tight font-medium tracking-tight md:text-4xl lg:text-5xl">
          {t("title")}
        </h2>
        <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2">
          {reasons.map((reason, index) => (
            <li key={reason.title} className="bg-[#0b1033] p-6 md:p-8">
              <span className="font-mono text-sm text-sky-300">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-xl font-medium tracking-tight">
                {reason.title}
              </h3>
              <p className="mt-2 text-[15px] text-white/70">{reason.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col gap-6 rounded-2xl border border-white/10 p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div className="max-w-xl">
            <p className="text-lg font-medium tracking-tight">
              {t("platformsTitle")}
            </p>
            <p className="mt-1 text-[15px] text-white/70">
              {t("platformsBody")}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {PLATFORM_LOGOS.map((platform) => (
              <span
                key={platform.name}
                title={platform.name}
                className="flex size-11 items-center justify-center rounded-xl bg-white"
              >
                <Image
                  src={platform.logo}
                  alt={platform.name}
                  width={24}
                  height={24}
                  className="size-6 object-contain"
                />
              </span>
            ))}
            <Link
              href="/trust"
              className="-my-3 ms-1 inline-flex items-center gap-1 py-3 text-sm font-medium text-sky-300 no-underline hover:text-white"
            >
              {t("trust")}
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
