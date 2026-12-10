import { useTranslations } from "next-intl";

import { ArrowLeft, ArrowRight, Check, ChevronDown } from "lucide-react";

import { jsxText } from "@/i18n/jsx-text";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function ProgramHero({
  eyebrow,
  title,
  description,
  cta,
  secondary,
}: {
  eyebrow: string;
  title: string;
  description: string;
  cta: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <header className="pt-4 pb-16">
      <p className="font-sans text-[12px] font-medium tracking-[0.08em] text-brand-blue uppercase">
        {eyebrow}
      </p>
      <h1 className="mt-4 max-w-3xl font-sans text-4xl leading-[1.05] font-medium tracking-tighter text-balance text-foreground md:text-6xl">
        {title}
      </h1>
      <p className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-prose-muted md:text-lg">
        {description}
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Link
          href={cta.href}
          className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-7 py-3.5 font-sans text-[15px] font-medium tracking-tight text-white no-underline shadow-[0_2px_4px_rgba(0,102,255,0.1),0_8px_16px_rgba(0,102,255,0.15)] transition-colors hover:bg-[var(--brand-blue-hover)]"
        >
          {cta.label}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        {secondary ? (
          <Link
            href={secondary.href}
            className="-my-2 py-2 font-sans text-[14.5px] text-prose-muted no-underline transition-colors hover:text-brand-blue"
          >
            {secondary.label}
          </Link>
        ) : null}
      </div>
    </header>
  );
}

