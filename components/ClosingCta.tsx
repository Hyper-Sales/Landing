import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { buildAgentHref } from "@/lib/solutions";

/** Dark closing block for the Solutions and Customers pages. */
export function ClosingCta({
  title,
  body,
  prompt,
}: {
  title?: string;
  body?: string;
  /** Prefills sign-up, like the homepage hero's Build button. */
  prompt?: string;
}) {
  const t = useTranslations("ClosingCta");
  return (
    <section className="page-width pb-24 md:pb-32">
      <div className="relative overflow-hidden rounded-[28px] bg-[#0b1033] px-8 py-14 text-white md:px-14 md:py-20">
        <div
          aria-hidden
          className="absolute -end-24 -top-24 size-96 rounded-full bg-[#2563eb]/40 blur-3xl"
        />
        <div className="relative max-w-2xl">
          <h2 className="text-3xl leading-tight font-medium tracking-tight md:text-5xl">
            {title ?? t("title")}
          </h2>
          <p className="mt-4 text-lg text-white/70">{body ?? t("body")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={buildAgentHref(prompt ?? "")}
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-black no-underline transition-colors hover:bg-stone-100"
            >
              {t("build")}
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-1"
              />
            </a>
            <Link
              href="/#live-demo"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 font-semibold text-white no-underline transition-colors hover:border-white/50"
            >
              {t("demo")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
