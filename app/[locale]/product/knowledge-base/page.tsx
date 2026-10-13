import { ArrowRight, FileText, Files, Globe, ShoppingBag } from "lucide-react";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";

import { CustomAccordion } from "@/components/CustomAccordion";
import Footer from "@/components/Footer";
import { CagRagSection } from "@/components/knowledge/CagRagSection";
import { KnowledgeBaseCanvas } from "@/components/knowledge/KnowledgeBaseCanvas";
import {
  EYEBROW,
  H2,
  PRIMARY_BUTTON,
  SECONDARY_BUTTON,
} from "@/components/section-styles";
import { ClientMessages } from "@/i18n/client-messages";
import { Link } from "@/i18n/navigation";
import { toLocale } from "@/i18n/routing";
import { clientEnv } from "@/lib/env";
import { homeFaqs } from "@/lib/faqs";
import { pageMetadata } from "@/lib/seo";
import { buildAgentHref } from "@/lib/solutions";
import { cn } from "@/lib/utils";

import { jsxText } from "@/i18n/jsx-text";

import type { Metadata } from "next";

/**
 * /product/knowledge-base, the Product menu's Knowledge base page, in the
 * same shape as /product/workflows: a live knowledge base up top, what the
 * agent can learn from, then an FAQ (no ClosingCta, like Workflows).
 * Sources are the ones the owner confirmed the app supports on 2026-10-05.
 * The words are in messages/<locale>/KnowledgePage.json.
 */

const name = clientEnv.NEXT_PUBLIC_PROJECT_NAME;

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "KnowledgePage.seo" });
  return pageMetadata({
    title: t("title"),
    description: t("description", { name }),
    path: "/product/knowledge-base",
    locale,
  });
}

// Colored like the files in the knowledge base above.
const SOURCES = [
  { id: "products", icon: ShoppingBag, iconStyle: "bg-blue-50 text-blue-600" },
  { id: "pdf", icon: FileText, iconStyle: "bg-red-50 text-red-600" },
  { id: "documents", icon: Files, iconStyle: "bg-sky-50 text-sky-700" },
  { id: "website", icon: Globe, iconStyle: "bg-green-50 text-green-700" },
] as const;

const FAQ_IDS = ["sources", "unknown", "updates"] as const;

export default async function KnowledgeBasePage({ params }: Props) {
  setRequestLocale(toLocale((await params).locale));
  const t = await getTranslations("KnowledgePage");
  const messages = await getMessages();
  const copy = messages.KnowledgePage;
  const sources = SOURCES.map(({ id, ...source }) => ({
    ...source,
    ...copy.sources.items[id],
  }));
  const faqs = [
    ...FAQ_IDS.map((id) => ({ id, ...copy.faq.items[id] })),
    ...homeFaqs(messages.Faqs).filter((faq) => faq.id === "ai-voice-demo"),
  ];
  return (
    <>
      <main className="bg-white font-sans text-[#1A1A1A]">
        {/* Hero */}
        <section className="page-width pt-32 pb-20 text-center md:pt-40 md:pb-28">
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

          <div className="mx-auto mt-14 max-w-4xl md:mt-16">
            <ClientMessages namespaces={["KnowledgePage"]}>
              <KnowledgeBaseCanvas />
            </ClientMessages>
            <p className="mt-4 text-sm text-stone-500">{t("hero.caption")}</p>
          </div>
        </section>

        {/* Sources */}
        <section className="border-y border-stone-200 bg-stone-50">
          <div className="page-width py-20 md:py-28">
            <p className={EYEBROW}>{t("sources.eyebrow")}</p>
            <h2 className={cn(H2, "mt-3")}>{t("sources.title")}</h2>
            <p className="mt-4 max-w-2xl text-lg text-stone-600">
              {t("sources.body")}
            </p>
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {sources.map(
                ({ icon: Icon, iconStyle, title: sourceTitle, body }) => (
                  <li
                    key={sourceTitle}
                    className="rounded-2xl border border-stone-200 bg-white p-6"
                  >
                    <span
                      className={cn(
                        "flex size-10 items-center justify-center rounded-xl",
                        iconStyle,
                      )}
                    >
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <h3 className="mt-5 text-lg font-medium tracking-tight text-black">
                      {sourceTitle}
                    </h3>
                    <p className="mt-2 text-[15px] text-stone-600">{body}</p>
                  </li>
                ),
              )}
            </ul>
          </div>
        </section>

        <CagRagSection />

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
      </main>
      <Footer />
    </>
  );
}
