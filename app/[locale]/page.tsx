import { getTranslations, setRequestLocale } from "next-intl/server";

import { HomePage } from "@/components/HomePage";
import { ClientMessages } from "@/i18n/client-messages";
import { toLocale } from "@/i18n/routing";
import { SITE_NAME, pageMetadata } from "@/lib/seo";

import type { Metadata } from "next";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "Seo" });
  return pageMetadata({
    title: t("homeTitle", { name: SITE_NAME }),
    description: t("homeDescription", { name: SITE_NAME }),
    path: "/",
    locale,
    absoluteTitle: true,
  });
}

export default async function Home({ params }: Props) {
  setRequestLocale(toLocale((await params).locale));
  return (
    <ClientMessages namespaces={["Home", "LiveDemo", "Faqs", "PromptBox"]}>
      <HomePage />
    </ClientMessages>
  );
}
