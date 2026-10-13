import { CheckCircle2 } from "lucide-react";

export function FormSuccess({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div
      role="status"
      className="flex flex-col items-center rounded-2xl border border-border bg-surface px-6 py-14 text-center"
    >
      <CheckCircle2 className="size-10 text-brand-blue" aria-hidden="true" />
      <h3 className="mt-4 font-sans text-xl font-medium tracking-tight text-foreground">
        {title}
      </h3>
      <p className="mt-2 max-w-md font-sans text-[15px] leading-relaxed text-prose-muted">
        {children}
      </p>
    </div>
  );
}
