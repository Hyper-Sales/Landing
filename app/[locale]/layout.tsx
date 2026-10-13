import { hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { SiteDocument, siteChrome } from "./site-document";
import { pickMessages } from "@/i18n/client-messages";
import { routing, toLocale } from "@/i18n/routing";
import { siteMetadata } from "@/lib/site-metadata";

import type { Metadata } from "next";

// Defaults for every page; each page sets its own title, description,
// canonical address and share card through pageMetadata() in lib/seo.ts.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  return siteMetadata(toLocale((await params).locale));
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <SiteDocument
      locale={locale}
      messages={pickMessages(await getMessages())}
      {...await siteChrome(locale)}
    >
      {children}
    </SiteDocument>
  );
}
