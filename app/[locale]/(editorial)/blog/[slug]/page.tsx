import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import type { Metadata } from "next";

import { ArrowLeft, ArrowRight } from "lucide-react";

import { JsonLd } from "@/components/JsonLd";
import { MdxContent } from "@/components/MdxContent";
import { PostCard } from "@/components/PostCard";
import { PostCover } from "@/components/PostCover";
import { jsxText } from "@/i18n/jsx-text";
import { Link, redirect } from "@/i18n/navigation";
import { routing, toLocale } from "@/i18n/routing";
import {
  getAdjacentPosts,
  getAllPosts,
  getPostBySlug,
  getRelatedPosts,
} from "@/lib/posts";
import {
  SITE_URL,
  breadcrumbJsonLd,
  localizedUrl,
  ogImage,
  pageMetadata,
} from "@/lib/seo";
import { formatDate } from "@/lib/utils";

type Params = { params: Promise<{ locale: string; slug: string }> };

export async function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  return getAllPosts(toLocale(params.locale)).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPostBySlug(slug, toLocale(locale));
  if (!post) return {};

  const metadata = pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    locale: toLocale(locale),
    // Only the languages the post is written in.
    languages: routing.locales.filter((l) => getPostBySlug(slug, l)),
    type: "article",
    image: post.cover,
  });

  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: post.date,
      authors: post.authors.map((a) => a.name),
    },
  };
}

export default async function PostPage({ params }: Params) {
  const { slug, ...rest } = await params;
  const locale = toLocale(rest.locale);
  setRequestLocale(locale);
  const post = getPostBySlug(slug, locale);
  if (!post) {
    // A post written only in another language (the Hebrew explainers):
    // the footer's language link lands here, so send it to this blog.
    if (routing.locales.some((l) => getPostBySlug(slug, l)))
      redirect({ href: "/blog", locale });
    notFound();
  }

  const t = await getTranslations("Blog");
  const { previous, next } = getAdjacentPosts(slug, locale);
  const related = getRelatedPosts(slug, locale);

  const url = localizedUrl(`/blog/${post.slug}`, locale);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    image: `${SITE_URL}${post.cover ?? ogImage(post.title, locale)}`,
    author: post.authors.map((a) => ({ "@type": "Person", name: a.name })),
    // The company described in the root layout's structured data.
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: url,
  };

  return (
    <article>
      <JsonLd data={jsonLd} />
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: t("post.home"), path: "/" },
            { name: t("post.blog"), path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ],
          locale,
        )}
      />

      <header className="measure pt-6 text-center">
        <Link
          href={`/blog/category/${post.category}`}
          className="relative font-sans text-[13px] font-medium tracking-tight text-brand-blue no-underline after:absolute after:-inset-x-2 after:-inset-y-3 after:content-[''] hover:underline"
        >
          {t(`categories.${post.category}`)}
        </Link>

        <h1 className="mt-4 font-sans text-[2rem] leading-[1.18] font-medium tracking-tighter text-foreground md:text-[2.6rem]">
          {post.title}
        </h1>

        {post.description ? (
          <p className="mx-auto mt-4 max-w-[34rem] font-sans text-base leading-relaxed text-prose-muted">
            {post.description}
          </p>
        ) : null}

        <div className="mt-6 font-sans text-[13.5px] text-prose-muted">
          {post.authors.length > 0 ? (
            <p>
              {post.authors.map((a, i) => (
                <span key={a.name}>
                  {i > 0 ? ", " : ""}
                  {a.name}
                  {a.affiliation ? ` (${a.affiliation})` : ""}
                </span>
              ))}
            </p>
          ) : null}
          <p className="mt-1">
            <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
            <span aria-hidden="true"> · </span>
            {jsxText((v) => t.rich("post.minRead", v), {
              minutes: post.readingMinutes,
            })}
          </p>
        </div>
      </header>

      {post.showCover ? (
        <div className="measure-wide mt-12">
          <PostCover
            slug={post.slug}
            title={post.title}
            cover={post.cover}
            alt={post.coverAlt}
            priority
            sizes="(max-width: 1024px) 100vw, 860px"
            className="aspect-[2/1] w-full rounded-2xl"
          />
        </div>
      ) : null}

      <div className="measure prose mt-14">
        <MdxContent source={post.content} />
      </div>

      {(previous || next) && (
        <nav
          aria-label={t("post.morePosts")}
          className="measure mt-20 grid grid-cols-1 gap-4 border-t border-border pt-8 sm:grid-cols-2"
        >
          {previous ? (
            <Link
              href={`/blog/${previous.slug}`}
              className="group flex flex-col gap-1 rounded-xl border border-border p-4 no-underline transition-colors hover:border-brand-blue/40"
            >
              <span className="flex items-center gap-1.5 font-sans text-[12px] text-prose-muted">
                <ArrowLeft className="size-3.5" aria-hidden="true" />
                {t("post.previous")}
              </span>
              <span className="font-sans text-[15px] leading-snug font-medium tracking-tight text-foreground group-hover:text-brand-blue">
                {previous.title}
              </span>
            </Link>
          ) : (
            <span />
          )}

          {next ? (
            <Link
              href={`/blog/${next.slug}`}
              className="group flex flex-col gap-1 rounded-xl border border-border p-4 text-end no-underline transition-colors hover:border-brand-blue/40 sm:items-end"
            >
              <span className="flex items-center gap-1.5 font-sans text-[12px] text-prose-muted">
                {t("post.next")}
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </span>
              <span className="font-sans text-[15px] leading-snug font-medium tracking-tight text-foreground group-hover:text-brand-blue">
                {next.title}
              </span>
            </Link>
          ) : null}
        </nav>
      )}

      {related.length > 0 && (
        <section className="page-width mt-24 border-t border-border pt-14 pb-8">
          <h2 className="mb-8 font-sans text-2xl font-medium tracking-tight text-foreground">
            {t("post.keepReading")}
          </h2>
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <PostCard key={p.slug} post={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
