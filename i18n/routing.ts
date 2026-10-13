import { hasLocale } from "next-intl";
import { defineRouting } from "next-intl/routing";

/**
 * The site's languages. English is the default and keeps its addresses
 * without a prefix (/pricing); other languages live under their code.
 *
 * The visitor's browser language and cookies never pick the language: a
 * page's address alone decides it, so / is always English.
 */
export const routing = defineRouting({
  locales: ["en", "he"],
  defaultLocale: "en",
  localePrefix: "as-needed",
  localeDetection: false,
  localeCookie: false,
  // hreflang links are written into each page's metadata instead.
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];

/** Dates and times are shown in Israel's time zone, in every language. */
export const TIME_ZONE = "Asia/Jerusalem";

/** A page's `locale` param as a Locale (the layout has already 404ed others). */
export const toLocale = (value: string): Locale =>
  hasLocale(routing.locales, value) ? value : routing.defaultLocale;
