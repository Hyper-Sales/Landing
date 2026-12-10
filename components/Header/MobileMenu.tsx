"use client";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { useMessages, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { Accordion } from "radix-ui";
import { useCallback } from "react";

import { HIRING_TAG } from "./DesktopNav";
import { INTEGRATIONS, IntegrationIcon } from "@/components/Hero/integrations";
import { Link } from "@/i18n/navigation";

import { legalLinks, socialLinks } from "@/lib/constants";
import { clientEnv } from "@/lib/env";
import {
  headerNav,
  isExternalHref,
  isNavMenu,
  type NavFeaturedPost,
  type NavLink,
  type NavMenu,
} from "@/lib/navigation";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  featuredPost?: NavFeaturedPost;
  hiring?: boolean;
  isOpen: boolean;
  onClose: () => void;
}

const SOON_TAG =
  "rounded-full bg-stone-100 px-1.5 py-0.5 text-[10px] font-medium tracking-wide text-stone-500 uppercase";

const actionButtons = [
  {
    id: "logIn",
    variant: "light",
    href: `${clientEnv.NEXT_PUBLIC_APP_URL}/login`,
  },
  {
    id: "signUp",
    variant: "dark",
    href: `${clientEnv.NEXT_PUBLIC_APP_URL}/signup`,
  },
] as const;

/** Staggered fade-up; each block passes its position as `custom`. */
const revealVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.3 + i * 0.1, duration: 0.5, ease: "easeOut" },
  }),
};

function MobileLink({
  link,
  showSoon,
  hiring,
  onNavigate,
}: {
  link: NavLink;
  showSoon: boolean;
  hiring?: boolean;
  onNavigate: () => void;
}) {
  const t = useTranslations("Common.tags");
  const body = (
    <>
      <span className="flex items-center gap-1.5 text-lg tracking-tight text-black">
        {link.title}
        {link.href && isExternalHref(link.href) && (
          <ArrowUpRight aria-hidden className="size-4 text-stone-400" />
        )}
        {!link.href && showSoon && (
          <span className={SOON_TAG}>{t("soon")}</span>
        )}
        {link.tag === "hiring" && hiring && (
          <span className={HIRING_TAG}>{t("hiring")}</span>
        )}
      </span>
      {link.description && (
        <span className="block text-sm tracking-tight text-stone-500">
          {link.description}
        </span>
      )}
    </>
  );

  const className = "block py-2 no-underline";
  if (!link.href) return <div className={className}>{body}</div>;
  if (isExternalHref(link.href)) {
    return (
      <a href={link.href} onClick={onNavigate} className={className}>
        {body}
      </a>
    );
  }
  return (
    <Link href={link.href} onClick={onNavigate} className={className}>
      {body}
    </Link>
  );
}

