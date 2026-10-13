import { useTranslations } from "next-intl";

import { AlertTriangle, Info, Lightbulb, TriangleAlert } from "lucide-react";

import { cn } from "@/lib/utils";

// Each label is in messages/<locale>/Mdx.json (`callout`).
const VARIANTS = {
  note: {
    Icon: Info,
    ring: "border-brand-blue/25 bg-brand-blue/[0.04]",
    accent: "text-brand-blue",
  },
  tip: {
    Icon: Lightbulb,
    ring: "border-emerald-600/25 bg-emerald-600/[0.04]",
    accent: "text-emerald-700",
  },
  warning: {
    Icon: TriangleAlert,
    ring: "border-amber-500/30 bg-amber-500/[0.06]",
    accent: "text-amber-700",
  },
  caution: {
    Icon: AlertTriangle,
    ring: "border-red-500/25 bg-red-500/[0.04]",
    accent: "text-red-700",
  },
} as const;

export function Callout({
  type = "note",
  title,
  children,
}: {
  type?: keyof typeof VARIANTS;
  title?: string;
  children: React.ReactNode;
}) {
  const t = useTranslations("Mdx.callout");
  const { Icon, ring, accent } = VARIANTS[type];

  return (
    <aside className={cn("my-8 rounded-xl border px-5 py-4", ring)}>
      <div
        className={cn(
          "flex items-center gap-2 font-sans text-[13px] font-medium tracking-tight",
          accent,
        )}
      >
        <Icon className="size-4 shrink-0" aria-hidden="true" />
        {title ?? t(type)}
      </div>
      <div className="callout-body mt-2 text-[0.9375rem] leading-relaxed [&>*+*]:mt-3">
        {children}
      </div>
    </aside>
  );
}
