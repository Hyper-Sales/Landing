"use client";

import { FileText, Globe, ShoppingBag } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { cn } from "@/lib/utils";

import { jsxText } from "@/i18n/jsx-text";

import type { LucideIcon } from "lucide-react";
import type { RefObject } from "react";

/**
 * The /product/knowledge-base hero: a made-up hotel's knowledge base, drawn
 * in code (folders after the owner's reference, not a copy of any app). A
 * caller asks a question, the file that holds the answer lights up, and the
 * agent answers from it; then the next caller. Only colors and text
 * change, so it runs for every visitor, and it pauses off screen.
 */

type FolderId = "services" | "documents" | "website";
type FileKind = "product" | "pdf" | "doc" | "web";

// Folder and file names, questions and answers are in
// messages/<locale>/KnowledgePage.json (`canvas`).
const FOLDERS: { id: FolderId; icon: LucideIcon }[] = [
  { id: "services", icon: ShoppingBag },
  { id: "documents", icon: FileText },
  { id: "website", icon: Globe },
];

const FILES = [
  { id: "room", folder: "services", kind: "product" },
  { id: "cancellation", folder: "documents", kind: "pdf" },
  { id: "spa", folder: "documents", kind: "doc" },
  { id: "check-in", folder: "website", kind: "web" },
] as const satisfies { id: string; folder: FolderId; kind: FileKind }[];

/** The file that answers each question, in the messages' order. */
const QUESTION_FILES = ["room", "cancellation", "spa", "check-in"];

// Each question: asked, then the file lights up, then the answer.
const PHASE_MS = [1400, 1100, 3000];

const LIT =
  "border-blue-300 bg-blue-50 shadow-[0_0_0_4px_rgba(37,99,235,0.12)]";

function Folder({
  label,
  icon: Icon,
  lit,
}: {
  label: string;
  icon: LucideIcon;
  lit: boolean;
}) {
  return (
    <div className="flex min-w-0 flex-col items-center gap-2">
      <div className="relative w-full max-w-32">
        <svg viewBox="0 0 120 90" className="w-full">
          <path
            d="M10 4h30a6 6 0 0 1 4.6 2.2L50 13h60a10 10 0 0 1 10 10v57a10 10 0 0 1-10 10H10A10 10 0 0 1 0 80V14A10 10 0 0 1 10 4Z"
            className={cn(
              "transition-colors duration-300",
              lit ? "fill-blue-400" : "fill-blue-300",
            )}
          />
          <rect
            y="22"
            width="120"
            height="68"
            rx="10"
            className={cn(
              "transition-colors duration-300",
              lit ? "fill-blue-200" : "fill-sky-100",
            )}
          />
        </svg>
        <Icon
          strokeWidth={1.75}
          className={cn(
            "absolute top-[62%] left-1/2 size-[30%] -translate-x-1/2 -translate-y-1/2 transition-colors duration-300",
            lit ? "text-blue-600" : "text-blue-400",
          )}
        />
      </div>
      <span
        className={cn(
          "max-w-full text-center text-xs leading-tight transition-colors duration-300",
          lit ? "font-medium text-blue-800" : "text-stone-700",
        )}
      >
        {label}
      </span>
    </div>
  );
}

function Lines({ count }: { count: number }) {
  return (
    <span className="flex flex-col gap-1">
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          className={cn(
            "h-1 rounded-full bg-stone-200",
            index === count - 1 ? "w-2/3" : "w-full",
          )}
        />
      ))}
    </span>
  );
}

function FileThumb({ kind }: { kind: FileKind }) {
  const t = useTranslations("KnowledgePage.canvas");
  if (kind === "product") {
    return (
      <div className="w-24 rounded-lg border border-stone-200 bg-white p-2 shadow-xs">
        <span className="flex size-7 items-center justify-center rounded-md bg-blue-50 text-blue-600">
          <ShoppingBag className="size-4" />
        </span>
        <p className="mt-2 truncate text-[10px] font-medium text-stone-900">
          {t("fileNames.room")}
        </p>
        <p className="text-[11px] font-semibold text-blue-600">$180</p>
      </div>
    );
  }
  if (kind === "web") {
    return (
      <div className="w-24 overflow-hidden rounded-lg border border-stone-200 bg-white shadow-xs">
        <div className="flex items-center gap-1 border-b border-stone-200 px-2 py-1.5">
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="size-1.5 rounded-full bg-stone-300" />
          ))}
          <Globe className="ms-auto size-3 text-green-600" />
        </div>
        <div className="p-2">
          <Lines count={3} />
        </div>
      </div>
    );
  }
  return (
    <div className="relative h-24 w-[4.5rem] rounded-md border border-stone-200 bg-white p-2 pt-4 shadow-xs">
      <Lines count={4} />
      <span
        className={cn(
          "absolute start-2 bottom-2 rounded px-1 py-0.5 text-[9px] font-bold text-white",
          kind === "pdf" ? "bg-red-500" : "bg-blue-600",
        )}
      >
        {kind === "pdf" ? "PDF" : "DOCX"}
      </span>
    </div>
  );
}

