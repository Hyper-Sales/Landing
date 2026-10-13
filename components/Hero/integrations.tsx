import { Webhook } from "lucide-react";
import Image from "next/image";

import { cn } from "@/lib/utils";

import type { ComponentType } from "react";

export type Integration = {
  id: string;
  name: string;
  /** A file in public/images/logos, or an icon component when there is none. */
  logo?: string;
  Icon?: ComponentType<{ className?: string }>;
  /** A wordmark rather than a square mark; drawn wider so it stays legible. */
  wide?: boolean;
};

/** Cal.com's only logo file is a wordmark; this is its app icon. */
function CalIcon({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        className,
        // After className, so the menu's icon colour cannot override it.
        "flex items-center justify-center rounded-[3px] bg-[#111] font-sans text-[7.5px] leading-none font-bold tracking-tight text-white",
      )}
    >
      Cal
    </span>
  );
}

/**
 * Shown in the hero's "+ Connect" menu. A public claim about what Hyper
 * connects to, so only list integrations that exist today.
 */
export const INTEGRATIONS: Integration[] = [
  { id: "api", name: "API", Icon: Webhook },
  { id: "gmail", name: "Gmail", logo: "/images/logos/gmail.svg" },
  {
    id: "google-calendar",
    name: "Calendar",
    logo: "/images/logos/google-calendar.svg",
  },
  {
    id: "google-sheets",
    name: "Sheets",
    logo: "/images/logos/google-sheets.svg",
  },
  { id: "whatsapp", name: "WhatsApp", logo: "/images/logos/whatsapp.svg" },
  { id: "hubspot", name: "HubSpot", logo: "/images/logos/hubspot.svg" },
  {
    id: "salesforce",
    name: "Salesforce",
    logo: "/images/logos/salesforce.svg",
  },
  { id: "zoho", name: "Zoho", logo: "/images/logos/zoho.svg", wide: true },
  { id: "calendly", name: "Calendly", logo: "/images/logos/calendly.svg" },
  { id: "cal", name: "Cal.com", Icon: CalIcon },
  {
    id: "outlook",
    name: "Outlook",
    logo: "/images/logos/microsoft-outlook.svg",
  },
];

export const DEFAULT_INTEGRATIONS = ["gmail", "whatsapp", "google-calendar"];

/** An integration's logo, sized for a list row ("menu") or the stacked preview ("stack"). */
export function IntegrationIcon({
  integration,
  size,
}: {
  integration: Integration;
  size: "menu" | "stack";
}) {
  const { Icon, logo, wide } = integration;
  const square = size === "menu" ? "size-4" : "size-3.5";
  if (Icon) return <Icon className={cn("text-gray-700", square)} />;
  return (
    <Image
      src={logo!}
      alt=""
      width={20}
      height={20}
      aria-hidden="true"
      className={cn(
        "object-contain",
        wide ? (size === "menu" ? "h-4 w-6" : "h-3.5 w-5") : square,
      )}
    />
  );
}
