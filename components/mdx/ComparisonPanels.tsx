import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils";

type Panel = {
  label: string;
  body: React.ReactNode;
  /** Colours the label rail. Neutral by default. */
  tone?: "good" | "bad" | "neutral";
  /** Small caption under the panel body. */
  footnote?: string;
};

const TONE = {
  good: "border-emerald-600/30 text-emerald-700",
  bad: "border-red-500/30 text-red-700",
  neutral: "border-border text-prose-muted",
} as const;

/**
 * Two (or three) labelled panels side by side, with an optional shared
 * prompt above and a takeaway below. For before/after rewrites and
 * failure-mode walkthroughs.
 */
export function ComparisonPanels({
  prompt,
  panels,
  note,
  mono,
  className,
}: {
  prompt?: string;
  panels: Panel[];
  note?: React.ReactNode;
  /** Render the panel bodies as code. */
  mono?: boolean;
  className?: string;
}) {
  const t = useTranslations("Mdx.speakers");
  return (
    <div className={cn("not-prose w-full px-5 py-5 font-sans", className)}>
      {prompt ? (
        <p className="mb-4 rounded-lg bg-surface-sunken px-3.5 py-2.5 text-[13px] leading-relaxed text-prose-body">
          <span className="me-2 font-medium tracking-tight text-prose-muted">
            {t("caller")}
          </span>
          {prompt}
        </p>
      ) : null}

      <div
        className={cn(
          "grid items-stretch gap-4",
          panels.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2",
        )}
      >
        {panels.map((panel) => (
          <div
            key={panel.label}
            className={cn(
              // flex column + mt-auto on the footnote keeps footnotes on a
              // shared baseline when the panel bodies differ in length.
              "flex h-full flex-col rounded-lg border-t-2 bg-white",
              TONE[panel.tone ?? "neutral"],
            )}
          >
            <div className="px-3.5 pt-2.5 text-[11px] font-medium tracking-tight uppercase">
              {panel.label}
            </div>
            <div
              className={cn(
                "px-3.5 pt-1.5 pb-3 text-[13px] leading-relaxed text-prose-body",
                mono && "font-mono text-[12px] whitespace-pre-wrap",
              )}
            >
              {panel.body}
            </div>
            {panel.footnote ? (
              <div className="mt-auto border-t border-border px-3.5 py-2 text-[11.5px] text-prose-muted">
                {panel.footnote}
              </div>
            ) : null}
          </div>
        ))}
      </div>

      {note ? (
        <p className="mt-4 border-s-2 border-brand-blue ps-3 text-[13px] leading-relaxed text-prose-muted">
          {note}
        </p>
      ) : null}
    </div>
  );
}
