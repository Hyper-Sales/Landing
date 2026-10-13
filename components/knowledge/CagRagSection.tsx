import { Check, FileText, Search, Zap } from "lucide-react";
import { useTranslations } from "next-intl";

import { EYEBROW, H2 } from "@/components/section-styles";
import { clientEnv } from "@/lib/env";
import { cn } from "@/lib/utils";

import { jsxText } from "@/i18n/jsx-text";

import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

/**
 * How the knowledge base finds answers: CAG for instant answers, RAG for
 * specific details, in the owner's words. The drawings reuse the hotel
 * from the knowledge base at the top of the page.
 */

function MethodCard({
  icon: Icon,
  iconStyle,
  name,
  fullName,
  tag,
  tagStyle,
  body,
  children,
}: {
  icon: LucideIcon;
  iconStyle: string;
  name: string;
  fullName: string;
  tag: string;
  tagStyle: string;
  body: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6 rounded-2xl border border-stone-200 bg-white p-6 md:p-8">
      <div>
        <span
          className={cn(
            "flex size-10 items-center justify-center rounded-xl",
            iconStyle,
          )}
        >
          <Icon aria-hidden className="size-5" />
        </span>
        <h3 className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-2xl font-medium tracking-tight text-black">
          {name}
          <span
            className={cn(
              "rounded-full px-2.5 py-0.5 text-xs font-medium tracking-normal",
              tagStyle,
            )}
          >
            {tag}
          </span>
        </h3>
        <p className="mt-1 text-sm text-stone-500">{fullName}</p>
        <p className="mt-3 text-[15px] text-stone-600">{body}</p>
      </div>
      <div
        aria-hidden
        className="mt-auto rounded-xl border border-stone-200 bg-stone-50 p-4"
      >
        {children}
      </div>
    </div>
  );
}

/** CAG: what the agent already holds when the call starts. */
function PreloadedMemory() {
  const t = useTranslations("KnowledgePage.howItAnswers.cag");
  const items: string[] = t.raw("items");
  return (
    <>
      <p className="flex items-center gap-1.5 text-xs font-medium text-stone-500">
        <Zap className="size-3.5 text-amber-500" />
        {t("ready")}
      </p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-center gap-2 rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-800"
          >
            <Check className="size-4 shrink-0 text-green-600" />
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

/** RAG: a search through the files that finds the exact line. */
function RetrievedPassage() {
  const t = useTranslations("KnowledgePage.howItAnswers.rag");
  return (
    <>
      <p className="flex items-center gap-2 rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-500">
        <Search className="size-4 shrink-0 text-blue-600" />
        {t("search")}
      </p>
      <div className="mt-3 rounded-lg border border-blue-200 bg-white p-3">
        <p className="flex items-center gap-1.5 text-xs font-medium text-stone-500">
          <FileText className="size-3.5 text-red-500" />
          {t("file")}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-stone-600">
          {jsxText((v) => t.rich("passage", v), {
            mark: (chunks) => (
              <mark className="rounded bg-blue-100 px-0.5 text-blue-900">
                {chunks}
              </mark>
            ),
          })}
        </p>
      </div>
    </>
  );
}

export function CagRagSection() {
  const t = useTranslations("KnowledgePage.howItAnswers");
  return (
    <section className="border-b border-stone-200">
      <div className="page-width py-20 md:py-28">
        <p className={EYEBROW}>{t("eyebrow")}</p>
        <h2 className={cn(H2, "mt-3")}>{t("title")}</h2>
        <p className="mt-4 max-w-2xl text-lg text-stone-600">
          {jsxText((v) => t.rich("body", v), {
            name: clientEnv.NEXT_PUBLIC_PROJECT_NAME,
          })}
        </p>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <MethodCard
            icon={Zap}
            iconStyle="bg-amber-50 text-amber-600"
            name={t("cag.name")}
            fullName={t("cag.fullName")}
            tag={t("cag.tag")}
            tagStyle="bg-amber-50 text-amber-800"
            body={t("cag.body")}
          >
            <PreloadedMemory />
          </MethodCard>
          <MethodCard
            icon={Search}
            iconStyle="bg-blue-50 text-blue-600"
            name={t("rag.name")}
            fullName={t("rag.fullName")}
            tag={t("rag.tag")}
            tagStyle="bg-blue-50 text-blue-800"
            body={t("rag.body")}
          >
            <RetrievedPassage />
          </MethodCard>
        </div>
      </div>
    </section>
  );
}
