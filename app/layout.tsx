import { routing } from "@/i18n/routing";
import { siteMetadata } from "@/lib/site-metadata";

import type { Metadata } from "next";

/**
 * Passes every page through to app/[locale]/layout.tsx, which renders
 * <html>. It exists so app/not-found.tsx can serve addresses no page
 * matches; its metadata is what that 404 page starts from.
 */
export async function generateMetadata(): Promise<Metadata> {
  const metadata = await siteMetadata(routing.defaultLocale);
  // A plain title: a template here would also wrap the [locale] layout's
  // default title ("Hyper: AI Voice Agents | Hyper").
  const title = metadata.title as { default: string };
  return { ...metadata, title: title.default };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
