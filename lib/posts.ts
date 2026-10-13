import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";
import readingTime from "reading-time";

import { type Locale, routing } from "@/i18n/routing";

import type { CategorySlug } from "./constants";

/**
 * The single content source. Every page reads posts through these
 * functions and nothing else touches the filesystem — swapping MDX
 * for a CMS later means reimplementing this file, not the pages.
 *
 * English posts are content/posts/<slug>.mdx; a post in another language
 * is content/posts/<locale>/<slug>.mdx, under the same slug.
 */

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

const postsDir = (locale: Locale) =>
  locale === routing.defaultLocale ? POSTS_DIR : path.join(POSTS_DIR, locale);

export type Author = {
  name: string;
  affiliation?: string;
};

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: CategorySlug;
  authors: Author[];
  cover?: string;
  coverAlt?: string;
  /** Renders the cover as the hero at the top of the post. */
  showCover: boolean;
  featured: boolean;
  draft: boolean;
  readingMinutes: number;
};

export type Post = PostMeta & { content: string };

function normalizeAuthors(raw: unknown): Author[] {
  if (!raw) return [];
  const list = Array.isArray(raw) ? raw : [raw];
  return list.flatMap((entry) => {
    if (typeof entry === "string") return [{ name: entry }];
    if (entry && typeof entry === "object" && "name" in entry) {
      const { name, affiliation } = entry as Author;
      return [{ name, affiliation }];
    }
    return [];
  });
}

function readPost(dir: string, fileName: string): Post {
  const slug = fileName.replace(/\.mdx?$/, "");
  const raw = fs.readFileSync(path.join(dir, fileName), "utf8");
  const { data, content } = matter(raw);

  return {
    slug,
    title: data.title ?? slug,
    description: data.description ?? "",
    date: data.date
      ? new Date(data.date).toISOString()
      : new Date().toISOString(),
    category: (data.category ?? "general") as CategorySlug,
    authors: normalizeAuthors(data.authors ?? data.author),
    cover: data.cover,
    coverAlt: data.coverAlt ?? data.title ?? "",
    showCover: data.showCover ?? true,
    featured: Boolean(data.featured),
    draft: Boolean(data.draft),
    readingMinutes: Math.max(1, Math.round(readingTime(content).minutes)),
    content,
  };
}

function allPostsUnfiltered(locale: Locale): Post[] {
  const dir = postsDir(locale);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => /\.mdx?$/.test(f))
    .map((f) => readPost(dir, f))
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
}

/** Drafts are hidden in production, visible while developing. */
export function getAllPosts(locale: Locale = routing.defaultLocale): Post[] {
  const posts = allPostsUnfiltered(locale);
  return process.env.NODE_ENV === "production"
    ? posts.filter((p) => !p.draft)
    : posts;
}

export function getPostBySlug(
  slug: string,
  locale: Locale = routing.defaultLocale,
): Post | undefined {
  return getAllPosts(locale).find((p) => p.slug === slug);
}

export function getPostsByCategory(
  category?: string,
  locale: Locale = routing.defaultLocale,
): Post[] {
  const posts = getAllPosts(locale);
  if (!category || category === "all") return posts;
  return posts.filter((p) => p.category === category);
}

/** The post shown in the index hero: explicit `featured`, else newest. */
export function getFeaturedPost(
  locale: Locale = routing.defaultLocale,
): Post | undefined {
  const posts = getAllPosts(locale);
  return posts.find((p) => p.featured) ?? posts[0];
}

/** Previous / next by date, for the post footer paginator. */
export function getAdjacentPosts(
  slug: string,
  locale: Locale = routing.defaultLocale,
) {
  const posts = getAllPosts(locale);
  const i = posts.findIndex((p) => p.slug === slug);
  if (i === -1) return { previous: undefined, next: undefined };
  return {
    // posts[] is newest-first, so "next" is the newer neighbour.
    next: i > 0 ? posts[i - 1] : undefined,
    previous: i < posts.length - 1 ? posts[i + 1] : undefined,
  };
}

/** Same category first, then most recent, excluding the current post. */
export function getRelatedPosts(
  slug: string,
  locale: Locale = routing.defaultLocale,
  limit = 3,
): Post[] {
  const current = getPostBySlug(slug, locale);
  if (!current) return [];
  const rest = getAllPosts(locale).filter((p) => p.slug !== slug);
  return rest
    .sort((a, b) => {
      const aMatch = a.category === current.category ? 0 : 1;
      const bMatch = b.category === current.category ? 0 : 1;
      if (aMatch !== bMatch) return aMatch - bMatch;
      return +new Date(b.date) - +new Date(a.date);
    })
    .slice(0, limit);
}

export function getCategoryCounts(
  locale: Locale = routing.defaultLocale,
): Record<string, number> {
  return getAllPosts(locale).reduce<Record<string, number>>((acc, p) => {
    acc[p.category] = (acc[p.category] ?? 0) + 1;
    return acc;
  }, {});
}
