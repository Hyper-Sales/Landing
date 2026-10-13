import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";

import { type Locale, routing } from "@/i18n/routing";

/**
 * Content source for open roles. Mirrors lib/posts.ts: the only module
 * that reads role files from disk, so moving to an ATS later means
 * reimplementing this file rather than editing pages.
 *
 * English roles are content/roles/<slug>.mdx; a role in another language
 * is content/roles/<locale>/<slug>.mdx, under the same slug.
 */

const ROLES_DIR = path.join(process.cwd(), "content", "roles");

const rolesDir = (locale: Locale) =>
  locale === routing.defaultLocale ? ROLES_DIR : path.join(ROLES_DIR, locale);

export type RoleMeta = {
  slug: string;
  title: string;
  /** e.g. "Research and Development (R&D)" */
  department: string;
  /** e.g. "Full-time" */
  type: string;
  /** e.g. "Tel Aviv · Hybrid" */
  location: string;
  /** One line used on the card and in metadata. */
  summary: string;
  /** Lower sorts first; ties break alphabetically. */
  order: number;
  draft: boolean;
};

export type Role = RoleMeta & { content: string };

function readRole(dir: string, fileName: string): Role {
  const slug = fileName.replace(/\.mdx?$/, "");
  const raw = fs.readFileSync(path.join(dir, fileName), "utf8");
  const { data, content } = matter(raw);

  return {
    slug,
    title: data.title ?? slug,
    department: data.department ?? "",
    type: data.type ?? "Full-time",
    location: data.location ?? "Tel Aviv · Hybrid",
    summary: data.summary ?? "",
    order: typeof data.order === "number" ? data.order : 99,
    draft: Boolean(data.draft),
    content,
  };
}

export function getAllRoles(locale: Locale = routing.defaultLocale): Role[] {
  const dir = rolesDir(locale);
  if (!fs.existsSync(dir)) return [];

  const roles = fs
    .readdirSync(dir)
    .filter((f) => /\.mdx?$/.test(f))
    .map((f) => readRole(dir, f))
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));

  // Drafts are hidden in production, visible while developing.
  return process.env.NODE_ENV === "production"
    ? roles.filter((r) => !r.draft)
    : roles;
}

export function getRoleBySlug(
  slug: string,
  locale: Locale = routing.defaultLocale,
): Role | undefined {
  return getAllRoles(locale).find((r) => r.slug === slug);
}

/**
 * Groups roles by department, preserving the sort order within each.
 * `other` names the group of roles without a department.
 */
export function getRolesByDepartment(
  locale: Locale = routing.defaultLocale,
  other = "Other",
): [string, Role[]][] {
  const grouped = new Map<string, Role[]>();
  for (const role of getAllRoles(locale)) {
    const key = role.department || other;
    grouped.set(key, [...(grouped.get(key) ?? []), role]);
  }
  return [...grouped.entries()];
}

/** `mailto:` with the subject and body prefilled (the words are the
 *  role page's, in its language). */
export function applyMailto(email: string, subject: string, body: string) {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
