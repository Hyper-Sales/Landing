import { ArrowRight, BookOpen, Sparkles } from "lucide-react";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";

import { CustomAccordion } from "@/components/CustomAccordion";
import Footer from "@/components/Footer";
import { WidgetBrowser } from "@/components/deploy/WidgetBrowser";
import { WidgetHero } from "@/components/deploy/WidgetHero";
import { WidgetLayers } from "@/components/deploy/WidgetLayers";
import {
  BAND_GREY,
  EYEBROW,
  H2,
  PRIMARY_BUTTON,
  SECONDARY_BUTTON,
} from "@/components/section-styles";
import { ClientMessages } from "@/i18n/client-messages";
import { Link } from "@/i18n/navigation";
import { toLocale } from "@/i18n/routing";
import { clientEnv } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";
import { buildAgentHref } from "@/lib/solutions";
import { cn } from "@/lib/utils";

import { jsxText } from "@/i18n/jsx-text";

import type { Metadata } from "next";

/**
 * /product/website-widget, the Deploy column's Website widget page. The
 * widget is a channel like a phone number: it runs a workflow, and the
 * workflow runs the agent. Claims are the owner's (2026-10-05): visitors
 * talk in the browser, any number of widgets each with its own workflow,
 * and it reads each page of the site. The homepage live demo is itself a
 * widget (components/LiveDemo runs on NEXT_PUBLIC_WIDGET_ID).
 * The hero is after attio.com/platform/web-agent (WidgetHero); the drawn
 * insurance page sits right below it (owner's call, 2026-10-10). Sections
 * alternate white and grey. The words are in
 * messages/<locale>/WidgetPage.json.
 */

const name = clientEnv.NEXT_PUBLIC_PROJECT_NAME;

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "WidgetPage.seo" });
  return pageMetadata({
    title: t("title"),
    description: t("description", { name }),
    path: "/product/website-widget",
    locale,
  });
}

// The script tag from the app's integration guide, with a placeholder ID.
const SNIPPET = [
  '<script src="https://widgets.hyper-sales.com/widget.js" async></script>',
  '<hyper-sales-widget widget-id="your-widget-id"></hyper-sales-widget>',
];

const EXAMPLES = [
  { page: "example.com/car-insurance", workflow: "sales" },
  { page: "example.com/claims", workflow: "claims" },
  { page: "example.com/help", workflow: "support" },
] as const;

const FAQ_IDS = [
  "install",
  "appearance",
  "own-button",
  "many",
  "page",
] as const;

export default async function WebsiteWidgetPage({ params }: Props) {
  setRequestLocale(toLocale((await params).locale));
  const t = await getTranslations("WidgetPage");
  const copy = (await getMessages()).WidgetPage;
  const faqs = FAQ_IDS.map((id) => ({ id, ...copy.faq.items[id] }));
  return (
    <>
      <main className="bg-white font-sans text-[#1A1A1A]">
        <WidgetHero label={t("hero.label")}>
          <h1 className="max-w-4xl text-4xl leading-[1.05] font-medium tracking-tight text-balance text-black sm:text-5xl lg:text-6xl">
            {t("hero.title")}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-balance text-stone-600 md:text-xl">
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
        </WidgetHero>

        {/* The widget on a page */}
        <section className={BAND_GREY}>
          <div className="page-width py-20 md:py-28">
            <div className="mx-auto max-w-4xl">
              <ClientMessages namespaces={["WidgetPage"]}>
                <WidgetBrowser />
              </ClientMessages>
              <p className="mt-4 text-center text-sm text-stone-500">
                {t("exampleCaption")}
              </p>
            </div>
          </div>
        </section>

        {/* Setup */}
        <section>
          <div className="page-width grid items-center gap-10 py-20 md:py-28 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
            <div>
              <p className={EYEBROW}>{t("setup.eyebrow")}</p>
              <h2 className={cn(H2, "mt-3")}>{t("setup.title")}</h2>
              <p className="mt-4 max-w-xl text-lg text-stone-600">
                {t("setup.body")}
              </p>
            </div>
            <figure className="min-w-0 overflow-hidden rounded-2xl bg-[#0b1033] text-start shadow-[0_24px_48px_-24px_rgba(15,23,42,0.4)]">
              <figcaption className="border-b border-white/10 px-5 py-3 text-xs font-medium text-white/60">
                {t("setup.codeLabel")}
              </figcaption>
              <pre className="overflow-x-auto px-5 py-4 text-[13px] leading-relaxed text-sky-100">
                <code>{SNIPPET.join("\n")}</code>
              </pre>
            </figure>
          </div>
        </section>

        {/* Many widgets */}
        <section className={BAND_GREY}>
          <div className="page-width py-20 md:py-28">
            <p className={EYEBROW}>{t("widgets.eyebrow")}</p>
            <h2 className={cn(H2, "mt-3")}>{t("widgets.title")}</h2>
            <p className="mt-4 max-w-2xl text-lg text-stone-600">
              {t("widgets.body")}
            </p>
            <ul className="mt-12 grid gap-5 md:grid-cols-3">
              {EXAMPLES.map((example) => (
                <li
                  key={example.page}
                  className="flex flex-col gap-3 rounded-2xl border border-stone-200 bg-white p-5"
                >
                  <span className="w-fit truncate rounded-md bg-stone-100 px-2.5 py-1 font-mono text-xs text-stone-600">
                    {example.page}
                  </span>
                  <ArrowRight
                    aria-hidden
                    className="size-4 rotate-90 text-stone-300"
                  />
                  <span className="text-lg font-medium tracking-tight text-black">
                    {t(`widgets.examples.${example.workflow}`)}
                    <span className="block text-sm font-normal text-stone-500">
                      {t("widgets.workflow")}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-stone-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between md:p-6">
              <p className="flex items-start gap-3 text-base text-stone-800">
                <BookOpen
                  aria-hidden
                  className="mt-0.5 size-5 shrink-0 text-blue-700"
                />
                {t("widgets.reads")}
              </p>
              <Link
                href="/product/knowledge-base"
                className="-my-2.5 inline-flex shrink-0 items-center gap-1 py-2.5 text-sm font-medium text-blue-700 no-underline hover:text-blue-900"
              >
                {t("widgets.readsLink")}
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* How it works: pins while the steps play (after livekit.com) */}
        <section>
          <div className="page-width py-20 md:py-28">
            <ClientMessages namespaces={["WidgetPage"]}>
              <WidgetLayers />
            </ClientMessages>
          </div>
        </section>

        {/* You've met one, then the FAQ */}
        <div className={BAND_GREY}>
          <section className="page-width pt-20 md:pt-28">
            <div className="flex flex-col gap-4 rounded-2xl border border-blue-200 bg-blue-50 p-5 sm:flex-row sm:items-center sm:justify-between md:p-6">
              <p className="flex items-start gap-3 text-base text-blue-950">
                <Sparkles
                  aria-hidden
                  className="mt-0.5 size-5 shrink-0 text-blue-700"
                />
                <span>
                  {jsxText((v) => t.rich("metOne.text", v), {
                    name,
                    b: (chunks) => (
                      <span className="font-medium">{chunks}</span>
                    ),
                  })}
                </span>
              </p>
              <Link
                href="/#live-demo"
                className={`${PRIMARY_BUTTON} shrink-0 self-start sm:self-auto`}
              >
                {t("metOne.cta")}
                <ArrowRight
                  aria-hidden
                  className="size-4 transition-transform group-hover:translate-x-1"
                />
              </Link>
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
        </div>
      </main>
      <Footer />
    </>
  );
}
