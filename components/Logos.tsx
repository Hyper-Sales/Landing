import { useTranslations } from "next-intl";
import { CgTwilio } from "react-icons/cg";
import { FaAws, FaGoogle } from "react-icons/fa";
import { SiMeta } from "react-icons/si";

import { InkUnderline } from "@/components/home/PenGuide";
import { jsxText } from "@/i18n/jsx-text";
import { cn } from "@/lib/utils";

/**
 * The platforms Hyper runs on. They are vendors, not customers, so the
 * heading says "built on", never "trusted by" (owner's call, 2026-11-13).
 * The feather pen underlines it on the homepage (`PenGuide`).
 */
export function Logos({ className }: { className?: string }) {
  const t = useTranslations("Home.logos");
  return (
    // See-through: the feather pen passes behind it.
    <section className={cn("py-20", className)}>
      <div className="page-width">
        <div className="flex flex-col items-center gap-10">
          <h3 className="text-center text-xl font-medium tracking-tight uppercase sm:text-2xl">
            <span className="relative inline-block">
              <span className="opacity-30">
                {jsxText((v) => t.rich("title", v), {
                  br: () => <br className="sm:hidden" />,
                })}
              </span>
              <InkUnderline className="absolute inset-x-0 top-full mt-1.5 h-3 w-full" />
            </span>
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-10 opacity-30 grayscale lg:gap-x-28">
            <FaAws className="size-8 lg:size-12" />
            <FaGoogle className="size-8 lg:size-11" />
            <SiMeta className="size-8 lg:size-12" />
            <CgTwilio className="size-8 lg:size-11" />
          </div>
        </div>
      </div>
    </section>
  );
}