export function KnowledgeBaseCanvas() {
  const t = useTranslations("KnowledgePage.canvas");
  const questions: { question: string; answer: string }[] = t.raw("questions");
  const QUESTIONS = questions.map((q, i) => ({
    ...q,
    file: QUESTION_FILES[i],
  }));
  const [state, setState] = useState({ question: 0, phase: 0 });
  const [viewRef, inView] = useIntersectionObserver({ threshold: 0.3 });

  useEffect(() => {
    if (!inView) return;
    const timeout = setTimeout(
      () =>
        setState((current) =>
          current.phase < 2
            ? { ...current, phase: current.phase + 1 }
            : {
                question: (current.question + 1) % QUESTION_FILES.length,
                phase: 0,
              },
        ),
      PHASE_MS[state.phase],
    );
    return () => clearTimeout(timeout);
  }, [state, inView]);

  const current = QUESTIONS[state.question];
  const source = FILES.find((file) => file.id === current.file);
  const fileName = (id: (typeof FILES)[number]["id"]) => t(`fileNames.${id}`);
  const litFile = state.phase >= 1 ? current.file : null;
  const litFolder = state.phase >= 1 ? source?.folder : null;

  return (
    <div
      ref={viewRef as RefObject<HTMLDivElement>}
      role="img"
      aria-label={t("ariaLabel")}
      className="overflow-hidden rounded-3xl border border-stone-200 bg-white text-start shadow-[0_24px_48px_-24px_rgba(15,23,42,0.18)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 px-4 py-3 sm:px-5">
        <p className="text-sm text-stone-500">
          {`${t("knowledgeBase")} `}
          <span className="mx-1">/</span>
          <span className="font-medium text-stone-900">{t("hotel")}</span>
        </p>
        <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-800">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-green-500" />
          </span>
          {t("liveCall")}
        </span>
      </div>

      {/* The question and the answer. Each row keeps room for two lines on
          phones (one on wider screens) so nothing jumps as they change. */}
      <div className="space-y-1.5 border-b border-stone-200 bg-stone-50/60 px-4 py-3 text-sm sm:px-5">
        <p className="flex min-h-[2lh] min-w-0 gap-2 sm:min-h-0">
          <span className="shrink-0 font-medium text-stone-900">
            {t("caller")}
          </span>
          <span className="line-clamp-2 text-stone-600 sm:line-clamp-1">
            {jsxText((v) => t.rich("quoted", v), { text: current.question })}
          </span>
        </p>
        <p className="flex min-h-[2lh] min-w-0 items-start gap-2 sm:min-h-0 sm:items-center">
          <span className="shrink-0 font-medium text-stone-900">
            {t("agent")}
          </span>
          {state.phase < 2 ? (
            <span className="truncate text-stone-400 italic">
              {state.phase === 1 ? t("lookingUp") : t("listening")}
            </span>
          ) : (
            <span className="line-clamp-2 text-stone-600 sm:line-clamp-1">
              {jsxText((v) => t.rich("quoted", v), { text: current.answer })}
            </span>
          )}
          {state.phase >= 1 && source && (
            <span className="ms-auto hidden shrink-0 items-center gap-1 rounded-full bg-blue-50 px-2 py-0.5 text-[11px] text-blue-800 sm:inline-flex">
              {t("from", { file: fileName(source.id) })}
            </span>
          )}
        </p>
      </div>

      <div className="space-y-6 bg-stone-50 px-4 py-6 sm:px-8 sm:py-8">
        <div>
          <p className="text-xs font-medium text-stone-500">{t("folders")}</p>
          <div className="mt-3 grid grid-cols-3 gap-4 sm:gap-8">
            {FOLDERS.map((folder) => (
              <Folder
                key={folder.id}
                label={t(`folderNames.${folder.id}`)}
                icon={folder.icon}
                lit={litFolder === folder.id}
              />
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs font-medium text-stone-500">{t("files")}</p>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {FILES.map((file) => (
              <div
                key={file.id}
                className={cn(
                  "flex min-w-0 flex-col items-center gap-2 rounded-2xl border border-transparent p-3 transition-[border-color,background-color,box-shadow] duration-300",
                  litFile === file.id && LIT,
                )}
              >
                <div className="flex h-24 items-center">
                  <FileThumb kind={file.kind} />
                </div>
                <span className="max-w-full truncate text-xs text-stone-700">
                  {fileName(file.id)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
