import { ArrowRight, Check, Info, Plug, Send, Zap } from "lucide-react";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import Image from "next/image";

import { ClosingCta } from "@/components/ClosingCta";
import { CustomAccordion } from "@/components/CustomAccordion";
import Footer from "@/components/Footer";
import { AgentGallery } from "@/components/agents/AgentGallery";
import {
  EYEBROW,
  H2,
  PRIMARY_BUTTON,
  SECONDARY_BUTTON,
} from "@/components/section-styles";
import { ClientMessages } from "@/i18n/client-messages";
import { Link } from "@/i18n/navigation";
import { toLocale } from "@/i18n/routing";
import {
  PIPELINE_MODELS,
  REALTIME_MODELS,
  VOICE_MODELS,
  exampleAgents,
  sampleLanguages,
  type Model,
} from "@/lib/agents";
import { clientEnv } from "@/lib/env";
import { homeFaqs } from "@/lib/faqs";
import { pageMetadata } from "@/lib/seo";
import { buildAgentHref } from "@/lib/solutions";

import { jsxText } from "@/i18n/jsx-text";

import type { LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import type { ReactNode } from "react";

/**
 * /product/agents, the Product menu's Agents page, after ElevenLabs' voice
 * agents page (elevenlabs.io/voice-agents): example agents up top, then the
 * models, personality, languages and FAQ. Visuals are drawn in code; the
 * owner's app screenshots are for planning only. The words are in
 * messages/<locale>/AgentsPage.json and Agents.json.
 */

const name = clientEnv.NEXT_PUBLIC_PROJECT_NAME;

// "OpenAI, Google, xAI, Cartesia and Soniox", read from the model lists so
// the sentence can't drift from them.
const makers = [
  ...new Set(
    [...REALTIME_MODELS, ...PIPELINE_MODELS, ...VOICE_MODELS].map(
      (model) => model.maker,
    ),
  ),
];
type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "AgentsPage.seo" });
  return pageMetadata({
    title: t("title"),
    description: t("description", { name }),
    path: "/product/agents",
    locale,
  });
}

const FAQ_IDS = ["modes", "languages", "plans"] as const;

