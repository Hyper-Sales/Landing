import { getTranslations } from "next-intl/server";

import { clientEnv } from "@/lib/env";
import { SITE_NAME, ogImage, ogLocale, plainText, siteName } from "@/lib/seo";

import type { Locale } from "@/i18n/routing";

import type { Metadata } from "next";

/**
 * The site-wide metadata every page starts from, in one language: the
 * [locale] layout's, and the root layout's for the 404 page of addresses
 * no page matches.
 */
export async function siteMetadata(locale: Locale): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "Seo" });
  const name = siteName(locale);
  const homeTitle = plainText(t("homeTitle", { name: SITE_NAME }));
  return {
    metadataBase: new URL(clientEnv.NEXT_PUBLIC_URL),
    applicationName: SITE_NAME,
    title: {
      default: homeTitle,
      template: `%s | ${name}`,
    },
    description: plainText(t("homeDescription", { name: SITE_NAME })),
    openGraph: {
      siteName: name,
      type: "website",
      locale: ogLocale(locale),
      images: [{ url: ogImage(homeTitle, locale), width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}
