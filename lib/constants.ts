import { clientEnv } from "./env";

export const INITIAL_LOAD_DURATION = 2000;

// Public API reference (Scalar), linked from the header and footer.
// The header's menus and the footer's columns live in lib/navigation.ts.
export const API_DOCS_URL = "https://api.hyper-sales.com/";

export type SocialNetwork = "linkedin" | "x" | "facebook";

// Add Facebook here once its page URL is confirmed; the footer already has
// its icon. Each network's name is in messages/<locale>/Common.json.
export const socialLinks: {
  network: SocialNetwork;
  href: string;
}[] = [
  {
    network: "linkedin",
    href: "https://www.linkedin.com/company/108098022",
  },
  { network: "x", href: "https://x.com/hyper.sc.ai" },
];

/** Pages that exist in English only (the owner's call): no Hebrew version. */
export const ENGLISH_ONLY_PATHS = [
  "/privacy-policy",
  "/terms-of-service",
  "/dpa",
  "/dev/animated-logo",
];

/** Labels in messages/<locale>/Common.json (`legal`). */
export const legalLinks = [
  { id: "privacy", href: "/privacy-policy" },
  { id: "terms", href: "/terms-of-service" },
] as const;

/* Blog, careers, press and programs (app/(editorial)) */

export const SITE = {
  name: clientEnv.NEXT_PUBLIC_PROJECT_NAME,
  url: clientEnv.NEXT_PUBLIC_URL,
  contactMail: clientEnv.NEXT_PUBLIC_CONTACT_MAIL,
} as const;

/**
 * Where affiliate and partner applications are sent, and the address
 * shown to applicants if sending fails.
 */
export const PARTNERS_EMAIL =
  process.env.NEXT_PUBLIC_PARTNERS_MAIL || "partners@hyper.sc";

/** Where job applications are sent. */
export const CAREERS_EMAIL =
  process.env.NEXT_PUBLIC_CAREERS_MAIL || "careers@hyper.sc";

/** Labels in messages/<locale>/Blog.json (`categories`). */
export const CATEGORIES = [
  { slug: "tutorials" },
  { slug: "announcements" },
  { slug: "general" },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];

export const isCategory = (slug: string): slug is CategorySlug =>
  CATEGORIES.some((c) => c.slug === slug);
