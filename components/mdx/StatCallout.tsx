import { cn } from "@/lib/utils";

type Stat = {
  value: string;
  label: string;
  sublabel?: string;
};

/**
 * Big-number callout on a concentric radial glow — the reference deck's
 * stat treatment, rebuilt in CSS.
 */
export function StatCallout({
  stats,
  className,
}: {
  stats: Stat[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "not-prose relative my-10 overflow-hidden rounded-2xl border border-border bg-surface px-6 py-12",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[140%] -translate-x-1/2 -translate-y-1/2"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--brand-blue) 14%, transparent) 0%, transparent 62%)",
        }}
      />

      <dl
        className={cn(
          "relative grid gap-8",
          stats.length === 1 && "grid-cols-1",
          stats.length === 2 && "grid-cols-1 sm:grid-cols-2",
          stats.length >= 3 && "grid-cols-1 sm:grid-cols-3",
        )}
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center text-center"
          >
            <dd className="font-sans text-5xl leading-none font-medium tracking-tighter text-brand-deep md:text-6xl">
              {stat.value}
            </dd>
            {/* text-balance keeps two-line labels from breaking after a
                single word and leaving a ragged column. */}
            <dt className="mt-3 max-w-[16rem] font-sans text-[15px] font-medium tracking-tight text-balance text-foreground">
              {stat.label}
            </dt>
            {stat.sublabel ? (
              <p className="mt-1 max-w-[16rem] font-sans text-[13px] text-balance text-prose-muted">
                {stat.sublabel}
              </p>
            ) : null}
          </div>
        ))}
      </dl>
    </div>
  );
}
