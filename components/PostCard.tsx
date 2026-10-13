import { useLocale, useTranslations } from "next-intl";

import { PostCover } from "@/components/PostCover";
import { Reveal } from "@/components/Reveal";
import { Link } from "@/i18n/navigation";
import { cn, formatDate } from "@/lib/utils";

import type { PostMeta } from "@/lib/posts";

export function PostCard({
  post,
  index = 0,
  className,
}: {
  post: PostMeta;
  index?: number;
  className?: string;
}) {
  const t = useTranslations("Blog");
  const locale = useLocale();
  return (
    <Reveal as="article" index={index} className={className}>
      <Link
        href={`/blog/${post.slug}`}
        className="group flex h-full flex-col no-underline"
      >
        <PostCover
          slug={post.slug}
          title={post.title}
          cover={post.cover}
          alt={post.coverAlt}
          className="aspect-[16/10] w-full rounded-2xl"
        />

        <div className="mt-5 flex flex-1 flex-col">
          <div className="flex items-center gap-2 text-[13px] tracking-tight text-prose-muted">
            <span className="font-medium text-brand-blue">
              {t(`categories.${post.category}`)}
            </span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
          </div>

          <h3
            className={cn(
              "mt-2 text-xl leading-[1.25] font-medium tracking-tight text-foreground",
              "transition-colors group-hover:text-brand-blue",
            )}
          >
            {post.title}
          </h3>

          {post.description ? (
            <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-prose-muted">
              {post.description}
            </p>
          ) : null}
        </div>
      </Link>
    </Reveal>
  );
}
