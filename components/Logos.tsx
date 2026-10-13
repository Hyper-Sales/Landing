import { useTranslations } from "next-intl";
import { CgTwilio } from "react-icons/cg";
import { FaAws, FaGoogle } from "react-icons/fa";
import { SiMeta } from "react-icons/si";

import { cn } from "@/lib/utils";

export function Logos({ className }: { className?: string }) {
  const t = useTranslations("Home.logos");
  return (
    <section className={cn("bg-white py-20", className)}>
      <div className="page-width">
        <div className="flex flex-col items-center gap-10 opacity-30 grayscale transition-all duration-500">
          <h3 className="text-center text-2xl font-medium tracking-tight uppercase md:text-2xl">
            {t("title")}
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-10 lg:gap-x-28">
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
