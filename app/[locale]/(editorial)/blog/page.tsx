import { getTranslations, setRequestLocale } from "next-intl/server";

import type { Metadata } from "next";

import { PostIndex } from "@/components/PostIndex";
import { toLocale } from "@/i18n/routing";
import { getAllPosts, getFeaturedPost } from "@/lib/posts";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "Blog.seo" });
  return pageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/blog",
    locale,
  });
}

export default async function BlogIndexPage({ params }: Props) {
  const locale = toLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations("Blog.index");
  const featured = getFeaturedPost(locale);
  const posts = getAllPosts(locale).filter((p) => p.slug !== featured?.slug);

  return (
    <PostIndex
      featured={featured}
      posts={posts}
      heading={t("heading")}
      subheading={t("subheading")}
    />
  );
}
