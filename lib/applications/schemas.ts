import { z } from "zod";

import { PARTNER_TYPES, PROMOTION_CHANNELS, valuesOf } from "./options";

/*
 * Error messages are codes the form shows in the applicant's language
 * (messages/<locale>/Programs.json, `errors`): "tooLong:100" is `errors.tooLong`
 * with max = 100.
 */
const REQUIRED = "required";
const tooLong = (max: number) => `tooLong:${max}`;

const text = (max: number) =>
  z.string().trim().min(1, REQUIRED).max(max, tooLong(max));

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, tooLong(max))
    .optional()
    .transform((v) => v || undefined);

/** Digits plus the usual phone punctuation, with at least 7 digits. */
const phone = z
  .string()
  .trim()
  .min(1, REQUIRED)
  .refine(
    (v) => /^[+()\d\s.-]+$/.test(v) && v.replace(/\D/g, "").length >= 7,
    "phone",
  );

/**
 * Accepts "hyper.sc", "www.hyper.sc" or "youtube.com/@name" as well as
 * full URLs. People rarely type the https:// and should not be rejected
 * for it, so it is added here rather than demanded in the browser.
 */
const website = z
  .string()
  .trim()
  .min(1, REQUIRED)
  .transform((v) => (/^https?:\/\//i.test(v) ? v : `https://${v}`))
  .refine((v) => {
    try {
      const url = new URL(v);
      return url.hostname.includes(".");
    } catch {
      return false;
    }
  }, "website");

const email = z.string().trim().min(1, REQUIRED).pipe(z.email("email"));

const choice = <T extends [string, ...string[]]>(values: T) =>
  z.enum(values, { error: "choice" });

/**
 * Kept deliberately short: enough to decide who to call. Everything else
 * is asked on the call.
 */
export const affiliateSchema = z.object({
  fullName: text(100),
  email,
  phone,
  company: optionalText(120),
  website,
  channels: z.array(choice(valuesOf(PROMOTION_CHANNELS))).min(1, "atLeastOne"),
});

/** Enough to set up an intro call; the rest is covered on it. */
export const partnerSchema = z.object({
  fullName: text(100),
  email,
  phone,
  company: text(120),
  website,
  partnerType: choice(valuesOf(PARTNER_TYPES)),
  notes: optionalText(1000),
});

export type AffiliateApplication = z.infer<typeof affiliateSchema>;
export type PartnerApplication = z.infer<typeof partnerSchema>;

/** What the server action hands back to the form. */
export type ApplicationState = {
  status: "idle" | "success" | "error";
  /** `errors.<message>` in messages/<locale>/Programs.json. */
  message?: "invalid" | "sendFailed";
  fieldErrors?: Record<string, string[] | undefined>;
  /** Echoed back so the form keeps what was typed after a failed submit. */
  values?: Record<string, string | string[]>;
};

export const INITIAL_STATE: ApplicationState = { status: "idle" };
