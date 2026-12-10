import { appointmentBooking } from "./calls/appointment-booking";
import { customerSupport } from "./calls/customer-support";
import { financialServices } from "./calls/financial-services";
import { healthcare } from "./calls/healthcare";
import { insurance } from "./calls/insurance";
import { leadQualification } from "./calls/lead-qualification";
import { logistics } from "./calls/logistics";
import { receptionist } from "./calls/receptionist";
import { retail } from "./calls/retail";
import { salesAgent } from "./calls/sales-agent";
import { survey } from "./calls/survey";
import { travelHospitality } from "./calls/travel-hospitality";
import { buildCall, type PageCall } from "./script";

import type { CallReplayData } from "@/components/call-replay/app/types";

/**
 * The example call each solution page shows in the app's call window, in
 * place of the old example card. One file per page in ./calls, English and
 * Hebrew side by side; `lib/call-replays/script.ts` says how they're
 * written. A page without one keeps the old card.
 */
const PAGES: Record<string, PageCall> = {
  insurance,
  healthcare,
  "financial-services": financialServices,
  retail,
  logistics,
  "travel-hospitality": travelHospitality,
  survey,
  "sales-agent": salesAgent,
  "customer-support": customerSupport,
  receptionist,
  "appointment-booking": appointmentBooking,
  "lead-qualification": leadQualification,
};

export function callReplay(
  slug: string,
  locale: string,
): CallReplayData | undefined {
  const page = PAGES[slug];
  if (!page) return undefined;
  return buildCall(slug, locale === "he" ? page.he : page.en);
}

/** Every page that has a call, for the development preview. */
export const CALL_PAGES = Object.keys(PAGES);
