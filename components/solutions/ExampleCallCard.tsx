import { Check, MessageSquare, Phone } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";

import { cn } from "@/lib/utils";

import type { ExampleCall } from "@/lib/solution-content";

/** A short example conversation and what the agent did, on a brand-gradient frame. */
export function ExampleCallCard({ call }: { call: ExampleCall }) {
  const t = useTranslations("ExampleCall");
  const hebrew = useLocale() === "he";
  return (
    <figure className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(140deg,#44b4ff_0%,#2563eb_45%,#1a0d8a_100%)] p-3 shadow-[0_30px_80px_-30px_rgba(29,78,216,0.55)] sm:p-4">
      <div
        aria-hidden
        className="absolute -start-16 -top-16 size-56 rounded-full bg-white/25 blur-3xl"
      />
      <div className="relative rounded-[20px] bg-white p-5 sm:p-6">
        <figcaption className="flex items-center justify-between gap-3 text-xs text-stone-500">
          <span className="inline-flex items-center gap-2 font-medium text-stone-700">
            <span className="flex size-6 items-center justify-center rounded-full bg-blue-50 text-blue-700">
              {call.direction.startsWith("website") ? (
                <MessageSquare aria-hidden className="size-3.5" />
              ) : (
                <Phone aria-hidden className="size-3.5" />
              )}
            </span>
            {t(`directions.${call.direction}`)}
          </span>
          <span className="text-end">
            {t("example")}
            {call.note ? t("noteSuffix", { note: call.note }) : ""}
          </span>
        </figcaption>

        <ol className="mt-5 space-y-2.5">
          {call.lines.map((line, index) => {
            const agent = line.from === "agent";
            return (
              <li
                key={index}
                className={cn(
                  "flex items-end gap-2",
                  agent ? "justify-start" : "justify-end",
                )}
              >
                {agent && (
                  <span
                    aria-hidden
                    className="mb-0.5 flex size-6 shrink-0 items-center justify-center rounded-md bg-[#262262]"
                  >
                    <Image
                      src="/images/logos/logo.svg"
                      alt=""
                      width={11}
                      height={13}
                    />
                  </span>
                )}
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl px-3.5 py-2 text-[14px] leading-snug",
                    agent
                      ? "rounded-es-md bg-stone-100 text-black"
                      : "rounded-ee-md bg-blue-700 text-white",
                  )}
                >
                  <p>
                    <span className="sr-only">
                      {agent ? t("agent") : t("customer")}
                    </span>
                    {/* dir="auto": right-to-left lines (Hebrew, Arabic) read correctly.
                        On Hebrew pages every line reads right to left, even one
                        that starts with a policy number. */}
                    <span
                      lang={call.lang}
                      dir={hebrew ? undefined : "auto"}
                      className="block"
                    >
                      {line.text}
                    </span>
                  </p>
                  {line.translation && (
                    <p
                      className={cn(
                        "mt-1 text-[12.5px]",
                        agent ? "text-stone-500" : "text-white/70",
                      )}
                    >
                      <span className="sr-only">{t("inEnglish")}</span>
                      {line.translation}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-5 border-t border-stone-200 pt-4">
          <p className="text-xs font-medium tracking-[1px] text-stone-500 uppercase">
            {t("actions")}
          </p>
          <ul className="mt-2.5 space-y-1.5">
            {call.actions.map((action) => (
              <li
                key={action}
                className="flex items-center gap-2 text-sm text-stone-700"
              >
                <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <Check aria-hidden className="size-3" />
                </span>
                {action}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </figure>
  );
}
