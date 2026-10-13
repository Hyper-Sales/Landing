import { setRequestLocale } from "next-intl/server";

import { toLocale } from "@/i18n/routing";
import { clientEnv } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";

import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: `Learn about ${clientEnv.NEXT_PUBLIC_PROJECT_NAME} privacy policy. Understand how we collect, use, and protect your data. Secure AI voice platform for businesses.`,
  path: "/privacy-policy",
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
