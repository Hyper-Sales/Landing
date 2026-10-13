import type { ReactNode } from "react";

export function Section({
  heading,
  children,
  id,
}: {
  heading?: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="mb-12 scroll-mt-24">
      {heading && (
        <h2 className="mb-4 text-2xl leading-snug font-semibold">{heading}</h2>
      )}
      {children}
    </section>
  );
}

export function H3({ children }: { children: ReactNode }) {
  return (
    <h3 className="mb-3 text-lg leading-normal font-medium">{children}</h3>
  );
}

export function P({ children }: { children: ReactNode }) {
  return <p className="mb-4 leading-relaxed">{children}</p>;
}

export function UL({ children }: { children: ReactNode }) {
  return <ul className="mb-4 list-disc ps-6">{children}</ul>;
}

export function LI({ children }: { children: ReactNode }) {
  return <li className="mb-1 leading-relaxed">{children}</li>;
}

/** A numbered sub-clause, e.g. "2.1", with an optional bold lead-in. */
export function Clause({
  n,
  title,
  children,
}: {
  n: string;
  title?: string;
  children: ReactNode;
}) {
  return (
    <div className="mb-4 flex gap-3 leading-relaxed sm:gap-4">
      <span className="w-8 shrink-0 font-medium text-stone-500 tabular-nums">
        {n}
      </span>
      <div className="min-w-0 flex-1 [&>ul]:mt-2 [&>ul]:mb-0">
        {title && <span className="font-semibold">{title}. </span>}
        {children}
      </div>
    </div>
  );
}

export function ContactCard({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 rounded-lg bg-muted p-6">
      {children}
    </div>
  );
}

export function ContactLine({ children }: { children: ReactNode }) {
  return <p className="text-muted-foreground">{children}</p>;
}
