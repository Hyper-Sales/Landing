import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { CATEGORIES } from "@/lib/constants";
import { cn } from "@/lib/utils";

/** Server-rendered pills — each is a real URL, so categories are
 *  crawlable and shareable rather than client-side state. */
export function CategoryFilter({ active }: { active?: string }) {
  const t = useTranslations("Blog");
  const tabs = [
    { slug: "all", label: t("filter.all"), href: "/blog" },
    ...CATEGORIES.map((c) => ({
      slug: c.slug,
      label: t(`categories.${c.slug}`),
      href: `/blog/category/${c.slug}`,
    })),
  ];
  const current = active ?? "all";

  return (
    <nav aria-label={t("filter.label")}>
      <ul className="-mx-1 no-scrollbar flex items-center gap-1 overflow-x-auto px-1">
        {tabs.map((tab) => {
          const isActive = tab.slug === current;
          return (
            <li key={tab.slug}>
              <Link
                href={tab.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "inline-flex rounded-full px-4 py-1.5 text-[15px] tracking-tight whitespace-nowrap no-underline transition-colors",
                  isActive
                    ? "bg-surface-sunken font-medium text-foreground"
                    : "text-prose-muted hover:text-foreground",
                )}
              >
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
