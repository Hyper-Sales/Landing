import { setRequestLocale } from "next-intl/server";

import { toLocale } from "@/i18n/routing";
import { clientEnv } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";

import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service",
  description: `Read the terms of service for ${clientEnv.NEXT_PUBLIC_PROJECT_NAME}.`,
  path: "/terms-of-service",
  locale: "en",
  languages: ["en"],
});

// English only: the other languages link to this page as it is.
export default async function PricingLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale(toLocale((await params).locale));
  return children;
}
