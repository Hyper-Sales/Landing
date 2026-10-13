"use client";

import { Languages } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Link, usePathname } from "@/i18n/navigation";
import { ENGLISH_ONLY_PATHS } from "@/lib/constants";

/**
 * The footer's link to this page in the other language (the owner wants it
 * in the footer only). English-only pages (the legal ones) have no Hebrew
 * version, so from there, and from the 404, it opens the homepage.
 */
export function LanguageSwitcher() {
  const t = useTranslations("Footer");
  const locale = useLocale();
  const pathname = usePathname();
  const other = locale === "he" ? "en" : "he";
  // The 404 page is drawn at build time as /_not-found.
  const href =
    pathname.startsWith("/_") ||
    (other !== "en" && ENGLISH_ONLY_PATHS.includes(pathname))
      ? "/"
      : pathname;

  return (
    <Link
      href={href}
      locale={other}
      hrefLang={other}
      lang={other}
      data-language-switcher=""
      className="inline-flex items-center gap-1.5 py-1.5 text-sm text-white/70 no-underline transition-colors hover:text-white"
    >
      <Languages aria-hidden className="size-4" />
      {t("otherLanguage")}
    </Link>
  );
}
