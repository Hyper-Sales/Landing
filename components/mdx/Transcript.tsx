import { useLocale, useTranslations } from "next-intl";

import { cn } from "@/lib/utils";

export type Turn = {
  speaker: "caller" | "agent" | "system";
  text: string;
  /** Elapsed call time, e.g. "0:14". */
  t?: string;
  /** Margin annotation — what went right or wrong on this turn. */
  note?: string;
  /** Flags the turn as the failure point under discussion. */
  flag?: boolean;
};

// Each speaker's label is in messages/<locale>/Mdx.json (`speakers`).
const SPEAKER = {
  caller: { dot: "bg-prose-muted" },
  agent: { dot: "bg-brand-blue" },
  system: { dot: "bg-amber-500" },
} as const;

/**
 * A call transcript. The house visual for this blog — most posts argue
 * about what an agent said, and a screenshot of a call log cannot be
 * searched, translated or read aloud.
 */
export function Transcript({
  turns,
  className,
}: {
  turns: Turn[];
  className?: string;
}) {
  const t = useTranslations("Mdx.speakers");
  // Hebrew posts quote English and Spanish callers and system lines: each
  // line takes its own direction, so "How can I help?" ends with its "?".
  const hebrew = useLocale() === "he";
  return (
    <div className={cn("not-prose w-full px-5 py-5 font-sans", className)}>
      <ol className="space-y-3.5">
        {turns.map((turn, i) => {
          const meta = SPEAKER[turn.speaker];
          return (
            <li
              key={i}
              className={cn(
                "grid gap-x-3 gap-y-1",
                "grid-cols-[3rem_1fr] sm:grid-cols-[3rem_1fr_11rem]",
              )}
            >
              <div className="pt-0.5 text-end font-mono text-[11px] text-prose-muted/70 tabular-nums">
                {turn.t ?? ""}
              </div>

              <div
                className={cn(
                  "rounded-lg px-3.5 py-2.5 text-[13.5px] leading-relaxed",
                  turn.speaker === "agent"
                    ? "bg-brand-blue/[0.06] text-prose-body"
                    : turn.speaker === "system"
                      ? "bg-amber-500/[0.08] text-prose-body italic"
                      : "bg-surface-sunken text-prose-body",
                  turn.flag && "ring-1 ring-red-400/50",
                )}
              >
                <span className="mb-1 flex items-center gap-1.5 text-[11px] font-medium tracking-tight text-prose-muted">
                  <span
                    aria-hidden="true"
                    className={cn("size-1.5 rounded-full", meta.dot)}
                  />
                  {t(turn.speaker)}
                </span>
                {hebrew ? (
                  <span dir="auto" className="block">
                    {turn.text}
                  </span>
                ) : (
                  turn.text
                )}
              </div>

              {turn.note ? (
                <div className="col-start-2 text-[11.5px] leading-snug text-prose-muted sm:col-start-3 sm:pt-2">
                  {turn.note}
                </div>
              ) : (
                <div className="hidden sm:block" />
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
