import { routing, type Locale } from "@/i18n/routing";
import { CATEGORIES } from "@/lib/constants";
import { PUBLISHED_STORY_SLUGS, customerStoryHref } from "@/lib/customers";
import { getAllPosts } from "@/lib/posts";
import { PRODUCT_PATHS } from "@/lib/products";
import { getAllRoles } from "@/lib/roles";
import { languageAlternates, localizedUrl } from "@/lib/seo";
import { SOLUTION_PAGES, solutionHref } from "@/lib/solutions";

import type { MetadataRoute } from "next";

/**
 * Every public page, in each language it exists in, with its other
 * languages as alternates. Only posts carry a date: search engines stop
 * trusting `lastModified` when every page claims to have changed on every
 * build.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (
    path: string,
    priority: number,
    languages: readonly Locale[] = routing.locales,
    lastModified?: Date,
  ): MetadataRoute.Sitemap =>
    languages.map((locale) => {
      const alternates = languageAlternates(path, languages);
      return {
        url: localizedUrl(path, locale),
        ...(lastModified && { lastModified }),
        priority,
        ...(alternates && { alternates: { languages: alternates } }),
      };
    });

  // Posts and roles exist in the languages they are written in.
  const postLanguages = new Map<string, Locale[]>();
  const roleLanguages = new Map<string, Locale[]>();
  for (const locale of routing.locales) {
    for (const post of getAllPosts(locale))
      postLanguages.set(post.slug, [
        ...(postLanguages.get(post.slug) ?? []),
        locale,
      ]);
    for (const role of getAllRoles(locale))
      roleLanguages.set(role.slug, [
        ...(roleLanguages.get(role.slug) ?? []),
        locale,
      ]);
  }
  // The English date when there is one (posts written only in Hebrew
  // have their own).
  const postDates = new Map(
    [...routing.locales]
      .reverse()
      .flatMap((locale) =>
        getAllPosts(locale).map((post) => [post.slug, post.date] as const),
      ),
  );

  return [
    ...page("/", 1),
    ...page("/pricing", 0.9),
    ...page("/solutions", 0.9),
    ...PRODUCT_PATHS.flatMap((href) => page(href, 0.9)),
    ...[
      ...SOLUTION_PAGES.filter((entry) => entry.kind === "use-cases"),
      ...SOLUTION_PAGES.filter((entry) => entry.kind === "industries"),
    ].flatMap((entry) => page(solutionHref(entry), 0.9)),
    ...page("/customers", 0.8),
    ...PUBLISHED_STORY_SLUGS.flatMap((slug) =>
      page(customerStoryHref({ slug }), 0.8),
    ),
    ...page("/blog", 0.8),
    ...CATEGORIES.flatMap((c) => page(`/blog/category/${c.slug}`, 0.5)),
    ...[...postLanguages].flatMap(([slug, languages]) => {
      const date = postDates.get(slug);
      return page(
        `/blog/${slug}`,
        0.7,
        languages,
        date ? new Date(date) : undefined,
      );
    }),
    ...page("/contact-us", 0.7),
    ...page("/trust", 0.5),
    ...page("/careers", 0.5),
    ...[...roleLanguages].flatMap(([slug, languages]) =>
      page(`/careers/${slug}`, 0.4, languages),
    ),
    ...page("/press", 0.4),
    ...page("/affiliates", 0.5),
    ...page("/partners", 0.5),
    ...page("/affiliates/apply", 0.3),
    ...page("/partners/apply", 0.3),
    // English only (the owner's call).
    ...page("/privacy-policy", 0.2, ["en"]),
    ...page("/terms-of-service", 0.2, ["en"]),
    ...page("/dpa", 0.2, ["en"]),
  ];
}