export function SectionTitle({
  children,
  description,
}: {
  children: React.ReactNode;
  description?: string;
}) {
  return (
    <div className="mb-8">
      <h2 className="font-sans text-2xl font-medium tracking-tight text-foreground md:text-3xl">
        {children}
      </h2>
      {description ? (
        <p className="mt-2 max-w-2xl font-sans text-[15px] text-prose-muted">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function Steps({ steps }: { steps: { title: string; body: string }[] }) {
  return (
    <ol
      className={cn(
        "grid gap-4 sm:grid-cols-2",
        steps.length >= 5 ? "lg:grid-cols-5" : "lg:grid-cols-4",
      )}
    >
      {steps.map((step, i) => (
        <li key={step.title} className="rounded-2xl border border-border p-5">
          <span className="flex size-7 items-center justify-center rounded-full bg-brand-blue/[0.08] font-sans text-[13px] font-medium text-brand-blue">
            {i + 1}
          </span>
          <h3 className="mt-4 font-sans text-[15px] font-medium tracking-tight text-foreground">
            {step.title}
          </h3>
          <p className="mt-1.5 font-sans text-[13.5px] leading-relaxed text-prose-muted">
            {step.body}
          </p>
        </li>
      ))}
    </ol>
  );
}

export type Benefit = {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: React.ReactNode;
};

export function BenefitGrid({
  items,
  columns = 3,
}: {
  items: Benefit[];
  columns?: 2 | 3 | 4;
}) {
  return (
    <div
      className={cn(
        "grid gap-4 sm:grid-cols-2",
        columns === 3 && "lg:grid-cols-3",
        columns === 4 && "lg:grid-cols-4",
      )}
    >
      {items.map(({ icon: Icon, title, body }) => (
        <div
          key={title}
          className="rounded-2xl border border-border bg-gradient-to-b from-[#f5f5f5] to-[#fafafa] p-6"
        >
          <Icon className="size-5 text-brand-blue" aria-hidden="true" />
          <h3 className="mt-4 font-sans text-[15px] font-medium tracking-tight text-foreground">
            {title}
          </h3>
          <p className="mt-1.5 font-sans text-[13.5px] leading-relaxed text-prose-muted">
            {body}
          </p>
        </div>
      ))}
    </div>
  );
}

/** Words in messages/<locale>/Programs.json (`compare`). */
const PROGRAMS = {
  affiliates: { href: "/affiliates" },
  partners: { href: "/partners" },
} as const;

/** Sends people who landed on the wrong program to the right one. */
export function ProgramCompare({
  current,
}: {
  current: keyof typeof PROGRAMS;
}) {
  const t = useTranslations("Programs.compare");
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {(Object.keys(PROGRAMS) as (keyof typeof PROGRAMS)[]).map((key) => {
        const p = PROGRAMS[key];
        const here = key === current;
        return (
          <div
            key={key}
            className={cn(
              "flex flex-col rounded-2xl border p-6",
              here
                ? "border-brand-blue/40 bg-brand-blue/[0.03]"
                : "border-border",
            )}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-sans text-[15px] font-medium tracking-tight text-foreground">
                {t(`${key}.name`)}
              </h3>
              {here ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-blue/10 px-2.5 py-1 font-sans text-[11.5px] font-medium text-brand-blue">
                  <Check className="size-3" aria-hidden="true" />
                  {t("youAreHere")}
                </span>
              ) : null}
            </div>
            <p className="mt-2 font-sans text-[14px] leading-relaxed text-prose-body">
              {t(`${key}.summary`)}
            </p>
            <p className="mt-3 font-sans text-[13px] text-prose-muted">
              {jsxText((v) => t.rich("bestForLabel", v), {
                who: t(`${key}.bestFor`),
              })}
            </p>
            {!here ? (
              <Link
                href={p.href}
                className="mt-2 -mb-2 inline-flex items-center gap-1.5 py-2 font-sans text-[14px] font-medium text-brand-blue no-underline"
              >
                {jsxText((v) => t.rich("see", v), {
                  program: t(`${key}.name`).toLowerCase(),
                })}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

/** Native <details>, so the FAQ opens and closes without JavaScript. */
export function Faq({ items }: { items: { q: string; a: React.ReactNode }[] }) {
  return (
    <div className="divide-y divide-border rounded-2xl border border-border">
      {items.map((item) => (
        <details
          key={item.q}
          className="group px-5 py-4 [&_summary::-webkit-details-marker]:hidden"
        >
          <summary className="-my-4 flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-sans text-[15px] font-medium tracking-tight text-foreground">
            {item.q}
            <ChevronDown
              className="size-4 shrink-0 text-prose-muted transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="mt-3 font-sans text-[14px] leading-relaxed text-prose-muted">
            {item.a}
          </div>
        </details>
      ))}
    </div>
  );
}

/** Closing call to action on an info page, sending people to apply. */
export function ProgramCta({
  title,
  body,
  cta,
}: {
  title: string;
  body: string;
  cta: { label: string; href: string };
}) {
  return (
    <section className="rounded-3xl border border-border bg-surface px-6 py-14 text-center">
      <h2 className="mx-auto max-w-xl font-sans text-2xl font-medium tracking-tight text-balance text-foreground md:text-3xl">
        {title}
      </h2>
      <p className="mx-auto mt-3 max-w-md font-sans text-[15px] leading-relaxed text-prose-muted">
        {body}
      </p>
      <Link
        href={cta.href}
        className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-blue px-7 py-3.5 font-sans text-[15px] font-medium tracking-tight text-white no-underline transition-colors hover:bg-[var(--brand-blue-hover)]"
      >
        {cta.label}
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </section>
  );
}

/**
 * The apply page: a short pitch with bullets beside the form, the way
 * Synthflow and Observe.AI lay theirs out. The long explanation stays on
 * the program page.
 */
export function ApplyLayout({
  eyebrow,
  title,
  lead,
  bullets,
  next,
  back,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  bullets: string[];
  next: string;
  back: { label: string; href: string };
  children: React.ReactNode;
}) {
  return (
    <div className="page-width max-w-6xl pt-2 pb-28">
      <Link
        href={back.href}
        className="-my-2 inline-flex items-center gap-1.5 py-2 font-sans text-[13px] text-prose-muted no-underline transition-colors hover:text-brand-blue"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        {back.label}
      </Link>

      <div className="mt-8 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:gap-16">
        <div className="lg:sticky lg:top-32">
          <p className="font-sans text-[12px] font-medium tracking-[0.08em] text-brand-blue uppercase">
            {eyebrow}
          </p>
          <h1 className="mt-4 font-sans text-4xl leading-[1.05] font-medium tracking-tighter text-balance text-foreground md:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-lg font-sans text-base leading-relaxed text-prose-muted md:text-lg">
            {lead}
          </p>
          <ul className="mt-8 space-y-3.5">
            {bullets.map((b) => (
              <li
                key={b}
                className="flex items-start gap-3 font-sans text-[15px] leading-snug text-foreground"
              >
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-blue/10">
                  <Check
                    className="size-3 text-brand-blue"
                    aria-hidden="true"
                  />
                </span>
                {b}
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-lg border-s-2 border-brand-blue ps-4 font-sans text-[14px] leading-relaxed text-prose-muted">
            {next}
          </p>
        </div>

        <div className="rounded-3xl border border-border bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_rgba(16,16,20,0.06)] md:p-8">
          {children}
        </div>
      </div>
    </div>
  );
}
