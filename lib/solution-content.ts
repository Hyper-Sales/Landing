import {
  BarChart3,
  Handshake,
  Headphones,
  Landmark,
  PhoneIncoming,
  Plane,
  ShieldCheck,
  Stethoscope,
  BedDouble,
  BellRing,
  BookOpen,
  CalendarCheck,
  CalendarClock,
  CalendarX,
  ClipboardList,
  Clock,
  ConciergeBell,
  FileText,
  Flame,
  Inbox,
  Languages,
  ListChecks,
  MessageCircleQuestion,
  MessageSquare,
  Package,
  PhoneForwarded,
  PhoneOutgoing,
  RefreshCw,
  ShieldQuestion,
  ShoppingBag,
  Sparkles,
  Target,
  TrendingUp,
  Truck,
  Users,
  Zap,
} from "lucide-react";

import { mergeCopy } from "./merge-copy";

import type { LucideIcon } from "lucide-react";
import type { Messages } from "next-intl";

/**
 * Page content for each industry and use case, keyed by slug (see
 * lib/solutions.ts for titles, summaries and prompts). Server-only: the pages
 * import it, the header doesn't.
 *
 * The words are in messages/<locale>/SolutionContent.json, in the same
 * shape; this file keeps the rest (icons, integrations, the call's shape).
 *
 * Every claim here is something Hyper does today (site copy, FAQ, DPA, blog).
 * Example calls are illustrations and are labeled as such on the page. Don't
 * add customer names, results or compliance claims without confirming them.
 */

export type SolutionTask = { icon: LucideIcon; title: string; body: string };

export type ExampleCall = {
  /** Shown in words by ExampleCallCard (messages: ExampleCall.directions). */
  direction: "inbound" | "outbound" | "website-chat" | "website-call";
  /** Extra label, e.g. the language the call was in. */
  note?: string;
  /** The language of the lines when it isn't English, e.g. "he". */
  lang?: string;
  /** `translation`: the line in English, shown under it. */
  lines: { from: "caller" | "agent"; text: string; translation?: string }[];
  /** What the agent did during or after the call. */
  actions: string[];
};

export type SolutionContent = {
  /** The page's H1. */
  headline: string;
  /**
   * The search result: a short title in the exact words people type
   * ("Voice AI for Hotels", "AI Receptionist"; " | Hyper" is added) and a
   * description.
   */
  seo: { title: string; description: string };
  /** "What is it": two or three sentences under the hero. */
  intro: string;
  /** Page-specific questions; the page adds shared ones from lib/faqs.ts. */
  faqs: { question: string; answer: string }[];
  tasks: SolutionTask[];
  call: ExampleCall;
  /** Ids from INTEGRATIONS in components/Hero/integrations.tsx. */
  integrations: string[];
  /** A callout for something buyers in this field will ask about. */
  note?: { text: string; cta: string; href: string };
};

/** Icon for each page's card on the overview pages. */
export const SOLUTION_ICONS: Record<string, LucideIcon> = {
  healthcare: Stethoscope,
  "financial-services": Landmark,
  insurance: ShieldCheck,
  logistics: Truck,
  retail: ShoppingBag,
  "travel-hospitality": Plane,
  survey: ClipboardList,
  "sales-agent": Handshake,
  "customer-support": Headphones,
  receptionist: PhoneIncoming,
  "appointment-booking": CalendarCheck,
  "lead-qualification": Target,
};

