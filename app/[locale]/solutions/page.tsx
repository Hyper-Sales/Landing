import { ArrowRight, Code2, MessageSquareText, Phone } from "lucide-react";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import Image from "next/image";

import { AgentShowcase } from "@/components/AgentShowcase";
import Footer from "@/components/Footer";
import { INTEGRATIONS, IntegrationIcon } from "@/components/Hero/integrations";
import {
  EYEBROW,
  PRIMARY_BUTTON,
  SECONDARY_BUTTON,
} from "@/components/section-styles";
import { ClientMessages } from "@/i18n/client-messages";
import { Link } from "@/i18n/navigation";
import { toLocale } from "@/i18n/routing";
import { API_DOCS_URL } from "@/lib/constants";
import { customerStoryHref, publishedStories } from "@/lib/customers";
import { clientEnv } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";
import { SOLUTION_ICONS } from "@/lib/solution-content";
import {
  buildAgentHref,
  solutionCatalog,
  solutionHref,
  type SolutionEntry,
} from "@/lib/solutions";

import { jsxText } from "@/i18n/jsx-text";

import type { Metadata } from "next";

/**
 * /solutions: the overview behind the Solutions menu, after ElevenLabs'
 * voice agents page (elevenlabs.io/voice-agents): agents by use case with
 * their workflows (the menu's Use cases heading links there), then
 * industries, channels, integrations and a customer story. The owner asked
 * for no platforms strip and no ClosingCta here, so the page ends on the
 * customer story. The words are in messages/<locale>/SolutionsPage.json.
 */

const name = clientEnv.NEXT_PUBLIC_PROJECT_NAME;

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "SolutionsPage.seo" });
  return pageMetadata({
    title: t("title"),
    description: t("description", { name }),
    path: "/solutions",
    locale,
  });
}

// Each card opens the channel's page; the API's docs are on another site.
const CHANNELS = [
  // Inbound and outbound calls share one page (owner's call, 2026-10-10).
  { id: "phone", icon: Phone, href: "/product/phone-calls" },
  { id: "widget", icon: MessageSquareText, href: "/product/website-widget" },
  { id: "api", icon: Code2, href: API_DOCS_URL, external: true },
] as const;

// This page's headings step up a breakpoint earlier than the shared H2.
const H2 =
  "text-3xl leading-tight font-medium tracking-tight text-black sm:text-4xl md:text-5xl";

