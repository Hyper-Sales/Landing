import { useLocale, useTranslations } from "next-intl";

import { ArrowRight } from "lucide-react";

import { PostCover } from "@/components/PostCover";
import { Link } from "@/i18n/navigation";
import { formatDate } from "@/lib/utils";

import type { PostMeta } from "@/lib/posts";

/** The index hero: oversized cover on the left, metadata on the right. */
export function FeaturedPost({ post }: { post: PostMeta }) {
  const t = useTranslations("Blog");
  const locale = useLocale();
  return (
    <article className="group grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
      <Link
        href={`/blog/${post.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className="block no-underline"
      >
        <PostCover
          slug={post.slug}
          title={post.title}
          cover={post.cover}
          alt={post.coverAlt}
          priority
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="aspect-[16/10] w-full rounded-3xl"
        />
      </Link>

      <div>
        <div className="flex items-center gap-2 text-[13px] tracking-tight text-prose-muted">
          <span className="font-medium text-brand-blue">
            {t(`categories.${post.category}`)}
          </span>
          <span aria-hidden="true">·</span>
          <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
        </div>

        <h2 className="mt-3 text-3xl leading-[1.12] font-medium tracking-tighter text-foreground md:text-4xl lg:text-[2.75rem]">
          <Link
            href={`/blog/${post.slug}`}
            className="no-underline transition-colors hover:text-brand-blue"
          >
            {post.title}
          </Link>
        </h2>

        {post.description ? (
          <p className="mt-4 max-w-xl text-base leading-relaxed text-prose-muted md:text-[1.0625rem]">
            {post.description}
          </p>
        ) : null}

        <Link
          href={`/blog/${post.slug}`}
          className="mt-4 -mb-2 inline-flex items-center gap-1.5 py-2 text-[15px] font-medium tracking-tight text-brand-blue no-underline"
        >
          {t("readMore")}
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