/** Everything but the words, keyed by slug. */
const CONTENT_LAYOUT = {
  healthcare: {
    tasks: [
      {
        icon: CalendarCheck,
      },
      {
        icon: BellRing,
      },
      {
        icon: MessageCircleQuestion,
      },
      {
        icon: PhoneForwarded,
      },
    ],
    call: {
      direction: "inbound",
      lines: [
        {
          from: "caller",
        },
        {
          from: "agent",
        },
        {
          from: "caller",
        },
        {
          from: "agent",
        },
        {
          from: "caller",
        },
        {
          from: "agent",
        },
      ],
    },
    integrations: ["google-calendar", "whatsapp", "calendly", "cal", "outlook"],
    note: {
      href: "/contact-us",
    },
  },
  "financial-services": {
    tasks: [
      {
        icon: Zap,
      },
      {
        icon: ListChecks,
      },
      {
        icon: CalendarCheck,
      },
      {
        icon: BookOpen,
      },
    ],
    call: {
      direction: "outbound",
      lines: [
        {
          from: "agent",
        },
        {
          from: "caller",
        },
        {
          from: "agent",
        },
        {
          from: "caller",
        },
        {
          from: "agent",
        },
        {
          from: "caller",
        },
      ],
    },
    integrations: [
      "hubspot",
      "salesforce",
      "google-calendar",
      "gmail",
      "outlook",
    ],
  },
  insurance: {
    tasks: [
      {
        icon: FileText,
      },
      {
        icon: ShieldQuestion,
      },
      {
        icon: RefreshCw,
      },
      {
        icon: PhoneForwarded,
      },
    ],
    call: {
      direction: "inbound",
      lines: [
        {
          from: "caller",
        },
        {
          from: "agent",
        },
        {
          from: "caller",
        },
        {
          from: "agent",
        },
        {
          from: "caller",
        },
        {
          from: "agent",
        },
      ],
    },
    integrations: ["salesforce", "hubspot", "zoho", "whatsapp", "gmail"],
  },
  logistics: {
    tasks: [
      {
        icon: Package,
      },
      {
        icon: CalendarClock,
      },
      {
        icon: Truck,
      },
      {
        icon: Languages,
      },
    ],
    call: {
      direction: "inbound",
      lines: [
        {
          from: "caller",
        },
        {
          from: "agent",
        },
        {
          from: "caller",
        },
        {
          from: "agent",
        },
        {
          from: "caller",
        },
        {
          from: "agent",
        },
      ],
    },
    integrations: ["api", "whatsapp", "google-sheets", "gmail"],
  },
  retail: {
    tasks: [
      {
        icon: ShoppingBag,
      },
      {
        icon: Sparkles,
      },
      {
        icon: MessageSquare,
      },
      {
        icon: TrendingUp,
      },
    ],
    call: {
      direction: "inbound",
      lines: [
        {
          from: "caller",
        },
        {
          from: "agent",
        },
        {
          from: "caller",
        },
        {
          from: "agent",
        },
        {
          from: "caller",
        },
        {
          from: "agent",
        },
      ],
    },
    integrations: ["whatsapp", "zoho", "hubspot", "gmail", "google-sheets"],
  },
  "travel-hospitality": {
    tasks: [
      {
        icon: BedDouble,
      },
      {
        icon: Languages,
      },
      {
        icon: ConciergeBell,
      },
      {
        icon: PhoneForwarded,
      },
    ],
    call: {
      direction: "inbound",
      lines: [
        {
          from: "caller",
        },
        {
          from: "agent",
        },
        {
          from: "caller",
        },
        {
          from: "agent",
        },
        {
          from: "caller",
        },
        {
          from: "agent",
        },
      ],
    },
    integrations: ["api", "gmail", "whatsapp", "outlook"],
  },
  survey: {
    tasks: [
      {
        icon: PhoneOutgoing,
      },
      {
        icon: ListChecks,
      },
      {
        icon: ClipboardList,
      },
      {
        icon: CalendarClock,
      },
    ],
    call: {
      direction: "outbound",
      lines: [
        {
          from: "agent",
        },
        {
          from: "caller",
        },
        {
          from: "agent",
        },
        {
          from: "caller",
        },
        {
          from: "agent",
        },
        {
          from: "caller",
        },
      ],
    },
    integrations: ["google-sheets", "hubspot", "salesforce", "zoho"],
  },
  "sales-agent": {
    tasks: [
      {
        icon: Zap,
      },
      {
        icon: ListChecks,
      },
      {
        icon: CalendarCheck,
      },
      {
        icon: Inbox,
      },
    ],
    call: {
      direction: "outbound",
      lines: [
        {
          from: "agent",
        },
        {
          from: "caller",
        },
        {
          from: "agent",
        },
        {
          from: "caller",
        },
        {
          from: "agent",
        },
        {
          from: "caller",
        },
      ],
    },
    integrations: [
      "hubspot",
      "salesforce",
      "google-calendar",
      "gmail",
      "calendly",
    ],
  },
  "customer-support": {
    tasks: [
      {
        icon: Clock,
      },
      {
        icon: BookOpen,
      },
      {
        icon: PhoneForwarded,
      },
      {
        icon: FileText,
      },
    ],
    call: {
      direction: "inbound",
      lines: [
        {
          from: "caller",
        },
        {
          from: "agent",
        },
        {
          from: "caller",
        },
        {
          from: "agent",
        },
        {
          from: "caller",
        },
      ],
    },
    integrations: ["zoho", "hubspot", "salesforce", "gmail", "whatsapp"],
  },
  receptionist: {
    tasks: [
      {
        icon: PhoneForwarded,
      },
      {
        icon: MessageSquare,
      },
      {
        icon: CalendarCheck,
      },
      {
        icon: MessageCircleQuestion,
      },
    ],
    call: {
      direction: "inbound",
      lines: [
        {
          from: "caller",
        },
        {
          from: "agent",
        },
        {
          from: "caller",
        },
        {
          from: "agent",
        },
      ],
    },
    integrations: ["google-calendar", "outlook", "gmail", "whatsapp"],
  },
  "appointment-booking": {
    tasks: [
      {
        icon: CalendarCheck,
      },
      {
        icon: CalendarX,
      },
      {
        icon: BellRing,
      },
      {
        icon: Users,
      },
    ],
    call: {
      direction: "inbound",
      lines: [
        {
          from: "caller",
        },
        {
          from: "agent",
        },
        {
          from: "caller",
        },
        {
          from: "agent",
        },
      ],
    },
    integrations: ["google-calendar", "outlook", "calendly", "cal", "whatsapp"],
  },
  "lead-qualification": {
    tasks: [
      {
        icon: Zap,
      },
      {
        icon: Target,
      },
      {
        icon: ClipboardList,
      },
      {
        icon: Flame,
      },
    ],
    call: {
      direction: "outbound",
      lines: [
        {
          from: "agent",
        },
        {
          from: "caller",
        },
        {
          from: "agent",
        },
        {
          from: "caller",
        },
        {
          from: "agent",
        },
        {
          from: "caller",
        },
      ],
    },
    integrations: ["hubspot", "salesforce", "zoho", "gmail"],
  },
};

/** Every page's content in one language, keyed by slug. */
export const solutionContent = (copy: Messages["SolutionContent"]) =>
  mergeCopy<Record<string, SolutionContent>>(CONTENT_LAYOUT, copy);
