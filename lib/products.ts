import type { Messages } from "next-intl";

/**
 * The Product menu's Build and Deploy columns, in menu order. A link
 * without an `href` has no page yet, so the menu points it at the homepage
 * features until its page ships. The footer and sitemap list each page
 * once (PRODUCT_PAGES). Titles and taglines are in messages/<locale>/Products.json.
 */

export type ProductId = keyof Messages["Products"];

export type Product = {
  title: string;
  /** A few words under the title in the Product menu. */
  tagline: string;
  href?: string;
};

const BUILD: { id: ProductId; href?: string }[] = [
  { id: "agents", href: "/product/agents" },
  // Human handoff and tools are part of Workflows, not pages of their own.
  { id: "workflows", href: "/product/workflows" },
  { id: "knowledgeBase", href: "/product/knowledge-base" },
];

/** One Phone calls page for inbound and outbound (owner's call, 2026-10-10). */
const DEPLOY_PAGES: { id: ProductId; href?: string }[] = [
  { id: "phoneCalls", href: "/product/phone-calls" },
  { id: "websiteWidget", href: "/product/website-widget" },
];

/** Every product page once, for the footer and the sitemap. */
const PAGES: { id: ProductId; href: string }[] = [
  ...BUILD.flatMap(({ id, href }) => (href ? [{ id, href }] : [])),
  { id: "phoneCalls", href: "/product/phone-calls" },
  { id: "websiteWidget", href: "/product/website-widget" },
];

/** Every product page's address, for the sitemap. */
export const PRODUCT_PATHS = PAGES.map(({ href }) => href);

/** The Products catalog in one language. */
export function productCatalog(copy: Messages["Products"]) {
  const withCopy = ({ id, href }: { id: ProductId; href?: string }) => ({
    ...copy[id],
    href,
  });
  return {
    PRODUCTS: BUILD.map(withCopy) as Product[],
    DEPLOY: DEPLOY_PAGES.map(withCopy) as Product[],
    PRODUCT_PAGES: PAGES.map(({ id, href }) => ({
      title: copy[id].title,
      href,
    })),
  };
}
