import { useTranslations } from "next-intl";

import { Download } from "lucide-react";

import { type PressAsset, fileSize } from "@/lib/press";
import { cn } from "@/lib/utils";

const SURFACE = {
  light: "bg-surface-sunken",
  dark: "bg-[#0b0b0f]",
  brand: "bg-brand-navy",
} as const;

/**
 * A downloadable brand asset: preview on the background it is designed
 * for, then one button per file. Plain <a download> rather than a Link,
 * since these are files, not routes.
 *
 * The button row must stay on one line wherever there is room for it.
 * Four buttons need about 390px, so file sizes live in the tooltip rather
 * than the label, and on phones the buttons form a 2 × 2 grid instead of
 * wrapping raggedly.
 */
export function AssetCard({
  asset,
  wide = false,
}: {
  asset: PressAsset;
  wide?: boolean;
}) {
  const t = useTranslations("Press");
  const single = asset.files.length === 1;
  const title = t(`assets.${asset.id}.title`);
  const details = asset.files.map((file) => {
    const size = fileSize(file.href);
    const label = t(`files.${file.label}`);
    return {
      file,
      label,
      detail: size ? t("fileDetail", { label, size }) : label,
      size,
    };
  });

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-border bg-white">
      <div
        className={cn(
          "flex items-center justify-center",
          SURFACE[asset.surface],
          wide ? "px-6 py-8" : "h-56 p-10 xl:aspect-[16/10] xl:h-auto",
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element --
            previews must show the exact file that downloads, unoptimised */}
        <img
          src={asset.preview}
          alt={t("preview", { title })}
          className={cn(
            "object-contain",
            // The ring gives the white banner an edge against a light surface.
            wide
              ? "h-auto w-full rounded-md ring-1 ring-black/5"
              : "h-full max-h-40 w-auto",
          )}
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-sans text-[15px] font-medium tracking-tight text-foreground">
          {title}
        </h3>
        <p className="mt-1 font-sans text-[13px] text-prose-muted">
          {t(`assets.${asset.id}.usage`)}
        </p>

        <div
          className={cn(
            "mt-auto gap-2 pt-4",
            single ? "flex" : "grid grid-cols-2 sm:flex sm:flex-nowrap",
          )}
        >
          {details.map(({ file, label, detail }) => {
            return (
              <a
                key={file.href}
                href={file.href}
                download
                title={detail}
                aria-label={t("downloadLabel", { title, detail })}
                className="relative inline-flex items-center justify-center gap-1.5 rounded-full border border-border px-3 py-1.5 font-sans text-[12.5px] font-medium tracking-tight whitespace-nowrap text-foreground no-underline transition-colors after:absolute after:inset-x-0 after:-inset-y-1 after:content-[''] hover:border-brand-blue hover:text-brand-blue"
              >
                <Download className="size-3.5 shrink-0" aria-hidden="true" />
                {label}
              </a>
            );
          })}
        </div>
        {/* Touch screens never show the tooltip, so phones list the sizes. */}
        {details.some((d) => d.size) ? (
          <p className="mt-2 font-sans text-[12px] text-prose-muted sm:hidden">
            {details.map((d) => d.detail).join(" · ")}
          </p>
        ) : null}
      </div>
    </div>
  );
}
