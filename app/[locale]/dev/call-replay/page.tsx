import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { CallReplayCard } from "@/components/solutions/CallReplayCard";
import { toLocale } from "@/i18n/routing";
import { CALL_PAGES, callReplay } from "@/lib/call-replays";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Call replay preview",
  robots: { index: false, follow: false },
};

/**
 * Every solution page's example call in the app's call window, one under
 * the other. Development only: it does not exist on the live site.
 */
export default async function CallReplayPreviewPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = toLocale((await params).locale);
  setRequestLocale(locale);
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <main className="mx-auto max-w-[900px] space-y-16 px-4 pt-28 pb-16">
      {CALL_PAGES.map((slug) => (
        <section key={slug} id={slug}>
          <h2 className="mb-4 font-mono text-sm text-stone-500">{slug}</h2>
          <CallReplayCard data={callReplay(slug, locale)!} />
        </section>
      ))}
    </main>
  );
}