/** The menu's feature card, as a single row: a link, or "Coming soon". */
function MobileFeature({
  feature,
  featuredPost,
  onNavigate,
}: {
  feature: NonNullable<NavMenu["feature"]>;
  featuredPost?: NavFeaturedPost;
  onNavigate: () => void;
}) {
  const t = useTranslations("Header");
  const tags = useTranslations("Common.tags");
  if (feature === "featured-post") {
    if (!featuredPost) return null;
    return (
      <Link
        href={featuredPost.href}
        onClick={onNavigate}
        className="block rounded-xl bg-stone-100 p-4 no-underline"
      >
        <span className="block text-xs tracking-wide text-stone-500 uppercase">
          {t("fromTheBlog")}
        </span>
        <span className="mt-1 block text-base tracking-tight text-black">
          {featuredPost.title}
        </span>
        <span className="mt-2 flex items-center gap-1.5 text-sm tracking-tight text-blue-700">
          {t("readThePost")}
          <ArrowRight aria-hidden className="size-4" />
        </span>
      </Link>
    );
  }

  const inner = (
    <>
      <span className="block text-base tracking-tight text-black">
        {feature.title}
      </span>
      <span className="block text-sm tracking-tight text-stone-500">
        {feature.description}
      </span>
      {feature.href ? (
        <span className="mt-2 flex items-center gap-1.5 text-sm tracking-tight text-blue-700">
          {feature.cta}
          {isExternalHref(feature.href) ? (
            <ArrowUpRight aria-hidden className="size-4" />
          ) : (
            <ArrowRight aria-hidden className="size-4" />
          )}
        </span>
      ) : (
        <span className={cn(SOON_TAG, "mt-2 inline-block")}>
          {tags("comingSoon")}
        </span>
      )}
    </>
  );
  const className = "block rounded-xl bg-stone-100 p-4 no-underline";
  if (!feature.href) return <div className={className}>{inner}</div>;
  if (isExternalHref(feature.href)) {
    return (
      <a href={feature.href} onClick={onNavigate} className={className}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={feature.href} onClick={onNavigate} className={className}>
      {inner}
    </Link>
  );
}

function MobileMenuSection({
  menu,
  featuredPost,
  hiring,
  onNavigate,
}: {
  menu: NavMenu;
  featuredPost?: NavFeaturedPost;
  hiring?: boolean;
  onNavigate: () => void;
}) {
  const t = useTranslations("Header");
  const tags = useTranslations("Common.tags");
  return (
    <div className="flex flex-col gap-4 pt-1 pb-5">
      {menu.columns.map((column, index) => {
        const comingSoon = column.links.every((link) => !link.href);
        return (
          <div key={column.heading ?? index}>
            {column.heading && (
              <p className="mb-1 flex items-center gap-1.5 text-xs tracking-wide text-stone-500 uppercase">
                {column.headingHref ? (
                  <Link
                    href={column.headingHref}
                    onClick={onNavigate}
                    // -my-2 py-2 grows the tap area to 32px without moving the layout.
                    className="-my-2 inline-flex items-center gap-1 py-2 text-stone-500 no-underline"
                  >
                    {column.heading}
                    <ArrowRight aria-hidden className="size-3" />
                  </Link>
                ) : (
                  column.heading
                )}
                {comingSoon && <span className={SOON_TAG}>{tags("soon")}</span>}
              </p>
            )}
            {column.links.map((link) => (
              <MobileLink
                key={link.title}
                link={link}
                showSoon={!comingSoon}
                hiring={hiring}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        );
      })}

      {menu.showIntegrations && (
        <div>
          <p className="mb-2 text-xs tracking-wide text-stone-500 uppercase">
            {t("integrations")}
          </p>
          <ul className="grid grid-cols-2 gap-y-2.5">
            {INTEGRATIONS.filter((i) => i.id !== "api").map((integration) => (
              <li
                key={integration.id}
                className="flex items-center gap-2 text-base tracking-tight text-black"
              >
                <span className="flex w-6 justify-center">
                  <IntegrationIcon integration={integration} size="menu" />
                </span>
                {integration.name}
              </li>
            ))}
          </ul>
        </div>
      )}

      {menu.feature && (
        <MobileFeature
          feature={menu.feature}
          featuredPost={featuredPost}
          onNavigate={onNavigate}
        />
      )}

      {menu.footer && (
        <Link
          href={menu.footer.href}
          onClick={onNavigate}
          className="flex items-center gap-1.5 text-base tracking-tight text-blue-700 no-underline"
        >
          {menu.footer.cta}
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      )}
    </div>
  );
}

export function MobileMenu({
  featuredPost,
  hiring,
  isOpen,
  onClose,
}: MobileMenuProps) {
  const t = useTranslations("Header.mobile");
  const common = useTranslations("Common");
  const nav = headerNav(useMessages());
  const router = useRouter();
  const handleLinkClick = useCallback(
    (href: string) => {
      router.push(href);
      onClose();
    },
    [onClose, router],
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ y: "-100%" }}
          animate={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.5, ease: [0.215, 0.61, 0.355, 1] }}
          className="fixed inset-0 z-15 box-border flex flex-col overflow-y-auto overscroll-contain bg-white px-6 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]"
        >
          {/* Navigation List */}
          <Accordion.Root
            type="single"
            collapsible
            className="mt-28 mb-16 flex w-full flex-col"
          >
            {nav.map((item, idx) => (
              <motion.div
                key={item.label}
                custom={idx}
                variants={revealVariants}
                initial="hidden"
                animate="visible"
                className="border-b border-stone-400"
              >
                {isNavMenu(item) ? (
                  <Accordion.Item value={item.label}>
                    <Accordion.Header>
                      <Accordion.Trigger className="group flex w-full cursor-pointer items-center justify-between pt-3 pb-2 text-start">
                        <span className="text-[1.7rem] font-normal tracking-tight text-black">
                          {item.label}
                        </span>
                        <ChevronDown
                          aria-hidden
                          className="size-6 text-black transition-transform duration-300 group-data-[state=open]:rotate-180"
                        />
                      </Accordion.Trigger>
                    </Accordion.Header>
                    <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                      <MobileMenuSection
                        menu={item}
                        featuredPost={featuredPost}
                        hiring={hiring}
                        onNavigate={onClose}
                      />
                    </Accordion.Content>
                  </Accordion.Item>
                ) : (
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="flex items-center justify-between pt-3 pb-2 no-underline"
                  >
                    <span className="text-[1.7rem] font-normal tracking-tight text-black">
                      {item.label}
                    </span>
                  </Link>
                )}
              </motion.div>
            ))}
          </Accordion.Root>

          {/* Action Buttons */}
          <div className="mb-12 flex flex-col gap-4">
            {actionButtons.map((btn, idx) => (
              <motion.button
                key={btn.id}
                custom={nav.length + idx}
                variants={revealVariants}
                initial="hidden"
                animate="visible"
                onClick={() => handleLinkClick(btn.href)}
                className={cn(
                  `cursor-pointer rounded-xl border border-solid py-4 text-center text-xl font-normal tracking-tighter capitalize`,
                  btn.variant === "light"
                    ? "border-blue-600 bg-white text-blue-600"
                    : "border-white bg-blue-600 text-white",
                )}
              >
                {t(btn.id)}
              </motion.button>
            ))}
          </div>

          {/* Footer Links */}
          <div className="flex flex-row">
            <motion.div
              custom={nav.length + actionButtons.length}
              variants={revealVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-1 flex-col gap-[10px]"
            >
              <span className="mb-1 text-base">{t("social")}</span>
              {socialLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-base font-normal tracking-tight text-black no-underline"
                >
                  {common(`social.${link.network}`)}
                </a>
              ))}
            </motion.div>
            <motion.div
              custom={nav.length + actionButtons.length + 1}
              variants={revealVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-1 flex-col gap-[10px]"
            >
              <span className="mb-1 text-base">{t("legal")}</span>
              {legalLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-base font-normal tracking-tight text-black no-underline"
                >
                  {common(`legal.${link.id}`)}
                </a>
              ))}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
