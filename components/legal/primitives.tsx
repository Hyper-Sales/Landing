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
  return <ul className="mb-4 list-disc pl-6">{children}</ul>;
}

export function LI({ children }: { children: ReactNode }) {
  return <li className="mb-1 leading-relaxed">{children}</li>;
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
