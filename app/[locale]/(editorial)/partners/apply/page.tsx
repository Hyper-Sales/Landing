import { getTranslations, setRequestLocale } from "next-intl/server";

import type { Metadata } from "next";

import { PartnerForm } from "@/components/programs/PartnerForm";
import { ApplyLayout } from "@/components/programs/sections";
import { ClientMessages } from "@/i18n/client-messages";
import { toLocale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  // Not "Programs.partnerApply.seo": next-intl's types skip namespaces under one
  // that holds a list.
  const t = await getTranslations({ locale, namespace: "Programs" });
  return pageMetadata({
    title: t("partnerApply.seo.title"),
    description: t("partnerApply.seo.description"),
    path: "/partners/apply",
    locale,
  });
}

export default async function PartnerApplyPage({ params }: Props) {
  setRequestLocale(toLocale((await params).locale));
  const t = await getTranslations("Programs.partnerApply");
  return (
    <ApplyLayout
      eyebrow={t("eyebrow")}
      title={t("title")}
      lead={t("lead")}
      bullets={t.raw("bullets")}
      next={t("next")}
      back={{ label: t("back"), href: "/partners" }}
    >
      {/* The form's labels and error messages. */}
      <ClientMessages namespaces={["Programs"]}>
        <PartnerForm />
      </ClientMessages>
    </ApplyLayout>
  );
}
