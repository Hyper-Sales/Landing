import { ArrowUpRight, Briefcase, MapPin } from "lucide-react";

import { Link } from "@/i18n/navigation";

import type { RoleMeta } from "@/lib/roles";

export function RoleCard({ role }: { role: RoleMeta }) {
  return (
    <Link
      href={`/careers/${role.slug}`}
      className="group flex items-start justify-between gap-4 rounded-2xl border border-border p-5 no-underline transition-colors hover:border-brand-blue/40 hover:bg-surface/60"
    >
      <div className="min-w-0">
        <h3 className="font-sans text-[15px] font-medium tracking-tight text-foreground transition-colors group-hover:text-brand-blue">
          {role.title}
        </h3>

        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-sans text-[12.5px] text-prose-muted">
          <span className="flex items-center gap-1.5">
            <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
            {role.location}
          </span>
          <span className="flex items-center gap-1.5">
            <Briefcase className="size-3.5 shrink-0" aria-hidden="true" />
            {role.type}
          </span>
        </div>

        {role.summary ? (
          <p className="mt-2.5 max-w-xl font-sans text-[13.5px] leading-relaxed text-prose-muted">
            {role.summary}
          </p>
        ) : null}
      </div>

      <ArrowUpRight
        className="mt-0.5 size-4 shrink-0 text-prose-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-blue"
        aria-hidden="true"
      />
    </Link>
  );
}
