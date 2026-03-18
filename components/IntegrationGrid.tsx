"use client";

import type React from "react";
import { memo } from "react";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { cn } from "@/lib/utils";
import Logo from "./Logo";

type IconEntry = { pathname: string };

// Airtable, Salesforce, HubSpot, Zoho CRM, AWS , Monday, Outlook
const row1: IconEntry[] = [
  { pathname: "/images/logos/airtable.svg" },
  { pathname: "/images/logos/salesforce.svg" },
  { pathname: "/images/logos/hubspot.svg" },
  { pathname: "/images/logos/zoho.svg" },
  { pathname: "/images/logos/aws.svg" },
  { pathname: "/images/logos/monday.svg" },
  { pathname: "/images/logos/microsoft-outlook.svg" },
];

// WhatsApp, OpenAI, Gemini, Twilio, Gmail, Calendly
const row2: IconEntry[] = [
  { pathname: "/images/logos/whatsapp.svg" },
  { pathname: "/images/logos/openai.svg" },
  { pathname: "/images/logos/gemini.svg" },
  { pathname: "/images/logos/twilio.svg" },
  { pathname: "/images/logos/gmail.svg" },
  { pathname: "/images/logos/calendly.svg" },
];

// Meta, Google Calendar, Google Sheets, Claude , Perplexity, Cal.com
const row3: IconEntry[] = [
  { pathname: "/images/logos/meta.svg" },
  { pathname: "/images/logos/google-calendar.svg" },
  { pathname: "/images/logos/google-sheets.svg" },
  { pathname: "/images/logos/claude.svg" },
  { pathname: "/images/logos/perplexity.svg" },
  { pathname: "/images/logos/cal.svg" },
];

const duplicatedRow1 = [...row1, ...row1];
const duplicatedRow2 = [...row2, ...row2];
const duplicatedRow3 = [...row3, ...row3];

const maskStyle = {
  maskImage:
    "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
  WebkitMaskImage:
    "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
} as const;

const LogoCard = memo(function LogoCard({ pathname }: { pathname: string }) {
  return (
    <div className="flex shrink-0 items-center justify-center size-17 sm:size-20 md:size-12 lg:size-16 xl:size-20 bg-white border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] rounded-[24%]">
      <Logo
        pathname={pathname}
        className="size-8 sm:size-9 md:size-6 lg:size-7 xl:size-9 "
      />
    </div>
  );
});

export const IntegrationGrid = ({ className }: { className?: string }) => {
  const [sectionRef, isIntersecting] = useIntersectionObserver({
    threshold: 0.1,
  });

  const animationState = isIntersecting
    ? "[animation-play-state:running]"
    : "[animation-play-state:paused]";

  return (
    <section
      ref={sectionRef as React.RefObject<HTMLElement>}
      className={cn("w-full overflow-hidden", className)}
    >
      <div
        className="flex flex-col gap-3 md:gap-3 lg:gap-3 xl:gap-5 max-w-lg mx-auto"
        style={maskStyle}
      >
        {/* Row 1 — moves right */}
        <div
          className={cn(
            "flex w-max animate-marquee-right gap-(--marquee-gap)",
            animationState,
          )}
        >
          {duplicatedRow1.map((entry, idx) => (
            <LogoCard key={`r1-${idx}`} {...entry} />
          ))}
        </div>

        {/* Row 2 — moves left */}
        <div
          className={cn(
            "flex w-max animate-marquee-left gap-(--marquee-gap)",
            animationState,
          )}
        >
          {duplicatedRow2.map((entry, idx) => (
            <LogoCard key={`r2-${idx}`} {...entry} />
          ))}
        </div>

        {/* Row 3 — moves right */}
        <div
          className={cn(
            "flex w-max animate-marquee-right gap-(--marquee-gap)",
            animationState,
          )}
        >
          {duplicatedRow3.map((entry, idx) => (
            <LogoCard key={`r3-${idx}`} {...entry} />
          ))}
        </div>
      </div>
    </section>
  );
};
