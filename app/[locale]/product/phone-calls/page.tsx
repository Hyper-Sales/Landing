import {
  ArrowRight,
  Building2,
  CalendarClock,
  Code2,
  MessageCircle,
  Phone,
  PhoneCall,
  PhoneForwarded,
  PhoneIncoming,
  Workflow,
} from "lucide-react";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";

import { CustomAccordion } from "@/components/CustomAccordion";
import Footer from "@/components/Footer";
import { PhoneDeck } from "@/components/deploy/PhoneDeck";
import {
  EYEBROW,
  H2,
  PRIMARY_BUTTON,
  SECONDARY_BUTTON,
} from "@/components/section-styles";
import { ClientMessages } from "@/i18n/client-messages";
import { Link } from "@/i18n/navigation";
import { toLocale } from "@/i18n/routing";
import { API_DOCS_URL } from "@/lib/constants";
import { clientEnv } from "@/lib/env";
import { homeFaqs } from "@/lib/faqs";
import { pageMetadata } from "@/lib/seo";
import { buildAgentHref } from "@/lib/solutions";
import { cn } from "@/lib/utils";

import { jsxText } from "@/i18n/jsx-text";

import type { LucideIcon } from "lucide-react";
import type { Metadata } from "next";

/**
 * /product/phone-calls: the Product menu's Phone calls, one page for
 * inbound and outbound calls with a section each (#inbound, #outbound), as
 * the owner asked. The hero ends on PhoneDeck: phones showing a made-up
 * bank's calls and chats on its number (owner's design, 2026-10-10, after
 * voiceflow.com). Every claim is one the owner confirmed (2026-10-05; SMS
 * on 2026-10-10); no ClosingCta, like the other product pages. The words
 * are in messages/<locale>/PhoneCallsPage.json.
 */

const name = clientEnv.NEXT_PUBLIC_PROJECT_NAME;

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "PhoneCallsPage.seo" });
  return pageMetadata({
    title: t("title"),
    description: t("description", { name }),
    path: "/product/phone-calls",
    locale,
  });
}

type Card = {
  icon: LucideIcon;
  iconStyle: string;
  title: string;
  body: string;
  link?: { label: string; href: string };
};

type CardCopy = { title: string; body: string; link?: string };

const INBOUND = [
  {
    id: "answered",
    icon: PhoneIncoming,
    iconStyle: "bg-green-50 text-green-700",
  },
  { id: "workflow", icon: Workflow, iconStyle: "bg-sky-50 text-sky-600" },
  {
    id: "person",
    icon: PhoneForwarded,
    iconStyle: "bg-amber-50 text-amber-700",
  },
] as const;

const OUTBOUND = [
  {
    id: "scheduled",
    icon: CalendarClock,
    iconStyle: "bg-blue-50 text-blue-600",
  },
  { id: "callbacks", icon: PhoneCall, iconStyle: "bg-green-50 text-green-700" },
  {
    id: "automations",
    icon: Code2,
    iconStyle: "bg-violet-50 text-violet-600",
    href: API_DOCS_URL,
  },
] as const;

const NUMBERS = [
  { id: "get", icon: Phone, iconStyle: "bg-blue-50 text-blue-600" },
  {
    id: "whatsapp",
    icon: MessageCircle,
    iconStyle: "bg-green-50 text-green-700",
  },
] as const;

/** Joins a section's icons and styles to its cards' words. */
function withCopy(
  setup: readonly {
    id: string;
    icon: LucideIcon;
    iconStyle: string;
    href?: string;
  }[],
  copy: Record<string, CardCopy>,
): Card[] {
  return setup.map(({ id, icon, iconStyle, href }) => {
    const { title, body, link } = copy[id];
    return {
      icon,
      iconStyle,
      title,
      body,
      ...(link && href ? { link: { label: link, href } } : {}),
    };
  });
}

const FAQ_IDS = ["keep-number", "both-ways", "whatsapp"] as const;

