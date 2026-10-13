"use client";

import { memo } from "react";

import Logo from "./Logo";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { cn } from "@/lib/utils";

import type React from "react";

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
    <div className="flex size-17 shrink-0 items-center justify-center rounded-[24%] border border-gray-100 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] sm:size-20 md:size-12 lg:size-16 xl:size-20">
      <Logo
        pathname={pathname}
        className="size-8 sm:size-9 md:size-6 lg:size-7 xl:size-9"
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
      // A drawing: the same layout in every language.
      dir="ltr"
    >
      <div
        className="mx-auto flex max-w-lg flex-col gap-3 md:gap-3 lg:gap-3 xl:gap-5"
        style={maskStyle}
      >
        {/* Row 1 — moves right */}
        <div
          className={cn(
            "animate-marquee-right flex w-max gap-(--marquee-gap)",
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
            "animate-marquee-left flex w-max gap-(--marquee-gap)",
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
            "animate-marquee-right flex w-max gap-(--marquee-gap)",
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
