import type { ReactNode } from "react";

interface LegalSectionProps {
  heading?: string;
  children: ReactNode;
}

export function LegalSection({ heading, children }: LegalSectionProps) {
  return (
    <section>
      {heading && (
        <h2 className="mb-4 text-2xl leading-snug font-semibold">{heading}</h2>
      )}
      {children}
    </section>
  );
}