function CardGrid({ cards }: { cards: Card[] }) {
  return (
    <ul
      className={cn(
        "mt-12 grid gap-5 sm:grid-cols-2",
        cards.length === 3 && "lg:grid-cols-3",
      )}
    >
      {cards.map(({ icon: Icon, iconStyle, title: cardTitle, body, link }) => (
        <li
          key={cardTitle}
          className="flex flex-col rounded-2xl border border-stone-200 bg-white p-6"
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
            {cardTitle}
          </h3>
          <p className="mt-2 text-[15px] text-stone-600">{body}</p>
          {link && (
            <a
              href={link.href}
              className="mt-1.5 -mb-2.5 inline-flex items-center gap-1 self-start py-2.5 text-sm font-medium text-blue-700 no-underline hover:text-blue-900"
            >
              {link.label}
              <ArrowRight aria-hidden className="size-4" />
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

export default async function PhoneCallsPage({ params }: Props) {
  const locale = toLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations("PhoneCallsPage");
  const messages = await getMessages();
  const copy = messages.PhoneCallsPage;

  const faqs = [
    ...FAQ_IDS.map((id) => ({ id, ...copy.faq.items[id] })),
    ...homeFaqs(messages.Faqs).filter((faq) => faq.id === "ai-voice-demo"),
  ];

  return (
    <>
      <main className="overflow-x-clip bg-white font-sans text-[#1A1A1A]">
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
          <nav
            aria-label={t("hero.onThisPage")}
            className="mt-6 flex justify-center gap-2 text-sm"
          >
            {[
              { label: t("hero.inbound"), href: "#inbound" },
              { label: t("hero.outbound"), href: "#outbound" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative rounded-full border border-stone-200 px-3 py-1 text-stone-600 no-underline transition-colors after:absolute after:inset-x-0 after:-inset-y-1.5 hover:border-stone-300 hover:text-stone-900"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mx-auto mt-14 max-w-6xl md:mt-16">
            <ClientMessages namespaces={["PhoneDeck"]}>
              <PhoneDeck />
            </ClientMessages>
          </div>
        </section>

        {/* Inbound */}
        <section
          id="inbound"
          className="scroll-mt-28 border-y border-stone-200 bg-stone-50"
        >
          <div className="page-width py-20 md:py-28">
            <p className={EYEBROW}>{t("inbound.eyebrow")}</p>
            <h2 className={cn(H2, "mt-3")}>{t("inbound.title")}</h2>
            <p className="mt-4 max-w-2xl text-lg text-stone-600">
              {t("inbound.body")}
            </p>
            <CardGrid cards={withCopy(INBOUND, copy.inbound.cards)} />
          </div>
        </section>

        {/* Outbound */}
        <section id="outbound" className="scroll-mt-28">
          <div className="page-width py-20 md:py-28">
            <p className={EYEBROW}>{t("outbound.eyebrow")}</p>
            <h2 className={cn(H2, "mt-3")}>{t("outbound.title")}</h2>
            <p className="mt-4 max-w-2xl text-lg text-stone-600">
              {t("outbound.body")}
            </p>
            <CardGrid cards={withCopy(OUTBOUND, copy.outbound.cards)} />
          </div>
        </section>

        {/* Numbers */}
        <section className="border-y border-stone-200 bg-stone-50">
          <div className="page-width py-20 md:py-28">
            <p className={EYEBROW}>{t("numbers.eyebrow")}</p>
            <h2 className={cn(H2, "mt-3")}>{t("numbers.title")}</h2>
            <CardGrid cards={withCopy(NUMBERS, copy.numbers.cards)} />
            <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-blue-200 bg-blue-50 p-5 sm:flex-row sm:items-center sm:justify-between md:p-6">
              <p className="flex items-start gap-3 text-base text-blue-950">
                <Building2
                  aria-hidden
                  className="mt-0.5 size-5 shrink-0 text-blue-700"
                />
                <span>
                  {t.rich("numbers.enterprise", {
                    b: (chunks) => (
                      <span className="font-medium">{chunks}</span>
                    ),
                  })}
                </span>
              </p>
              <Link
                href="/contact-us"
                className={`${PRIMARY_BUTTON} shrink-0 self-start sm:self-auto`}
              >
                {t("numbers.contact")}
                <ArrowRight
                  aria-hidden
                  className="size-4 transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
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
      </main>
      <Footer />
    </>
  );
}
