import { API_DOCS_URL } from "./constants";
import { productCatalog } from "./products";
import { solutionCatalog, solutionHref } from "./solutions";

import type { Messages } from "next-intl";

/**
 * Header menus and footer columns. Desktop shows each header menu as a
 * dropdown panel; the mobile menu shows the same content as collapsible
 * sections. The footer lists the same pages, titles only. The words are in
 * messages/<locale>/Navigation.json (plus Products and Solutions).
 *
 * To add a page: give its link an `href`. A link without one is a page that
 * doesn't exist yet; it shows a "Soon" tag instead of linking anywhere (one
 * tag on the column heading when none of the column's pages exist yet).
 */

export type NavLink = {
  title: string;
  description?: string;
  href?: string;
  /** "hiring" shows a "We're hiring" tag while a role is open. */
  tag?: "hiring";
};

export type NavColumn = {
  /** Leave out to continue the previous column's list under its heading. */
  heading?: string;
  /** Makes the heading a link, e.g. to an overview page. */
  headingHref?: string;
  links: NavLink[];
};

/** Artwork drawn in code for a feature card (the site has no photos yet). */
export type NavFeatureArt = "stories" | "api";

export type NavFeature = {
  title: string;
  description: string;
  cta: string;
  /** Leave out while the page doesn't exist yet; the card shows "Coming soon". */
  href?: string;
  art: NavFeatureArt;
};

export type NavMenu = {
  label: string;
  columns: NavColumn[];
  /** Adds an "Integrations" column with the logos from the hero's Connect menu. */
  showIntegrations?: boolean;
  /** Strip along the bottom of the panel. */
  footer?: { title: string; cta: string; href: string };
  /**
   * Card in its own column on the right of the panel. "featured-post" shows
   * the blog's featured post (its `featured: true` post, else the newest).
   */
  feature?: NavFeature | "featured-post";
};

/** The blog post the Resources card shows; read on the server in the layout. */
export type NavFeaturedPost = {
  title: string;
  description: string;
  href: string;
  category: string;
  /** The post's cover image, shown on the card in place of the drawn tile. */
  cover?: string;
};

export type NavItem = NavMenu | { label: string; href: string };

export const isNavMenu = (item: NavItem): item is NavMenu => "columns" in item;

export const isExternalHref = (href: string) => /^https?:\/\//.test(href);

/** The copy the menus and footer are built from. */
export type NavCopy = Pick<Messages, "Navigation" | "Products" | "Solutions">;

function navParts(copy: NavCopy) {
  const nav = copy.Navigation;
  const { PRODUCTS, DEPLOY, PRODUCT_PAGES } = productCatalog(copy.Products);
  const { INDUSTRIES, USE_CASES } = solutionCatalog(copy.Solutions);

  /** Pages linked from both the header and the footer, defined once. */
  const PAGES = {
    blog: { ...nav.pages.blog, href: "/blog" },
    tutorials: { ...nav.pages.tutorials, href: "/blog/category/tutorials" },
    announcements: {
      ...nav.pages.announcements,
      href: "/blog/category/announcements",
    },
    careers: { ...nav.pages.careers, href: "/careers" },
    press: { ...nav.pages.press, href: "/press" },
    trust: { ...nav.pages.trust, href: "/trust" },
    contact: { ...nav.pages.contact, href: "/contact-us" },
    affiliates: { ...nav.pages.affiliates, href: "/affiliates" },
    partners: { ...nav.pages.partners, href: "/partners" },
  } satisfies Record<string, NavLink>;

  // The headings open the matching section of /solutions.
  const INDUSTRIES_COLUMN: NavColumn = {
    heading: nav.columns.industries,
    headingHref: "/solutions#industries",
    links: INDUSTRIES.map((entry) => ({
      title: entry.title,
      description: entry.tagline,
      href: solutionHref(entry),
    })),
  };

  const USE_CASES_COLUMN: NavColumn = {
    heading: nav.columns.useCases,
    headingHref: "/solutions#use-cases",
    links: USE_CASES.map((entry) => ({
      title: entry.title,
      description: entry.tagline,
      href: solutionHref(entry),
    })),
  };

  return {
    nav,
    PRODUCTS,
    DEPLOY,
    PRODUCT_PAGES,
    PAGES,
    INDUSTRIES_COLUMN,
    USE_CASES_COLUMN,
  };
}

