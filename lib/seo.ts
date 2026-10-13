import { routing, type Locale } from "@/i18n/routing";
import { socialLinks } from "@/lib/constants";
import { clientEnv } from "@/lib/env";

import type { Metadata } from "next";

/**
 * Search and share metadata for every page, from one place.
 *
 * Next.js replaces a parent's `openGraph` and `twitter` objects when a page
 * sets its own instead of merging them, so each page builds all of them here:
 * its canonical address, title, description, site name and share image.
 */

export const SITE_NAME = clientEnv.NEXT_PUBLIC_PROJECT_NAME;
/** The address the site is served from (no trailing slash). */
export const SITE_URL = clientEnv.NEXT_PUBLIC_URL.replace(/\/$/, "");

/** Hyper's name in each language's titles: Hebrew searches use הייפר. */
const SITE_NAMES: Record<Locale, string> = { en: SITE_NAME, he: "הייפר" };
export const siteName = (locale: Locale) => SITE_NAMES[locale];

/**
 * Text for search engines and share cards, without the invisible marks the
 * Hebrew messages carry for line breaking (word joiners, right-to-left
 * marks, non-breaking spaces). English text has none, so it is unchanged.
 */
export const plainText = (text: string) =>
  text.replace(/[\u2060\u200f]/g, "").replace(/\u00a0/g, " ");

/** Other names people search for Hyper by: brand, domain and in Hebrew. */
export const ALTERNATE_NAMES = [
  "Hyper Sales",
  "Hyper-Sales",
  "hyper.sc",
  "הייפר",
  "הייפר סיילס",
];

/** A 1200×630 share card with the page's title, drawn by app/og/route.tsx. */
export const ogImage = (
  title: string,
  locale: Locale = routing.defaultLocale,
) =>
  `/og?title=${encodeURIComponent(title)}${
    locale === routing.defaultLocale ? "" : `&lang=${locale}`
  }`;

/** Open Graph's name for each language. */
const OG_LOCALES: Record<Locale, string> = { en: "en_US", he: "he_IL" };
export const ogLocale = (locale: Locale) => OG_LOCALES[locale];

/** A path's full address in a language (English has no prefix). */
export function localizedUrl(path: string, locale: Locale) {
  const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
  if (path === "/") return `${SITE_URL}${prefix}`;
  return `${SITE_URL}${prefix}${path}`;
}

/**
 * hreflang links for a page that exists in `languages`, with English as the
 * default for everyone else. None for a page in one language only.
 */
export function languageAlternates(
  path: string,
  languages: readonly Locale[] = routing.locales,
) {
  if (languages.length < 2) return undefined;
  return {
    ...Object.fromEntries(
      languages.map((language) => [language, localizedUrl(path, language)]),
    ),
    "x-default": localizedUrl(path, routing.defaultLocale),
  };
}

export function pageMetadata({
  title,
  description,
  path,
  locale,
  languages,
  absoluteTitle = false,
  type = "website",
  image,
}: {
  /** The page's title; " | Hyper" (" | הייפר") is added unless `absoluteTitle`. */
  title: string;
  description: string;
  /** The page's path, such as "/pricing" ("/" for the homepage). */
  path: string;
  /** The language of this version of the page. */
  locale: Locale;
  /** The languages the page exists in (all of them unless given). */
  languages?: readonly Locale[];
  absoluteTitle?: boolean;
  type?: "website" | "article";
  /** A share image of its own (a post's cover); a title card otherwise. */
  image?: string;
}): Metadata {
  const url = localizedUrl(path, locale);
  const name = siteName(locale);
  const plainTitle = plainText(title);
  const plainDescription = plainText(description);
  const fullTitle = absoluteTitle ? plainTitle : `${plainTitle} | ${name}`;
  const images = [
    image
      ? { url: image, alt: plainTitle }
      : {
          url: ogImage(plainTitle, locale),
          width: 1200,
          height: 630,
          alt: plainTitle,
        },
  ];
  const alternateLanguages = languageAlternates(path, languages);

  return {
    title: absoluteTitle ? { absolute: plainTitle } : plainTitle,
    description: plainDescription,
    alternates: {
      canonical: url,
      ...(alternateLanguages && { languages: alternateLanguages }),
    },
    openGraph: {
      title: fullTitle,
      description: plainDescription,
      url,
      siteName: name,
      locale: ogLocale(locale),
      ...(alternateLanguages && {
        alternateLocale: (languages ?? routing.locales)
          .filter((language) => language !== locale)
          .map(ogLocale),
      }),
      type,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: plainDescription,
      images: images.map((i) => i.url),
    },
  };
}

// The X handle in lib/constants.ts is unconfirmed (handles can't contain
// dots), so only LinkedIn vouches for the company until it's fixed.
const PROFILES = socialLinks
  .filter((link) => link.network === "linkedin")
  .map((link) => link.href);

/**
 * Who Hyper is, for search engines: the company and the website, with the
 * other names people search for it by. On every page, from the root layout;
 * the description is in messages/<locale>/Seo.json.
 */
export const siteJsonLd = (description: string) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: ALTERNATE_NAMES,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/press/logos/hyper-logo-square.png`,
      },
      description,
      email: clientEnv.NEXT_PUBLIC_CONTACT_MAIL,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Tel Aviv",
        addressCountry: "IL",
      },
      founder: [
        { "@type": "Person", name: "Yam Kisluk", jobTitle: "CEO" },
        { "@type": "Person", name: "Alexey Yusufov", jobTitle: "CTO" },
      ],
      sameAs: PROFILES,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      alternateName: ALTERNATE_NAMES,
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
});

/** A trail of pages for search results, as on the page's breadcrumbs. */
export function breadcrumbJsonLd(
  trail: { name: string; path: string }[],
  locale: Locale,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: localizedUrl(crumb.path, locale),
    })),
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
