import { getTranslations, setRequestLocale } from "next-intl/server";

import { ClientMessages } from "@/i18n/client-messages";
import { toLocale } from "@/i18n/routing";
import { clientEnv } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";

import type { Metadata } from "next";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "Pricing.seo" });
  return pageMetadata({
    title: t("title"),
    absoluteTitle: true,
    description: t("description", { name: clientEnv.NEXT_PUBLIC_PROJECT_NAME }),
    path: "/pricing",
    locale,
  });
}

export default async function PricingLayout({
  children,
  params,
}: Props & { children: React.ReactNode }) {
  setRequestLocale(toLocale((await params).locale));
  // The page is a client component; it reads its words from here.
  return <ClientMessages namespaces={["Pricing"]}>{children}</ClientMessages>;
}
