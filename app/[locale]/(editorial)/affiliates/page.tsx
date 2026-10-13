import { getTranslations, setRequestLocale } from "next-intl/server";

import type { Metadata } from "next";

import { BadgePercent, Link2, MessageCircle, Palette } from "lucide-react";

import {
  BenefitGrid,
  Faq,
  ProgramCompare,
  ProgramCta,
  ProgramHero,
  SectionTitle,
  Steps,
} from "@/components/programs/sections";
import { jsxText } from "@/i18n/jsx-text";
import { Link } from "@/i18n/navigation";
import { toLocale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  // Not "Programs.affiliates.seo": next-intl's types skip namespaces under one
  // that holds a list.
  const t = await getTranslations({ locale, namespace: "Programs" });
  return pageMetadata({
    title: t("affiliates.seo.title"),
    description: t("affiliates.seo.description"),
    path: "/affiliates",
    locale,
  });
}

const BENEFIT_ICONS = {
  share: BadgePercent,
  link: Link2,
  assets: Palette,
  person: MessageCircle,
};

const FAQ_KEYS = ["cost", "customer", "earn", "call", "clients"] as const;

export default async function AffiliatesPage({ params }: Props) {
  setRequestLocale(toLocale((await params).locale));
  const t = await getTranslations("Programs.affiliates");
  const link = (href: string) =>
    function ProgramLink(chunks: React.ReactNode) {
      return (
        <Link href={href} className="text-brand-blue">
          {chunks}
        </Link>
      );
    };

  return (
    <div className="page-width max-w-5xl space-y-24 pb-28">
      <ProgramHero
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        description={t("hero.description")}
        cta={{ label: t("hero.cta"), href: "/affiliates/apply" }}
        secondary={{
          label: t("hero.secondary"),
          href: "/partners",
        }}
      />

      <section>
        <SectionTitle>{t("howItWorks")}</SectionTitle>
        <Steps steps={t.raw("steps")} />
      </section>

      <section>
        <SectionTitle>{t("whatYouGet")}</SectionTitle>
        <BenefitGrid
          columns={4}
          items={(
            Object.keys(BENEFIT_ICONS) as (keyof typeof BENEFIT_ICONS)[]
          ).map((key) => ({
            icon: BENEFIT_ICONS[key],
            title: t(`benefits.${key}.title`),
            body:
              key === "assets"
                ? jsxText((v) => t.rich("benefits.assets.body", v), {
                    link: link("/press"),
                  })
                : t(`benefits.${key}.body`),
          }))}
        />
      </section>

      <section>
        <SectionTitle>{t("whichProgram")}</SectionTitle>
        <ProgramCompare current="affiliates" />
      </section>

      <section>
        <SectionTitle>{t("questions")}</SectionTitle>
        <Faq
          items={FAQ_KEYS.map((key) => ({
            q: t(`faq.${key}.q`),
            a:
              key === "clients"
                ? jsxText((v) => t.rich("faq.clients.a", v), {
                    link: link("/partners"),
                  })
                : t(`faq.${key}.a`),
          }))}
        />
      </section>
      <ProgramCta
        title={t("cta.title")}
        body={t("cta.body")}
        cta={{ label: t("cta.label"), href: "/affiliates/apply" }}
      />
    </div>
  );
}
