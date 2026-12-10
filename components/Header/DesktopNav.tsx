"use client";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { useMessages, useTranslations } from "next-intl";
import { NavigationMenu } from "radix-ui";

import { CoverTile, FeatureArt, PostArt } from "./FeatureArt";
import { INTEGRATIONS, IntegrationIcon } from "@/components/Hero/integrations";
import { Link } from "@/i18n/navigation";
import {
  headerNav,
  isExternalHref,
  isNavMenu,
  type NavFeaturedPost,
  type NavLink,
  type NavMenu,
} from "@/lib/navigation";
import { cn } from "@/lib/utils";

const TOP_LEVEL =
  "flex cursor-pointer items-center gap-1 text-[15px] font-normal tracking-tight whitespace-nowrap text-black no-underline outline-none transition-[opacity,color] duration-300 group-data-[tone=dark]/header:text-white hover:opacity-70 focus-visible:opacity-70 xl:text-[16px]";

const COLUMN_HEADING =
  "px-3 pt-1 pb-2 text-[13px] tracking-tight text-stone-500";

const ROW = "block rounded-xl px-3 no-underline outline-none transition-colors";

const SOON_TAG =
  "rounded-full bg-stone-100 px-1.5 py-0.5 text-[10px] font-medium tracking-wide text-stone-500 uppercase";

export const HIRING_TAG =
  "rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-medium tracking-tight whitespace-nowrap text-blue-700";

function SmartLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  // NavigationMenu.Link closes the menu when a link is picked.
  return (
    <NavigationMenu.Link asChild>
      {isExternalHref(href) ? (
        <a href={href} className={className}>
          {children}
        </a>
      ) : (
        <Link href={href} className={className}>
          {children}
        </Link>
      )}
    </NavigationMenu.Link>
  );
}

function MenuLink({
  link,
  showSoon = true,
  hiring = false,
}: {
  link: NavLink;
  /** Off when the column heading already says the whole column is coming. */
  showSoon?: boolean;
  hiring?: boolean;
}) {
  const t = useTranslations("Common.tags");
  const body = (
    <>
      <span className="flex items-center gap-1.5 text-[15px] tracking-tight text-black">
        {link.title}
        {link.href && isExternalHref(link.href) && (
          <ArrowUpRight aria-hidden className="size-3.5 text-stone-400" />
        )}
        {!link.href && showSoon && (
          <span className={SOON_TAG}>{t("soon")}</span>
        )}
        {link.tag === "hiring" && hiring && (
          <span className={HIRING_TAG}>{t("hiring")}</span>
        )}
      </span>
      {link.description && (
        <span className="mt-0.5 block text-[13px] leading-snug tracking-tight text-stone-500">
          {link.description}
        </span>
      )}
    </>
  );

  // Rows without a description sit tighter, like a plain list.
  const row = cn(ROW, link.description ? "py-2.5" : "py-1.5");
  if (!link.href)
    return <div className={cn(row, "cursor-default")}>{body}</div>;
  return (
    <SmartLink
      href={link.href}
      className={cn(row, "hover:bg-stone-100 focus-visible:bg-stone-100")}
    >
      {body}
    </SmartLink>
  );
}

