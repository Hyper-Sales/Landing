"use client";

import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link, usePathname } from "@/i18n/navigation";

/**
 * Thin bar above the header, after ElevenLabs' launch bar, on the homepage
 * only (owner's call). It scrolls away with the page; the header
 * (components/Header) starts useAnnouncementHeight() below the top and
 * slides up as it goes.
 *
 * To retire it, set SHOW_ANNOUNCEMENT to false.
 */
export const SHOW_ANNOUNCEMENT = false;

/** Fixed height in px (h-10), so the header can offset itself exactly. */
const BAR_HEIGHT = 40;

/** The bar's height on this page: 40 on the homepage, 0 everywhere else. */
export function useAnnouncementHeight() {
  const pathname = usePathname();
  return SHOW_ANNOUNCEMENT && pathname === "/" ? BAR_HEIGHT : 0;
}

export function AnnouncementBar() {
  const t = useTranslations("Announcement");
  if (!useAnnouncementHeight()) return null;

  return (
    <Link
      href="/pricing"
      // The visible text shortens on small screens; this is the full message.
      aria-label={t("label")}
      className="group flex h-10 items-center justify-center gap-2.5 border-b border-stone-200 bg-stone-50 px-4 text-[13px] tracking-tight text-stone-600 no-underline sm:gap-3 sm:text-sm"
    >
      {/* Basic loses GPT-LIVE-1 on November 1, 2026: update this text then. */}
      <span className="shrink-0 bg-[linear-gradient(120deg,#44b4ff,#2563eb_55%,#1a0d8a)] bg-clip-text font-semibold text-transparent">
        GPT-LIVE-1
      </span>
      <span className="truncate">
        <span className="sm:hidden">{t("short")}</span>
        <span className="hidden sm:inline lg:hidden">{t("medium")}</span>
        <span className="hidden lg:inline">{t("long")}</span>
      </span>
      <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-stone-300 bg-white px-3 py-0.5 text-xs font-medium text-stone-900 transition-colors group-hover:border-stone-400">
        {t("cta")}
        <ArrowRight
          aria-hidden
          className="size-3 transition-transform group-hover:translate-x-0.5"
        />
      </span>
    </Link>
  );
}