function SolutionCards({ entries }: { entries: SolutionEntry[] }) {
  return (
    <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {entries.map((entry) => {
        const Icon = SOLUTION_ICONS[entry.slug];
        return (
          <li key={entry.slug}>
            <Link
              href={solutionHref(entry)}
              className="group flex h-full items-start gap-4 rounded-2xl border border-stone-200 bg-white p-5 no-underline transition-colors hover:border-stone-300"
            >
              {Icon && (
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[linear-gradient(140deg,#44b4ff_0%,#2563eb_55%,#1a0d8a_100%)] text-white">
                  <Icon aria-hidden className="size-5" />
                </span>
              )}
              <span>
                <span className="flex items-center gap-1 font-medium tracking-tight text-black">
                  {entry.title}
                  <ArrowRight
                    aria-hidden
                    className="size-4 text-stone-400 transition-transform group-hover:translate-x-0.5"
                  />
                </span>
                <span className="mt-1 block text-sm text-stone-600">
                  {entry.summary}
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default async function SolutionsPage({ params }: Props) {
  setRequestLocale(toLocale((await params).locale));
  const t = await getTranslations("SolutionsPage");
  const messages = await getMessages();
  const story = publishedStories(messages.Customers)[0];
  const { INDUSTRIES } = solutionCatalog(messages.Solutions);
  const integrations = INTEGRATIONS.filter((i) => i.id !== "api");

  return (
    <>
      <main className="bg-white font-sans text-[#1A1A1A]">
        {/* Hero */}
        <section className="page-width pt-32 pb-4 md:pt-40">
          <p className={EYEBROW}>{t("hero.eyebrow")}</p>
          <h1 className="mt-4 max-w-4xl text-4xl leading-[1.05] font-medium tracking-tight text-black sm:text-5xl lg:text-7xl">
            {t("hero.title")}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-stone-600 md:text-xl">
            {t("hero.body")}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={buildAgentHref()} className={PRIMARY_BUTTON}>
              {t("hero.cta")}
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-1"
              />
            </a>
            <Link href="/contact-us" className={SECONDARY_BUTTON}>
              {t("hero.sales")}
            </Link>
          </div>
        </section>

        <ClientMessages
          namespaces={[
            "Showcase",
            "ShowcaseWorkflows",
            "DemoAgents",
            "LiveDemo",
          ]}
        >
          <AgentShowcase />
        </ClientMessages>

        {/* Industries. The menu's Industries heading links here. */}
        <section className="border-t border-stone-200 bg-stone-50 py-20 md:py-28">
          <div className="page-width">
            <div id="industries" className="scroll-mt-28">
              <p className={EYEBROW}>{t("industries.eyebrow")}</p>
              <h2 className={`${H2} mt-3`}>{t("industries.title")}</h2>
              <SolutionCards entries={INDUSTRIES} />
            </div>
          </div>
        </section>

        {/* Channels */}
        <section className="page-width py-20 md:py-28">
          <p className={EYEBROW}>{t("channels.eyebrow")}</p>
          <h2 className={`${H2} mt-3 max-w-3xl`}>{t("channels.title")}</h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {CHANNELS.map((channel) => {
              const words = {
                title: t(`channels.items.${channel.id}.title`),
                body: t(`channels.items.${channel.id}.body`),
                cta: t(`channels.items.${channel.id}.cta`),
              };
              const className =
                "flex h-full flex-col rounded-2xl border border-stone-200 p-6 no-underline transition-colors hover:border-stone-300 hover:bg-stone-50";
              const card = (
                <>
                  <channel.icon aria-hidden className="size-6 text-blue-700" />
                  <h3 className="mt-6 text-lg font-medium tracking-tight text-black">
                    {words.title}
                  </h3>
                  <p className="mt-1 flex-1 text-[15px] text-stone-600">
                    {words.body}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-700">
                    {words.cta}
                    <ArrowRight aria-hidden className="size-4" />
                  </span>
                </>
              );
              return (
                <li key={words.title}>
                  {"external" in channel ? (
                    <a
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={className}
                    >
                      {card}
                    </a>
                  ) : (
                    <Link href={channel.href} className={className}>
                      {card}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        {/* Integrations */}
        <section className="page-width pb-20 md:pb-28">
          <div className="rounded-3xl bg-stone-50 p-6 sm:p-10">
            <h2 className="max-w-2xl text-2xl leading-tight font-medium tracking-tight text-black md:text-3xl">
              {t("integrations.title")}
            </h2>
            <p className="mt-2 max-w-2xl text-[15px] text-stone-600">
              {t("integrations.body")}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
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
        </section>

        {/* Customer story */}
        {story && (
          <section className="page-width pb-20 md:pb-28">
            <p className={EYEBROW}>{t("story.eyebrow")}</p>
            <Link
              href={customerStoryHref(story)}
              className="group mt-4 grid gap-8 rounded-3xl border border-stone-200 p-6 no-underline transition-colors hover:border-stone-300 sm:p-10 md:grid-cols-[auto_1fr] md:items-center"
            >
              <Image
                src={story.person.photo}
                alt={story.person.name}
                width={160}
                height={160}
                className="size-24 rounded-2xl object-cover md:size-40"
                style={{ objectPosition: story.person.focus }}
              />
              <div>
                <p className="text-xl leading-snug font-medium tracking-tight text-black md:text-3xl">
                  {jsxText((v) => t.rich("story.quoted", v), {
                    text: story.quote,
                  })}
                </p>
                <p className="mt-4 text-sm text-stone-600">
                  {jsxText((v) => t.rich("story.byline", v), {
                    name: story.person.name,
                    role: story.person.role,
                    b: (chunks) => (
                      <span className="font-medium text-black">{chunks}</span>
                    ),
                  })}
                </p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-blue-700">
                  {jsxText((v) => t.rich("story.read", v), {
                    company: story.company,
                  })}
                  <ArrowRight
                    aria-hidden
                    className="size-4 transition-transform group-hover:translate-x-1"
                  />
                </span>
              </div>
            </Link>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
