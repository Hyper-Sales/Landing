import { getTranslations, setRequestLocale } from "next-intl/server";

import type { Metadata } from "next";

import { AffiliateForm } from "@/components/programs/AffiliateForm";
import { ApplyLayout } from "@/components/programs/sections";
import { ClientMessages } from "@/i18n/client-messages";
import { toLocale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  // Not "Programs.affiliateApply.seo": next-intl's types skip namespaces under one
  // that holds a list.
  const t = await getTranslations({ locale, namespace: "Programs" });
  return pageMetadata({
    title: t("affiliateApply.seo.title"),
    description: t("affiliateApply.seo.description"),
    path: "/affiliates/apply",
    locale,
  });
}

export default async function AffiliateApplyPage({ params }: Props) {
  setRequestLocale(toLocale((await params).locale));
  const t = await getTranslations("Programs.affiliateApply");
  return (
    <ApplyLayout
      eyebrow={t("eyebrow")}
      title={t("title")}
      lead={t("lead")}
      bullets={t.raw("bullets")}
      next={t("next")}
      back={{ label: t("back"), href: "/affiliates" }}
    >
      {/* The form's labels and error messages. */}
      <ClientMessages namespaces={["Programs"]}>
        <AffiliateForm />
      </ClientMessages>
    </ApplyLayout>
  );
}
