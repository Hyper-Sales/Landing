import Link from "next/link";

import type { ReactNode } from "react";

interface LegalPageProps {
  title: string;
  date: string;
  children: ReactNode;
}

export function LegalPage({ title, date, children }: LegalPageProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <div className="mb-8">
          <Link
            href="/"
            className="mb-4 inline-flex items-center text-sm text-primary transition-colors hover:text-primary/80"
          >
            ← Back to Home
          </Link>
          <h1 className="text-4xl leading-tight font-bold tracking-tight">
            {title}
          </h1>
          <p className="mt-2 text-muted-foreground">Last updated: {date}</p>
        </div>

        <div className="max-w-none leading-relaxed text-foreground">
          <div className="flex flex-col gap-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
