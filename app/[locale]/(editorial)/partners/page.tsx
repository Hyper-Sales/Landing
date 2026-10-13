import { getTranslations, setRequestLocale } from "next-intl/server";

import type { Metadata } from "next";

import {
  BadgePercent,
  Briefcase,
  Building2,
  GraduationCap,
  Headset,
  LayoutDashboard,
  Network,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";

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
  // Not "Programs.partners.seo": next-intl's types skip namespaces under one
  // that holds a list.
  const t = await getTranslations({ locale, namespace: "Programs" });
  return pageMetadata({
    title: t("partners.seo.title"),
    description: t("partners.seo.description"),
    path: "/partners",
    locale,
  });
}

const AUDIENCE_ICONS = {
  agencies: Briefcase,
  consultancies: Building2,
  callCenters: PhoneCall,
  resellers: Network,
};

const BENEFIT_ICONS = {
  revenue: BadgePercent,
  demo: LayoutDashboard,
  training: GraduationCap,
  support: Headset,
  leads: ShieldCheck,
};

const FAQ_KEYS = [
  "difference",
  "commissions",
  "minimum",
  "protection",
  "occasional",
] as const;

export default async function PartnersPage({ params }: Props) {
  setRequestLocale(toLocale((await params).locale));
  const t = await getTranslations("Programs.partners");

  return (
    <div className="page-width max-w-5xl space-y-24 pb-28">
      <ProgramHero
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        description={t("hero.description")}
        cta={{ label: t("hero.cta"), href: "/partners/apply" }}
        secondary={{
          label: t("hero.secondary"),
          href: "/affiliates",
        }}
      />

      <section>
        <SectionTitle>{t("whoFor")}</SectionTitle>
        <BenefitGrid
          columns={4}
          items={(
            Object.keys(AUDIENCE_ICONS) as (keyof typeof AUDIENCE_ICONS)[]
          ).map((key) => ({
            icon: AUDIENCE_ICONS[key],
            title: t(`audiences.${key}.title`),
            body: t(`audiences.${key}.body`),
          }))}
        />
      </section>

      <section>
        <SectionTitle>{t("whatPartnersGet")}</SectionTitle>
        <BenefitGrid
          items={(
            Object.keys(BENEFIT_ICONS) as (keyof typeof BENEFIT_ICONS)[]
          ).map((key) => ({
            icon: BENEFIT_ICONS[key],
            title: t(`benefits.${key}.title`),
            body: t(`benefits.${key}.body`),
          }))}
        />
      </section>

      <section>
        <SectionTitle>{t("howItWorks")}</SectionTitle>
        <Steps steps={t.raw("steps")} />
      </section>

      <section>
        <SectionTitle>{t("whichProgram")}</SectionTitle>
        <ProgramCompare current="partners" />
      </section>

      <section>
        <SectionTitle>{t("questions")}</SectionTitle>
        <Faq
          items={FAQ_KEYS.map((key) => ({
            q: t(`faq.${key}.q`),
            a:
              key === "occasional"
                ? jsxText((v) => t.rich("faq.occasional.a", v), {
                    link: (chunks) => (
                      <Link href="/affiliates" className="text-brand-blue">
                        {chunks}
                      </Link>
                    ),
                  })
                : t(`faq.${key}.a`),
          }))}
        />
      </section>
      <ProgramCta
        title={t("cta.title")}
        body={t("cta.body")}
        cta={{ label: t("cta.label"), href: "/partners/apply" }}
      />
    </div>
  );
}
