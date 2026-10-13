import { useTranslations } from "next-intl";

import { CategoryFilter } from "@/components/CategoryFilter";
import { FeaturedPost } from "@/components/FeaturedPost";
import { PostCard } from "@/components/PostCard";

import type { PostMeta } from "@/lib/posts";

type PostIndexProps = {
  featured?: PostMeta;
  posts: PostMeta[];
  activeCategory?: string;
  heading: string;
  subheading: string;
};

export function PostIndex({
  featured,
  posts,
  activeCategory,
  heading,
  subheading,
}: PostIndexProps) {
  const t = useTranslations("Blog.index");
  return (
    <>
      {featured ? (
        <section className="page-width pt-4 pb-20 md:pb-28">
          <FeaturedPost post={featured} />
        </section>
      ) : null}

      <section className="page-width pb-28">
        <header className="mb-8">
          <h1 className="text-4xl leading-none font-medium tracking-tighter text-foreground md:text-5xl">
            {heading}
          </h1>
          <p className="mt-3 text-base text-prose-muted md:text-lg">
            {subheading}
          </p>
        </header>

        <div className="mb-10 border-b border-border pb-4">
          <CategoryFilter active={activeCategory} />
        </div>

        {posts.length === 0 ? (
          <p className="py-16 text-center text-prose-muted">{t("empty")}</p>
        ) : (
          <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <PostCard key={post.slug} post={post} index={i % 3} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