function IntegrationsColumn() {
  const t = useTranslations("Header");
  const integrations = INTEGRATIONS.filter((i) => i.id !== "api");
  return (
    <div className="w-72">
      <p className={COLUMN_HEADING}>{t("integrations")}</p>
      <ul className="grid grid-cols-2 gap-x-1">
        {integrations.map((integration) => (
          <li
            key={integration.id}
            className="flex items-center gap-2.5 px-3 py-2 text-[14px] tracking-tight text-black"
          >
            <span className="flex w-6 justify-center">
              <IntegrationIcon integration={integration} size="menu" />
            </span>
            {integration.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

function FeatureColumn({
  feature,
  featuredPost,
}: {
  feature: NonNullable<NavMenu["feature"]>;
  featuredPost?: NavFeaturedPost;
}) {
  const t = useTranslations("Header");
  const tags = useTranslations("Common.tags");
  const card =
    feature === "featured-post"
      ? featuredPost && {
          eyebrow: t("fromTheBlog"),
          title: featuredPost.title,
          description: featuredPost.description,
          cta: t("readThePost"),
          href: featuredPost.href,
          art: featuredPost.cover ? (
            <CoverTile src={featuredPost.cover} />
          ) : (
            <PostArt category={featuredPost.category} />
          ),
        }
      : {
          eyebrow: undefined,
          title: feature.title,
          description: feature.description,
          cta: feature.cta,
          href: feature.href,
          art: <FeatureArt art={feature.art} />,
        };
  if (!card) return null;

  const CtaArrow =
    card.href && isExternalHref(card.href) ? ArrowUpRight : ArrowRight;
  const body = (
    <>
      {card.art}
      {card.eyebrow && (
        <p className="mt-4 text-[12px] tracking-tight text-stone-500">
          {card.eyebrow}
        </p>
      )}
      <p
        className={cn(
          "text-[15px] leading-snug font-medium tracking-tight text-black",
          card.eyebrow ? "mt-1" : "mt-4",
        )}
      >
        {card.title}
      </p>
      <p className="mt-1 line-clamp-3 text-[13px] leading-snug tracking-tight text-stone-500">
        {card.description}
      </p>
      {card.href ? (
        <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-medium tracking-tight text-blue-700">
          {card.cta}
          <CtaArrow
            aria-hidden
            className="size-3.5 transition-transform group-hover:translate-x-0.5"
          />
        </span>
      ) : (
        <span className={cn(SOON_TAG, "mt-3 inline-block")}>
          {tags("comingSoon")}
        </span>
      )}
    </>
  );

  return (
    <div className="w-60 shrink-0 border-s border-black/5 bg-stone-50 p-6">
      {card.href ? (
        <SmartLink
          href={card.href}
          className="group block rounded-xl no-underline outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-4 focus-visible:ring-offset-stone-50"
        >
          {body}
        </SmartLink>
      ) : (
        <div className="cursor-default">{body}</div>
      )}
    </div>
  );
}

function MenuPanel({
  menu,
  featuredPost,
  hiring,
}: {
  menu: NavMenu;
  featuredPost?: NavFeaturedPost;
  hiring?: boolean;
}) {
  const t = useTranslations("Common.tags");
  // Narrower columns when a feature card takes the right-hand column.
  const columnWidth = menu.feature ? "w-52" : "w-60";
  return (
    <div className="flex w-max max-w-[calc(100vw-4rem)]">
      <div className="flex flex-col">
        <div className="flex flex-1 gap-2 p-4">
          {menu.columns.map((column, index) => {
            const comingSoon = column.links.every((link) => !link.href);
            return (
              <div key={column.heading ?? index} className={columnWidth}>
                <p
                  aria-hidden={!column.heading}
                  className={cn(
                    COLUMN_HEADING,
                    "flex items-center gap-1.5",
                    !column.heading && "invisible",
                  )}
                >
                  {column.heading && column.headingHref ? (
                    <SmartLink
                      href={column.headingHref}
                      className="group/heading inline-flex items-center gap-1 rounded-md no-underline outline-none hover:text-black focus-visible:text-black"
                    >
                      {column.heading}
                      <ArrowRight
                        aria-hidden
                        className="size-3 opacity-0 transition-opacity group-hover/heading:opacity-100"
                      />
                    </SmartLink>
                  ) : (
                    (column.heading ?? "\u00a0")
                  )}
                  {column.heading && comingSoon && (
                    <span className={SOON_TAG}>{t("soon")}</span>
                  )}
                </p>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.title}>
                      <MenuLink
                        link={link}
                        showSoon={!comingSoon}
                        hiring={hiring}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
          {menu.showIntegrations && <IntegrationsColumn />}
        </div>

        {menu.footer && (
          <SmartLink
            href={menu.footer.href}
            className="group flex items-center gap-3 border-t border-black/5 bg-stone-50 px-7 py-4 no-underline transition-colors outline-none hover:bg-stone-100 focus-visible:bg-stone-100"
          >
            <span
              aria-hidden
              className="size-8 shrink-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,#93c5fd,#1d4ed8_70%)]"
            />
            <span className="flex-1">
              <span className="block text-[14px] tracking-tight text-black">
                {menu.footer.title}
              </span>
              <span className="block text-[13px] tracking-tight text-blue-700">
                {menu.footer.cta}
              </span>
            </span>
            <ArrowRight
              aria-hidden
              className="size-4 text-stone-400 transition-transform group-hover:translate-x-0.5"
            />
          </SmartLink>
        )}
      </div>

      {menu.feature && (
        <FeatureColumn feature={menu.feature} featuredPost={featuredPost} />
      )}
    </div>
  );
}

export function DesktopNav({
  featuredPost,
  hiring,
  onOpenChange,
}: {
  featuredPost?: NavFeaturedPost;
  hiring?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const messages = useMessages();
  return (
    // Between lg and xl the menu sits in the header's flow, between the logo
    // and the auth buttons, so it can't overlap them; from xl it is centred on
    // the page. The panel always opens centred on the page: below lg-xl it is
    // placed against the header (the nearest positioned box), from xl against
    // the centred menu, hence the two `top` offsets.
    <NavigationMenu.Root
      delayDuration={100}
      onValueChange={(value) => onOpenChange?.(value !== "")}
      className="hidden lg:block xl:absolute xl:left-1/2 xl:-translate-x-1/2"
    >
      <NavigationMenu.List className="flex items-center gap-4 rounded-full bg-white/70 px-5 py-3 ring-white/15 backdrop-blur-md transition-colors duration-300 group-data-[tone=dark]/header:bg-[#060a1c]/35 group-data-[tone=dark]/header:ring-1 group-data-[tone=dark]/header:backdrop-blur-none xl:gap-5 xl:px-7">
        {headerNav(messages).map((item) => (
          <NavigationMenu.Item key={item.label}>
            {isNavMenu(item) ? (
              <>
                <NavigationMenu.Trigger className={cn(TOP_LEVEL, "group")}>
                  {item.label}
                  <ChevronDown
                    aria-hidden
                    className="size-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180"
                  />
                </NavigationMenu.Trigger>
                <NavigationMenu.Content className="absolute top-0 left-0 data-[motion=from-end]:slide-in-from-right-8 data-[motion=from-start]:slide-in-from-left-8 data-[motion=to-end]:slide-out-to-right-8 data-[motion=to-start]:slide-out-to-left-8 data-[motion^=from-]:animate-in data-[motion^=from-]:fade-in data-[motion^=to-]:animate-out data-[motion^=to-]:fade-out">
                  <MenuPanel
                    menu={item}
                    featuredPost={featuredPost}
                    hiring={hiring}
                  />
                </NavigationMenu.Content>
              </>
            ) : (
              <SmartLink href={item.href} className={TOP_LEVEL}>
                {item.label}
              </SmartLink>
            )}
          </NavigationMenu.Item>
        ))}
      </NavigationMenu.List>

      <div className="absolute inset-x-0 top-[calc(100%-0.5rem)] flex justify-center xl:top-[calc(100%+0.5rem)]">
        <NavigationMenu.Viewport className="relative h-(--radix-navigation-menu-viewport-height) w-(--radix-navigation-menu-viewport-width) shrink-0 origin-top overflow-hidden rounded-3xl border border-black/5 bg-white shadow-[0_24px_60px_-20px_rgba(0,0,0,0.25)] transition-[width,height] duration-300 ease-out data-[state=closed]:animate-out data-[state=closed]:zoom-out-95 data-[state=closed]:fade-out data-[state=open]:animate-in data-[state=open]:zoom-in-95 data-[state=open]:fade-in" />
      </div>
    </NavigationMenu.Root>
  );
}
