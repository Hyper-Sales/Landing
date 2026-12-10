import { Phone } from "lucide-react";
import { useTranslations } from "next-intl";

import { CallReplay } from "@/components/call-replay/app/CallReplay";

import type { CallReplayData } from "@/components/call-replay/app/types";

/** An example call in the app's call window, on the same brand-gradient
 *  frame as the example card it replaces (`ExampleCallCard`). The calls are
 *  written for the site, so the frame says so. */
export function CallReplayCard({ data }: { data: CallReplayData }) {
  const t = useTranslations("ExampleCall");
  return (
    <figure className="min-w-0 rounded-[28px] bg-[linear-gradient(140deg,#44b4ff_0%,#2563eb_45%,#1a0d8a_100%)] p-2 shadow-[0_30px_80px_-30px_rgba(29,78,216,0.55)] sm:p-3">
      <figcaption className="flex items-center justify-between gap-3 px-3 pt-1 pb-2.5 text-xs text-white/85 sm:px-4">
        <span className="inline-flex items-center gap-2 font-medium text-white">
          <Phone aria-hidden className="size-3.5" />
          {t(`directions.${data.call.direction}`)}
        </span>
        <span>{t("example")}</span>
      </figcaption>
      <CallReplay data={data} className="text-start" />
    </figure>
  );
}
