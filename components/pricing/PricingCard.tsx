"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

import { clientEnv } from "@/lib/env";
import { cn } from "@/lib/utils";

export type PricingCardProps = {
  title: string;
  description: string;
  price: string;
  period?: string;
  ctaText: string;
  ctaVariant?: "outline" | "filled";
  features: string[];
  variant?: "basic" | "primary" | "enterprise";
};

export function PricingCard({
  title,
  description,
  price,
  period,
  ctaText,
  ctaVariant = "outline",
  features,
  variant = "basic",
}: PricingCardProps) {
  const t = useTranslations("Pricing");
  const isPrimary = variant === "primary";
  const router = useRouter();

  const handleAction = () => {
    router.push(`${clientEnv.NEXT_PUBLIC_APP_URL}/signup`);
  };

  return (
    <div
      className={cn(
        "relative flex flex-1 flex-col rounded-xl border p-6 transition-all duration-300 md:p-8",
        variant === "primary" &&
          "transform border-transparent bg-blue-700 text-white md:scale-[1.02] lg:-translate-y-4",
        variant === "enterprise" && "border-slate-200 bg-slate-100",
        variant === "basic" && "border-slate-200 bg-white",
      )}
    >
      {/* {badge && (
                <div className="absolute -top-4 end-8 bg-blue-500 text-white text-[13px] font-medium px-4 py-1.5 rounded-full shadow-md tracking-tight">
                    {badge}
                </div>
            )} */}

      <div className="mb-8">
        <h3
          className={cn(
            "text-2xl font-medium tracking-tight",
            isPrimary ? "text-white" : "text-slate-900",
          )}
        >
          {title}
        </h3>
        <p
          className={cn(
            "mt-3 min-h-[44px] text-[15px] leading-relaxed tracking-tight",
            isPrimary ? "text-blue-100" : "text-slate-600",
          )}
        >
          {description}
        </p>
      </div>

      <div className="mb-8 flex min-h-[80px] flex-row items-end justify-start gap-1.5">
        <div className="flex items-baseline">
          <span
            className={cn(
              "text-4xl font-normal tracking-tight",
              isPrimary ? "text-white" : "text-slate-900",
            )}
          >
            {price}
          </span>
        </div>
        {period && (
          <span
            className={cn(
              "mt-1 text-[15px] font-normal tracking-tight",
              isPrimary ? "text-blue-200" : "text-slate-500",
            )}
          >
            {period}
          </span>
        )}
      </div>
      <button
        onClick={handleAction}
        className={cn(
          "w-full cursor-pointer rounded-xl px-4 py-3 text-base font-extrabold tracking-tight transition-colors",
          ctaVariant === "filled"
            ? isPrimary
              ? "bg-white text-blue-800 shadow-sm hover:bg-gray-100"
              : "bg-black text-white shadow-sm hover:bg-gray-800"
            : isPrimary
              ? "border border-white/30 text-white hover:bg-white/10"
              : "border border-gray-300 text-slate-900 hover:bg-gray-50",
        )}
      >
        {ctaText}
      </button>

      <div className="mt-10 flex-1">
        <h4
          className={cn(
            "mb-6 text-[13px] font-medium tracking-tight uppercase",
            isPrimary ? "text-blue-200" : "text-slate-500",
          )}
        >
          {t("features")}
        </h4>
        <ul className="space-y-4">
          {features.map((item, i) => (
            <li
              key={i}
              className={cn(
                "flex items-start gap-3.5 text-[15px] tracking-tight",
                isPrimary ? "text-white" : "text-slate-700",
              )}
            >
              <svg
                className={cn(
                  "mt-0.5 h-5 w-5 shrink-0",
                  isPrimary ? "text-white" : "text-slate-900",
                )}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span className="text-start leading-snug font-normal">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
