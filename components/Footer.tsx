import { ArrowUpRight } from "lucide-react";
import { useMessages, useTranslations } from "next-intl";
import NextLink from "next/link";
import { FaFacebookF, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";

import type { IconType } from "react-icons";

import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { jsxText } from "@/i18n/jsx-text";
import { Link } from "@/i18n/navigation";
import { legalLinks, socialLinks, type SocialNetwork } from "@/lib/constants";
import { clientEnv } from "@/lib/env";
import { footerNav, isExternalHref } from "@/lib/navigation";

// The DPA is linked from the footer only, not from the header's mobile menu.
// Legal pages are English only, so they are linked without a language prefix.
const footerLegalLinks = [...legalLinks, { id: "dpa", href: "/dpa" } as const];

const SOCIAL_ICONS: Record<SocialNetwork, IconType> = {
  linkedin: FaLinkedinIn,
  x: FaXTwitter,
  facebook: FaFacebookF,
};

function FooterLink({ href, children }: { href: string; children: string }) {
  const className =
    "inline-flex items-center gap-1 py-1.5 text-[15px] tracking-tight text-white/75 no-underline transition-colors hover:text-white";
  if (isExternalHref(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
        <ArrowUpRight aria-hidden className="size-3.5" />
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

/**
 * Site footer, after PolyAI's: link columns that match the header's menus
 * (lib/navigation.ts), then a bar with social links and the legal pages.
 */
export default function Footer() {
  const t = useTranslations("Footer");
  const common = useTranslations("Common");
  const messages = useMessages();
  const name = clientEnv.NEXT_PUBLIC_PROJECT_NAME;
  const contactMail = clientEnv.NEXT_PUBLIC_CONTACT_MAIL;

  return (
    <footer className="dark w-full overflow-hidden bg-[#0D3897] pt-24 text-white lg:pt-32">
      <div className="page-width">
        <div>
          <p className="text-4xl font-medium tracking-tighter lg:text-5xl">
            {t("headline")}
          </p>
          <p className="mt-5 text-base tracking-tight lg:text-lg">
            <span className="text-white/70">{t("support")}</span>
            <a
              href={`mailto:${contactMail}`}
              className="relative break-all text-white underline-offset-4 after:absolute after:inset-x-0 after:-inset-y-2.5 after:content-[''] hover:underline"
            >
              {contactMail}
            </a>
          </p>
        </div>

        <nav
          aria-label={t("navLabel")}
          className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/15 pt-12 md:grid-cols-3 lg:mt-20 lg:grid-cols-5"
        >
          {footerNav(messages).map((column) => (
            <div key={column.heading}>
              <h2 className="text-base font-medium tracking-tight text-white">
                {column.headingHref ? (
                  <Link
                    href={column.headingHref}
                    // -my-1.5 py-1.5 grows the tap area without moving the heading.
                    className="-my-1.5 inline-block py-1.5 text-white no-underline hover:underline hover:underline-offset-4"
                  >
                    {column.heading}
                  </Link>
                ) : (
                  column.heading
                )}
              </h2>
              <ul className="mt-3">
                {column.links.map(
                  (link) =>
                    link.href && (
                      <li key={link.title}>
                        <FooterLink href={link.href}>{link.title}</FooterLink>
                      </li>
                    ),
                )}
              </ul>
            </div>
          ))}
        </nav>

        <div className="mt-14 flex flex-col gap-5 border-t border-white/15 py-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <ul className="-ms-2.5 flex items-center gap-1">
              {socialLinks.map((link) => {
                const Icon = SOCIAL_ICONS[link.network];
                return (
                  <li key={link.network}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t("onNetwork", {
                        name,
                        network: common(`social.${link.network}`),
                      })}
                      className="flex size-10 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      <Icon aria-hidden className="size-[18px]" />
                    </a>
                  </li>
                );
              })}
            </ul>
            <LanguageSwitcher />
          </div>

          <div className="flex flex-col gap-2 text-sm text-white/70 md:flex-row md:items-center md:gap-6">
            {/* The build's year can differ from the visitor's at New Year. */}
            <p suppressHydrationWarning>
              {jsxText((v) => t.rich("copyright", v), {
                year: String(new Date().getFullYear()),
                name,
              })}
            </p>
            <ul className="flex flex-wrap gap-x-5">
              {footerLegalLinks.map((link) => (
                <li key={link.href}>
                  <NextLink
                    href={link.href}
                    className="inline-block py-1.5 text-white/70 no-underline transition-colors hover:text-white"
                  >
                    {common(`legal.${link.id}`)}
                  </NextLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Sized to the footer's width, so the word spans it on every screen. */}
      <div aria-hidden className="@container mt-4 w-full overflow-hidden">
        <p className="pointer-events-none h-[0.8em] w-full text-center font-sans text-[32cqi] leading-none font-extrabold tracking-tight whitespace-nowrap text-white uppercase select-none">
          hyper
        </p>
      </div>
    </footer>
  );
}