function ModelList({
  label,
  models,
  beta,
}: {
  label: string;
  models: Model[];
  beta: string;
}) {
  return (
    <div>
      <p className="text-xs font-medium text-stone-500">{label}</p>
      <ul className="mt-2 divide-y divide-stone-200 border-y border-stone-200">
        {models.map((model) => (
          <li
            key={model.name}
            className="flex flex-wrap items-center gap-x-2 gap-y-1 py-2.5"
          >
            <span className="text-[15px] text-stone-900">{model.name}</span>
            <span className="text-sm text-stone-500">{model.maker}</span>
            {model.beta && (
              <span className="ms-auto rounded-full border border-stone-300 px-2 py-0.5 text-[11px] font-medium tracking-wide text-stone-600 uppercase">
                {beta}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ModeCard({
  icon: Icon,
  title,
  tag,
  body,
  children,
}: {
  icon: LucideIcon;
  title: string;
  tag: string;
  body: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6 rounded-2xl border border-stone-200 bg-white p-6 md:p-8">
      <div>
        <span className="flex size-10 items-center justify-center rounded-xl bg-[linear-gradient(140deg,#44b4ff_0%,#2563eb_55%,#1a0d8a_100%)] text-white">
          <Icon aria-hidden className="size-5" />
        </span>
        <h3 className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-2xl font-medium tracking-tight text-black">
          {title}
          <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-medium tracking-normal text-stone-600">
            {tag}
          </span>
        </h3>
        <p className="mt-2 text-[15px] text-stone-600">{body}</p>
      </div>
      {children}
    </div>
  );
}

function PromptField({ label, text }: { label: string; text: string }) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.06)]">
      <p className="text-xs font-medium text-blue-700">{label}</p>
      <p className="mt-2 text-[15px] leading-relaxed text-stone-800">{text}</p>
    </div>
  );
}

export default async function AgentsPage({ params }: Props) {
  setRequestLocale(toLocale((await params).locale));
  const t = await getTranslations("AgentsPage");
  const messages = await getMessages();
  const copy = messages.AgentsPage;
  const faqs = [
    ...FAQ_IDS.map((id) => ({ id, ...copy.faq.items[id] })),
    ...homeFaqs(messages.Faqs).filter((faq) => faq.id === "ai-voice-demo"),
  ];
  const beta = t("models.beta");
  return (
    <>
      <main className="bg-white font-sans text-[#1A1A1A]">
        {/* Hero */}
        <section className="page-width pt-32 pb-12 text-center md:pt-40 md:pb-16">
          <p className={EYEBROW}>{t("hero.eyebrow")}</p>
          <h1 className="mx-auto mt-4 max-w-4xl text-4xl leading-[1.05] font-medium tracking-tight text-balance text-black sm:text-5xl lg:text-6xl">
            {t("hero.title")}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-stone-600 md:text-xl">
            {t("hero.body")}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={buildAgentHref()} className={PRIMARY_BUTTON}>
              {t("hero.cta")}
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-1"
              />
            </a>
            <Link href="/#live-demo" className={SECONDARY_BUTTON}>
              {t("hero.demo")}
            </Link>
          </div>
        </section>

        {/* Example agents */}
        <section aria-labelledby="examples" className="pb-20 md:pb-28">
          <h2 id="examples" className="sr-only">
            {t("examples.title")}
          </h2>
          <ClientMessages namespaces={["AgentGallery"]}>
            <AgentGallery agents={exampleAgents(messages.Agents)} />
          </ClientMessages>
          <p className="page-width mt-2 text-center text-sm text-stone-500">
            {t("examples.caption")}
          </p>
        </section>

        {/* Models */}
        <section className="border-y border-stone-200 bg-stone-50">
          <div className="page-width py-20 md:py-28">
            <p className={EYEBROW}>{t("models.eyebrow")}</p>
            <h2 className={`mt-3 max-w-2xl ${H2}`}>{t("models.title")}</h2>
            <p className="mt-4 max-w-3xl text-lg text-stone-600">
              {jsxText((v) => t.rich("models.body", v), {
                name,
                makers: t("models.makers", {
                  list: makers.slice(0, -1).join(", "),
                  last: makers.at(-1) ?? "",
                }),
              })}
            </p>
            <div className="mt-12 grid gap-5 md:grid-cols-2">
              <ModeCard
                icon={Zap}
                title={t("models.realtime.title")}
                tag={t("models.realtime.tag")}
                body={t("models.realtime.body")}
              >
                <ModelList
                  label={t("models.lists.models")}
                  models={REALTIME_MODELS}
                  beta={beta}
                />
              </ModeCard>
              <ModeCard
                icon={Send}
                title={t("models.pipeline.title")}
                tag={t("models.pipeline.tag")}
                body={t("models.pipeline.body")}
              >
                <ModelList
                  label={t("models.lists.aiModels")}
                  models={PIPELINE_MODELS}
                  beta={beta}
                />
                <ModelList
                  label={t("models.lists.voiceModels")}
                  models={VOICE_MODELS}
                  beta={beta}
                />
                {/* The owner (2026-10-07): customers can ask for any model,
                    and Hyper adds it, on dedicated hardware if they want. */}
                <div className="flex gap-3 rounded-xl border border-dashed border-violet-300 bg-violet-50/60 p-4">
                  <Plug
                    aria-hidden
                    className="mt-0.5 size-5 shrink-0 text-violet-700"
                  />
                  <div>
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[15px] font-medium text-stone-900">
                      {t("models.byom.title")}
                      <span className="rounded-full bg-violet-100 px-2 py-0.5 text-[11px] font-medium tracking-wide text-violet-800">
                        {t("models.byom.tag")}
                      </span>
                    </p>
                    <p className="mt-1 text-sm text-stone-600">
                      {t("models.byom.body")}
                    </p>
                    <Link
                      href="/contact-us"
                      className="mt-0.5 -mb-1.5 inline-flex items-center gap-1 py-2.5 text-sm font-medium text-violet-800 underline-offset-4 hover:underline"
                    >
                      {t("models.byom.cta")}
                      <ArrowRight aria-hidden className="size-3.5" />
                    </Link>
                  </div>
                </div>
              </ModeCard>
            </div>
            <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-blue-200 bg-blue-50 p-5 sm:flex-row sm:items-center sm:justify-between md:p-6">
              <p className="flex items-center gap-3 text-base font-medium text-blue-950">
                <Info aria-hidden className="size-5 shrink-0 text-blue-700" />
                {t("models.plans")}
              </p>
              <Link
                href="/pricing"
                className={`${PRIMARY_BUTTON} shrink-0 self-start sm:self-auto`}
              >
                {t("models.seePlans")}
                <ArrowRight
                  aria-hidden
                  className="size-4 transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </section>

        {/* Personality */}
        <section className="page-width grid items-center gap-10 py-20 md:py-28 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <p className={EYEBROW}>{t("personality.eyebrow")}</p>
            <h2 className={`mt-3 ${H2}`}>{t("personality.title")}</h2>
            <p className="mt-4 max-w-xl text-lg text-stone-600">
              {t("personality.body")}
            </p>
          </div>
          <div className="space-y-4">
            <PromptField
              label={t("personality.voiceStyle.label")}
              text={t("personality.voiceStyle.text")}
            />
            <PromptField
              label={t("personality.strategy.label")}
              text={t("personality.strategy.text")}
            />
          </div>
        </section>

        {/* Languages */}
        <section className="overflow-hidden border-y border-stone-200 bg-stone-50">
          <div className="page-width grid items-center gap-10 py-20 md:py-28 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className={EYEBROW}>{t("languages.eyebrow")}</p>
              <h2 className={`mt-3 ${H2}`}>{t("languages.title")}</h2>
              <p className="mt-4 max-w-xl text-lg text-stone-600">
                {t("languages.body")}
              </p>
              <ul className="mt-6 space-y-3">
                {copy.languages.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-3 text-base font-medium text-black"
                  >
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-blue-700 text-white">
                      <Check aria-hidden className="size-3.5" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <ul className="mt-8 flex flex-wrap gap-2">
                {sampleLanguages(messages.Agents).map((language) => (
                  <li
                    key={language}
                    className="rounded-full border border-stone-200 bg-white px-3 py-1.5 text-sm text-stone-700"
                  >
                    {language}
                  </li>
                ))}
                <li className="px-1 py-1.5 text-sm text-stone-500">
                  {t("languages.more")}
                </li>
              </ul>
            </div>
            <Image
              src="/world_map.svg"
              alt=""
              width={1305}
              height={1305}
              className="mx-auto w-full max-w-md"
            />
          </div>
        </section>

        {/* FAQ */}
        <section className="page-width py-20 md:py-28">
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
        </section>

        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
