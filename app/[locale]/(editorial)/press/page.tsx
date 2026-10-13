import { Download } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";

import type { Metadata } from "next";

import { AssetCard } from "@/components/press/AssetCard";
import { jsxText } from "@/i18n/jsx-text";
import { toLocale } from "@/i18n/routing";
import { SITE } from "@/lib/constants";
import {
  BACKERS,
  BANNERS,
  LOGOS,
  MEDIA,
  PRESS_EMAIL,
  fileSize,
} from "@/lib/press";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "Press.seo" });
  return pageMetadata({
    title: t("title"),
    description: t("description", { name: SITE.name }),
    path: "/press",
    locale,
  });
}

function SectionHeading({
  children,
  description,
}: {
  children: React.ReactNode;
  description?: string;
}) {
  return (
    <div className="mb-6">
      <h2 className="font-sans text-2xl font-medium tracking-tight text-foreground">
        {children}
      </h2>
      {description ? (
        <p className="mt-1.5 font-sans text-[14.5px] text-prose-muted">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export default async function PressPage({ params }: Props) {
  setRequestLocale(toLocale((await params).locale));
  const t = await getTranslations("Press");
  const enquiry = `mailto:${PRESS_EMAIL}?subject=${encodeURIComponent(t("enquirySubject"))}`;
  return (
    <div className="page-width max-w-5xl pb-28">
      <header className="pt-4 pb-14">
        <h1 className="font-sans text-4xl leading-none font-medium tracking-tighter text-foreground md:text-5xl">
          {t("title")}
        </h1>
        <p className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-prose-muted md:text-lg">
          {jsxText((v) => t.rich("intro", v), {
            // In English the space before the first name was a text node
            // of its own; the Hebrew message has no {space}.
            space: " ",
            name: SITE.name,
            email: PRESS_EMAIL,
            link: (chunks) => (
              <a href={enquiry} className="text-brand-blue">
                {chunks}
              </a>
            ),
          })}
        </p>
      </header>

      {/* Only rendered once real, approved logos exist in lib/press.ts. */}
      {BACKERS.length > 0 && (
        <section className="mb-20">
          <p className="mb-8 text-center font-sans text-[12px] font-medium tracking-[0.08em] text-prose-muted uppercase">
            {t("backers")}
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
            {BACKERS.map((b) => (
              <li key={b.name}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={b.src}
                  alt={b.name}
                  className="h-8 w-auto opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0"
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mb-20">
        <SectionHeading description={t("logos.description")}>
          {t("logos.title")}
        </SectionHeading>
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          {LOGOS.map((asset) => (
            <AssetCard key={asset.id} asset={asset} />
          ))}
        </div>
      </section>

      <section className="mb-20">
        <SectionHeading description={t("banners.description")}>
          {t("banners.title")}
        </SectionHeading>
        <div className="grid grid-cols-1 gap-5">
          {BANNERS.map((asset) => (
            <AssetCard key={asset.id} asset={asset} wide />
          ))}
        </div>
      </section>

      {MEDIA.length > 0 && (
        <section className="mb-20">
          <SectionHeading description={t("founders.description")}>
            {t("founders.title")}
          </SectionHeading>
          <div
            className={cn(
              "grid grid-cols-1 gap-5",
              MEDIA.length > 1 && "sm:grid-cols-2",
            )}
          >
            {MEDIA.map((item) => (
              <figure
                key={item.src}
                className="overflow-hidden rounded-2xl border border-border"
              >
                <Image
                  src={item.src}
                  alt={t(`media.${item.id}.alt`)}
                  width={item.width}
                  height={item.height}
                  sizes="(min-width: 1024px) 1024px, 100vw"
                  className="h-auto w-full"
                />
                <figcaption className="flex flex-wrap items-center justify-between gap-3 p-4 font-sans">
                  <span>
                    <span className="block text-[15px] font-medium tracking-tight text-foreground">
                      {t(`media.${item.id}.title`)}
                    </span>
                    <span className="block text-[13px] text-prose-muted">
                      {`${t("jpg")}, `}
                      {item.width} × {item.height}
                      {fileSize(item.src) ? `, ${fileSize(item.src)}` : ""}
                    </span>
                  </span>
                  <a
                    href={item.src}
                    download
                    aria-label={t("downloadLabel", {
                      title: t(`media.${item.id}.title`),
                      detail: t("jpg"),
                    })}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-border px-4 py-2.5 text-[13px] font-medium tracking-tight whitespace-nowrap text-foreground no-underline transition-colors hover:border-brand-blue hover:text-brand-blue"
                  >
                    <Download className="size-3.5 shrink-0" aria-hidden />
                    {t("download")}
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <div className="rounded-2xl border border-border bg-surface p-8 text-center">
        <h2 className="font-sans text-xl font-medium tracking-tight text-foreground">
          {t("needElse.title")}
        </h2>
        <p className="mx-auto mt-2 max-w-md font-sans text-[14.5px] leading-relaxed text-prose-muted">
          {t("needElse.body")}
        </p>
        <a
          href={enquiry}
          className="mt-5 inline-flex rounded-full border border-brand-blue px-6 py-2.5 font-sans text-[14px] font-medium tracking-tight text-brand-blue no-underline transition-colors hover:bg-brand-blue hover:text-white"
        >
          {PRESS_EMAIL}
        </a>
      </div>
    </div>
  );
}
