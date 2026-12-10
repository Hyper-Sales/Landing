import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { toLocale } from "@/i18n/routing";

import { Playground } from "./Playground";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quill playground",
  robots: { index: false, follow: false },
};

/**
 * Try the Master agent's feather pen: the drawing at every size, and the
 * cursor at work. Development only: it does not exist on the live site.
 */
export default async function QuillPlaygroundPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale(toLocale((await params).locale));
  if (process.env.NODE_ENV === "production") notFound();
  return <Playground />;
}
