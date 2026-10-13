import { clientEnv } from "./env";

import type { Messages } from "next-intl";

/**
 * The Solutions catalog: every industry and use-case page, in menu order.
 * Kept light (no page content) because the header menu and the homepage
 * hero import it; each page's full content is in lib/solution-content.ts.
 * Titles, taglines, summaries and prompts are in
 * messages/<locale>/Solutions.json.
 */

export type SolutionKind = "industries" | "use-cases";

export type SolutionEntry = {
  kind: SolutionKind;
  slug: string;
  /** Menu label and card title. */
  title: string;
  /** A few words under the title in the Solutions menu. */
  tagline: string;
  /** One line for overview cards and page descriptions. */
  summary: string;
  /** Example prompt; the "Build this agent" button prefills sign-up with it. */
  prompt: string;
};

type SolutionSlug = keyof Messages["Solutions"]["entries"];

const INDUSTRY_SLUGS: SolutionSlug[] = [
  "healthcare",
  "financial-services",
  "insurance",
  "logistics",
  "retail",
  "travel-hospitality",
];

// Also the example chips under the homepage hero's prompt box.
const USE_CASE_SLUGS: SolutionSlug[] = [
  "sales-agent",
  "customer-support",
  "receptionist",
  "appointment-booking",
  "lead-qualification",
  "survey",
];

/** Every page's kind and slug, for the sitemap and static params. */
export const SOLUTION_PAGES: Pick<SolutionEntry, "kind" | "slug">[] = [
  ...INDUSTRY_SLUGS.map((slug) => ({ kind: "industries" as const, slug })),
  ...USE_CASE_SLUGS.map((slug) => ({ kind: "use-cases" as const, slug })),
];

export const INDUSTRY_PAGE_SLUGS: string[] = INDUSTRY_SLUGS;
export const USE_CASE_PAGE_SLUGS: string[] = USE_CASE_SLUGS;

/** The Solutions catalog in one language. */
export function solutionCatalog(copy: Messages["Solutions"]) {
  const entry =
    (kind: SolutionKind) =>
    (slug: SolutionSlug): SolutionEntry => ({
      kind,
      slug,
      ...copy.entries[slug],
    });
  const INDUSTRIES = INDUSTRY_SLUGS.map(entry("industries"));
  const USE_CASES = USE_CASE_SLUGS.map(entry("use-cases"));

  return {
    INDUSTRIES,
    USE_CASES,
    SOLUTION_KINDS: {
      industries: { ...copy.kinds.industries, entries: INDUSTRIES },
      "use-cases": { ...copy.kinds["use-cases"], entries: USE_CASES },
    },
  };
}

export const solutionHref = (entry: Pick<SolutionEntry, "kind" | "slug">) =>
  `/${entry.kind}/${entry.slug}`;

/** Same sign-up link the homepage hero's Build button produces. */
export function buildAgentHref(prompt = "", integrations: string[] = []) {
  const params = new URLSearchParams();
  if (prompt) params.set("prompt", prompt);
  if (integrations.length > 0)
    params.set("integrations", integrations.join(","));
  const query = params.toString();
  return `${clientEnv.NEXT_PUBLIC_APP_URL}/signup${query ? `?${query}` : ""}`;
}
