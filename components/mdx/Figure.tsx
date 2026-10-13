import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils";

type FigureProps = {
  children: React.ReactNode;
  caption?: React.ReactNode;
  /** Anchor target, e.g. id="fig:pipeline" — referenced with <FigRef>. */
  id?: string;
  /** Let the figure breathe past the text measure. */
  wide?: boolean;
  className?: string;
};

/**
 * Every visual in a post goes through here, so numbering, captions and
 * spacing stay consistent. Numbering is a CSS counter on .prose, which
 * means figures renumber automatically when one is inserted.
 */
export function Figure({
  children,
  caption,
  id,
  wide,
  className,
}: FigureProps) {
  return (
    <figure
      id={id}
      className={cn("not-prose my-10", wide && "figure-wide", className)}
    >
      <div className="overflow-hidden rounded-xl border border-border bg-white">
        {children}
      </div>
      {caption ? (
        <figcaption className="figure-caption mt-3 px-1 font-sans text-[13px] leading-relaxed text-prose-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

/** Inline cross-reference: <FigRef id="fig:pipeline" /> → "Figure 2". */
export function FigRef({ id, label }: { id: string; label?: string }) {
  const t = useTranslations("Mdx");
  return (
    <a href={`#${id}`} className="whitespace-nowrap">
      {label ?? t("figRef")}
    </a>
  );
}
