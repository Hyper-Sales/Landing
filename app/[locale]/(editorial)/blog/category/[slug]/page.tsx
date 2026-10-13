import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import type { Metadata } from "next";

import { PostIndex } from "@/components/PostIndex";
import { toLocale } from "@/i18n/routing";
import { CATEGORIES, SITE, isCategory } from "@/lib/constants";
import { getPostsByCategory } from "@/lib/posts";
import { pageMetadata } from "@/lib/seo";

type Params = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isCategory(slug)) return {};
  const t = await getTranslations({
    locale: toLocale(locale),
    namespace: "Blog",
  });
  const label = t(`categories.${slug}`);
  return pageMetadata({
    title: label,
    description: t("category.description", { label, name: SITE.name }),
    path: `/blog/category/${slug}`,
    locale: toLocale(locale),
  });
}

export default async function CategoryPage({ params }: Params) {
  const { slug, ...rest } = await params;
  const locale = toLocale(rest.locale);
  setRequestLocale(locale);
  if (!isCategory(slug)) notFound();

  const t = await getTranslations("Blog");
  const posts = getPostsByCategory(slug, locale);

  return (
    <PostIndex
      posts={posts}
      activeCategory={slug}
      heading={t(`categories.${slug}`)}
      subheading={t("category.count", { count: posts.length })}
    />
  );
}
