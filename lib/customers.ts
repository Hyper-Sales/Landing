/**
 * Customer stories, in the order /customers lists them (the first is also
 * the story on /solutions). Each story has its own page under
 * app/customers/<slug>. Only publish facts the customer has approved.
 * Titles, summaries, names, roles and quotes are in
 * messages/<locale>/Customers.json (`stories`).
 *
 * A `hidden` story is left out everywhere and its page is not found in
 * production; in development it still opens, for review.
 */

import type { Messages } from "next-intl";

export type CustomerStory = {
  slug: string;
  company: string;
  title: string;
  summary: string;
  industry: string;
  person: {
    name: string;
    role: string;
    photo: string;
    /** Where the face is, for small round crops (CSS object-position). */
    focus: string;
  };
  /** The story's headline quote, as the person approved it. */
  quote: string;
  hidden?: boolean;
};

type StorySlug = keyof Messages["Customers"]["stories"];

const STORIES: {
  slug: StorySlug;
  person: { photo: string; focus: string };
  hidden?: boolean;
}[] = [
  {
    slug: "matenix",
    // Its quote is a DRAFT until Eliasaf approves it (see
    // app/customers/matenix/page.tsx).
    person: {
      photo: "/images/customers/eliasaf-nahmani.jpg",
      focus: "50% 22%",
    },
  },
  {
    slug: "kisluk-engineering",
    // Hidden by the owner before launch (2026-10-10). Sigalit approved her
    // quote (2026-10-06).
    hidden: true,
    person: { photo: "/images/customers/sigalit-kisluk.jpg", focus: "50% 40%" },
  },
];

/** Every story in one language. */
export function customerStories(copy: Messages["Customers"]): CustomerStory[] {
  return STORIES.map(({ slug, person, hidden }) => {
    const { person: who, ...words } = copy.stories[slug];
    return {
      slug,
      ...words,
      person: { ...who, ...person },
      ...(hidden ? { hidden } : {}),
    };
  });
}

/** The stories shown on the site. */
export const publishedStories = (copy: Messages["Customers"]) =>
  customerStories(copy).filter((story) => !story.hidden);

/** The published stories' slugs, for the sitemap. */
export const PUBLISHED_STORY_SLUGS = STORIES.filter((s) => !s.hidden).map(
  (s) => s.slug,
);

/** Whether a story's page is not found (hidden, in production). */
export const isStoryHidden = (story: Pick<CustomerStory, "hidden">) =>
  Boolean(story.hidden) && process.env.NODE_ENV === "production";

export const customerStoryHref = (story: Pick<CustomerStory, "slug">) =>
  `/customers/${story.slug}`;
