import {
  ArrowRight,
  ClipboardList,
  PhoneForwarded,
  PhoneOff,
  Quote,
} from "lucide-react";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import Image from "next/image";

import { CustomAccordion } from "@/components/CustomAccordion";
import Footer from "@/components/Footer";
import { HeroGrid } from "@/components/Hero/HeroGrid";
import { INTEGRATIONS } from "@/components/Hero/integrations";
import {
  BAND_GREY,
  EYEBROW,
  H2,
  PRIMARY_BUTTON,
  SECONDARY_BUTTON,
} from "@/components/section-styles";
import { WorkflowRun } from "@/components/workflow/WorkflowRun";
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
 * /product/workflows, the Product menu's Workflows page: a hero after
 * attio.com/platform/workflows (text beside a call running through a
 * workflow), the four node types, the tools a task can use, then an FAQ.
 * Sections alternate white and grey. The copy of the builder
 * (LiveWorkflowCanvas) was taken off as too much (owner's call,
 * 2026-10-10). Drawn in code; the owner's app screenshots are for planning
 * only.
 * The owner asked for no templates section and no ClosingCta here. Human
 * handoff (the Transfer node) and tools like booking or CRM updates live on
 * this page rather than pages of their own (owner's call, 2026-10-05).
 * The words are in messages/<locale>/WorkflowsPage.json.
 */

const name = clientEnv.NEXT_PUBLIC_PROJECT_NAME;

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "WorkflowsPage.seo" });
  return pageMetadata({
    title: t("title"),
    description: t("description", { name }),
    path: "/product/workflows",
    locale,
  });
}

// The app's four node types, colored like the nodes on the canvas above.
const NODES = [
  { id: "say", icon: Quote, iconStyle: "bg-orange-50 text-orange-500" },
  { id: "task", icon: ClipboardList, iconStyle: "bg-sky-50 text-sky-600" },
  {
    id: "transfer",
    icon: PhoneForwarded,
    iconStyle: "bg-amber-50 text-amber-700",
  },
  { id: "end", icon: PhoneOff, iconStyle: "bg-red-50 text-red-600" },
] as const;

const FAQ_IDS = ["no-code", "agents"] as const;

export default async function WorkflowsPage({ params }: Props) {
  setRequestLocale(toLocale((await params).locale));
  const t = await getTranslations("WorkflowsPage");
  const messages = await getMessages();
  const copy = messages.WorkflowsPage;
  const nodes = NODES.map(({ id, ...node }) => ({
    ...node,
    ...copy.nodes.items[id],
  }));
  const faqs = [
    ...FAQ_IDS.map((id) => ({ id, ...copy.faq.items[id] })),
    ...homeFaqs(messages.Faqs).filter((faq) => faq.id === "setup-time"),
  ];
  return (
    <>
      <main className="bg-white font-sans text-[#1A1A1A]">
        {/* Hero: the pitch beside a call running through a workflow */}
        <section className="relative isolate overflow-hidden bg-white">
          <HeroGrid />
          <div className="page-width grid items-center gap-14 pt-32 pb-20 md:pt-40 md:pb-28 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
            <div>
              <span className="inline-flex rounded-full border border-stone-200 bg-white px-3 py-1 text-sm font-medium text-stone-700">
                {t("hero.pill")}
              </span>
              <h1 className="mt-5 max-w-xl text-4xl leading-[1.05] font-medium tracking-tight text-balance text-black sm:text-5xl lg:text-6xl">
                {t("hero.title")}
              </h1>
              <p className="mt-6 max-w-lg text-lg text-stone-600 md:text-xl">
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
                <Link href="/#live-demo" className={SECONDARY_BUTTON}>
                  {t("hero.demo")}
                </Link>
              </div>
            </div>
            <ClientMessages namespaces={["WorkflowRun"]}>
              <WorkflowRun />
            </ClientMessages>
          </div>
        </section>

        {/* Nodes */}
        <section className={BAND_GREY}>
          <div className="page-width py-20 md:py-28">
            <p className={EYEBROW}>{t("nodes.eyebrow")}</p>
            <h2
              className={cn(
                H2,
                "mt-3 lg:text-4xl lg:whitespace-nowrap xl:text-5xl",
              )}
            >
              {t("nodes.title")}
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-stone-600">
              {t("nodes.body")}
            </p>
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {nodes.map(
                ({ icon: Icon, iconStyle, title: nodeTitle, body }) => (
                  <li
                    key={nodeTitle}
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
                      {nodeTitle}
                    </h3>
                    <p className="mt-2 text-[15px] text-stone-600">{body}</p>
                  </li>
                ),
              )}
            </ul>
          </div>
        </section>

        {/* Tools */}
        <section>
          <div className="page-width py-20 md:py-28">
            <p className={EYEBROW}>{t("tools.eyebrow")}</p>
            <h2 className={cn(H2, "mt-3")}>{t("tools.title")}</h2>
            <p className="mt-4 max-w-2xl text-lg text-stone-600">
              {t("tools.body")}
            </p>
            <ul className="mt-12 flex flex-wrap gap-3">
              {INTEGRATIONS.map(({ id, name: appName, logo, Icon, wide }) => (
                <li
                  key={id}
                  className="flex items-center gap-2.5 rounded-xl border border-stone-200 bg-white px-4 py-3 text-[15px] text-stone-800"
                >
                  {Icon ? (
                    <Icon className="size-5 text-stone-700" />
                  ) : (
                    <Image
                      src={logo!}
                      alt=""
                      width={20}
                      height={20}
                      aria-hidden
                      className={cn(
                        "object-contain",
                        wide ? "h-5 w-7" : "size-5",
                      )}
                    />
                  )}
                  {appName}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className={BAND_GREY}>
          <div className="page-width grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_2fr] lg:gap-16">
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
