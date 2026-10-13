import React from "react";

import { cn } from "@/lib/utils";

export const PrimaryButton = ({
  text = "Get Started",
  onClick,
  className,
  type,
  disabled,
}: {
  text?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}) => {
  return (
    <button
      suppressHydrationWarning
      onClick={onClick}
      type={type}
      disabled={disabled}
      className={cn(
        `group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-blue-700 px-6 py-3 font-sans font-semibold text-white no-underline shadow-[inset_0_0_20px_1px_rgba(255,255,255,0.15),0_2px_4px_rgba(0,102,255,0.1),0_8px_16px_rgba(0,102,255,0.15),0_16px_32px_rgba(0,102,255,0.15)] transition-all duration-200 ease-out active:scale-98 disabled:scale-100 disabled:cursor-not-allowed disabled:opacity-50`,
        className,
      )}
    >
      {/* Subtle shine effect on hover. Parked off the side the page can't
          scroll to: left in English, right in Hebrew. */}
      <span className="pointer-events-none absolute inset-0 h-full w-full -translate-x-full rounded-full bg-linear-to-r from-transparent via-white/10 to-transparent rtl:translate-x-full" />

      <span className="relative flex items-center gap-2">
        {text}
        {/* Subtle arrow icon for a "forward" feel */}
        <svg
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 7l5 5m0 0l-5 5m5-5H6"
          />
        </svg>
      </span>
    </button>
  );
};