export function headerNav(copy: NavCopy): NavItem[] {
  const { nav, PRODUCTS, DEPLOY, PAGES, INDUSTRIES_COLUMN, USE_CASES_COLUMN } =
    navParts(copy);
  return [
    {
      label: nav.menus.product,
      columns: [
        {
          heading: nav.columns.build,
          // Products without a page yet point at the homepage features.
          links: PRODUCTS.map((product) => ({
            title: product.title,
            description: product.tagline,
            href: product.href ?? "/#features",
          })),
        },
        {
          heading: nav.columns.deploy,
          links: DEPLOY.map((product) => ({
            title: product.title,
            description: product.tagline,
            href: product.href ?? "/#features",
          })),
        },
      ],
      footer: {
        title: nav.liveDemoStrip.title,
        cta: nav.liveDemoStrip.cta,
        href: "/#live-demo",
      },
    },
    {
      label: nav.menus.solutions,
      // After ElevenLabs' Solutions menu: use cases first, each with a tagline.
      columns: [USE_CASES_COLUMN, INDUSTRIES_COLUMN],
      feature: {
        ...nav.storiesCard,
        href: "/customers",
        art: "stories",
      },
    },
    {
      label: nav.menus.developers,
      columns: [],
      showIntegrations: true,
      feature: {
        ...nav.apiCard,
        href: API_DOCS_URL,
        art: "api",
      },
    },
    {
      label: nav.menus.resources,
      // No Learn column (owner's call): Tutorials and Announcements are tabs on
      // the blog, so the menu links to the blog once.
      columns: [
        {
          heading: nav.columns.company,
          links: [
            PAGES.blog,
            { ...PAGES.careers, tag: "hiring" },
            PAGES.press,
            PAGES.trust,
            PAGES.contact,
          ],
        },
        {
          heading: nav.columns.partners,
          links: [PAGES.affiliates, PAGES.partners],
        },
      ],
      feature: "featured-post",
    },
    { label: nav.menus.pricing, href: "/pricing" },
  ];
}

/** Footer link columns, left to right. Links without an `href` are skipped. */
export function footerNav(copy: NavCopy): (NavColumn & { heading: string })[] {
  const { nav, PRODUCT_PAGES, PAGES, INDUSTRIES_COLUMN, USE_CASES_COLUMN } =
    navParts(copy);
  return [
    {
      heading: nav.footerColumns.product,
      links: [
        { title: nav.footerLinks.features, href: "/#features" },
        ...PRODUCT_PAGES,
        { title: nav.footerLinks.liveDemo, href: "/#live-demo" },
        { title: nav.footerLinks.solutions, href: "/solutions" },
        { title: nav.footerLinks.pricing, href: "/pricing" },
        { title: nav.footerLinks.apiDocs, href: API_DOCS_URL },
      ],
    },
    { ...INDUSTRIES_COLUMN, heading: nav.footerColumns.industries },
    { ...USE_CASES_COLUMN, heading: nav.footerColumns.useCases },
    {
      heading: nav.footerColumns.resources,
      links: [
        PAGES.blog,
        PAGES.tutorials,
        PAGES.announcements,
        { title: nav.footerLinks.customerStories, href: "/customers" },
      ],
    },
    {
      heading: nav.footerColumns.company,
      links: [
        PAGES.careers,
        PAGES.press,
        PAGES.affiliates,
        PAGES.partners,
        PAGES.trust,
        PAGES.contact,
      ],
    },
  ];
}
