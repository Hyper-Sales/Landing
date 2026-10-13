import { MessageSquare, Phone } from "lucide-react";
import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils";

import { jsxText } from "@/i18n/jsx-text";

import type { LucideIcon } from "lucide-react";

export type RolloutStep = {
  title: string;
  body: string;
  useCases: string[];
  channels: { id: "phone" | "widget"; icon: LucideIcon }[];
  icon: LucideIcon;
};

// Each channel's name is in messages/<locale>/Stories.json (`rollout`).
export const PHONE = { id: "phone", icon: Phone } as const;
export const WIDGET = { id: "widget", icon: MessageSquare } as const;

/** How a customer's use of Hyper grew, step by step. */
export function RolloutTimeline({ steps }: { steps: RolloutStep[] }) {
  const t = useTranslations("Stories.rollout");
  return (
    <ol className="relative grid gap-4 md:grid-cols-3">
      {/* Connecting line behind the step markers (desktop) */}
      <span
        aria-hidden
        className="absolute top-6 right-[16%] left-[16%] hidden h-px bg-[linear-gradient(90deg,#bfdbfe,#1d4ed8)] md:block"
      />
      {steps.map((step, index) => {
        const Icon = step.icon;
        const last = index === steps.length - 1;
        return (
          <li key={step.title} className="relative flex flex-col">
            <span
              className={cn(
                "relative z-10 mx-auto flex size-12 items-center justify-center rounded-full ring-8 ring-white",
                last
                  ? "bg-[linear-gradient(140deg,#44b4ff_0%,#2563eb_55%,#1a0d8a_100%)] text-white"
                  : "bg-blue-50 text-blue-700",
              )}
            >
              <Icon aria-hidden className="size-5" />
            </span>
            <div
              className={cn(
                "mt-4 flex flex-1 flex-col rounded-2xl border p-5",
                last ? "border-blue-200 bg-blue-50/60" : "border-stone-200",
              )}
            >
              <p className="text-sm font-medium text-blue-700">
                {jsxText((v) => t.rich("step", v), { n: index + 1 })}
              </p>
              <h3 className="mt-1 text-lg font-medium tracking-tight text-black">
                {step.title}
              </h3>
              <p className="mt-2 flex-1 text-[15px] text-stone-600">
                {step.body}
              </p>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex flex-wrap items-center gap-1.5">
                  <dt className="sr-only">{t("useCases")}</dt>
                  {step.useCases.map((useCase) => (
                    <dd
                      key={useCase}
                      className="rounded-full bg-stone-100 px-2.5 py-0.5 text-stone-700"
                    >
                      {useCase}
                    </dd>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <dt className="sr-only">{t("channels")}</dt>
                  {step.channels.map(({ id, icon: ChannelIcon }) => (
                    <dd
                      key={id}
                      className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-2.5 py-0.5 text-stone-700"
                    >
                      <ChannelIcon aria-hidden className="size-3.5" />
                      {t(id)}
                    </dd>
                  ))}
                </div>
              </dl>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
