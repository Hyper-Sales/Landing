import { useTranslations } from "next-intl";

import { Mail } from "lucide-react";

import { jsxText } from "@/i18n/jsx-text";
import { CAREERS_EMAIL } from "@/lib/constants";
import { applyMailto } from "@/lib/roles";
import { cn } from "@/lib/utils";

/**
 * Applications are a plain mailto — no form, no ATS. The address is
 * also shown as text so it is copyable when a mail client is not
 * configured, which is common on shared and work machines.
 */
export function ApplyButton({
  title,
  className,
}: {
  title: string;
  className?: string;
}) {
  const t = useTranslations("Careers.apply");
  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      <a
        href={applyMailto(
          CAREERS_EMAIL,
          t("subject", { title }),
          t("body", { title }),
        )}
        className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-7 py-3.5 font-sans text-[15px] font-medium tracking-tight text-white no-underline shadow-[0_2px_4px_rgba(0,102,255,0.1),0_8px_16px_rgba(0,102,255,0.15)] transition-colors hover:bg-[var(--brand-blue-hover)]"
      >
        <Mail className="size-4" aria-hidden="true" />
        {t("button")}
      </a>

      <p className="font-sans text-[13px] text-prose-muted">
        {jsxText((v) => t.rich("orEmail", v), {
          email: CAREERS_EMAIL,
          link: (chunks) => (
            <a href={`mailto:${CAREERS_EMAIL}`} className="text-brand-blue">
              {chunks}
            </a>
          ),
        })}
      </p>
    </div>
  );
}
