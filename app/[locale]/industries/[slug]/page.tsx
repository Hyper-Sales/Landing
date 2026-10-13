import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { SolutionPage } from "@/components/solutions/SolutionPage";
import { type Locale, toLocale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { solutionContent } from "@/lib/solution-content";
import {
  INDUSTRY_PAGE_SLUGS,
  solutionCatalog,
  solutionHref,
} from "@/lib/solutions";

import type { Metadata } from "next";

type Params = { params: Promise<{ locale: string; slug: string }> };

/** The page's entry and content in its language, if the slug is one. */
async function find(locale: Locale, slug: string) {
  const messages = await getMessages({ locale });
  const entry = solutionCatalog(messages.Solutions).INDUSTRIES.find(
    (item) => item.slug === slug,
  );
  const content =
    entry && solutionContent(messages.SolutionContent)[entry.slug];
  return entry && content ? { entry, content } : undefined;
}

export function generateStaticParams() {
  return INDUSTRY_PAGE_SLUGS.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const page = await find(toLocale(locale), slug);
  if (!page) return {};
  return pageMetadata({
    title: page.content.seo.title,
    description: page.content.seo.description,
    path: solutionHref(page.entry),
    locale: toLocale(locale),
  });
}

export default async function IndustryPage({ params }: Params) {
  const { locale, slug } = await params;
  setRequestLocale(toLocale(locale));
  const page = await find(toLocale(locale), slug);
  if (!page) notFound();
  return <SolutionPage entry={page.entry} content={page.content} />;
}
