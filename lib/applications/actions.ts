"use server";

import { z } from "zod";

import en from "@/messages/en/Programs.json";

import {
  type ApplicationState,
  affiliateSchema,
  partnerSchema,
} from "./schemas";
import { sendApplication } from "./send";
import { HONEYPOT_FIELD, STARTED_AT_FIELD } from "./spam";

/** The choices' English labels, for the email to the team. */
const englishLabel = {
  channel: (value: string) =>
    en.form.channels[value as keyof typeof en.form.channels] ?? value,
  partnerType: (value: string) =>
    en.form.partnerTypes[value as keyof typeof en.form.partnerTypes] ?? value,
};

/** Humans take longer than this to fill in a form this size. */
const MIN_FILL_MS = 3000;

function looksLikeSpam(formData: FormData) {
  if (String(formData.get(HONEYPOT_FIELD) ?? "").trim() !== "") return true;
  const startedAt = Number(formData.get(STARTED_AT_FIELD));
  // Only judged when the timestamp arrived; without JS it is absent.
  return Number.isFinite(startedAt) && startedAt > 0
    ? Date.now() - startedAt < MIN_FILL_MS
    : false;
}

/** Everything the applicant typed, so a failed submit can restore it. */
function echo(formData: FormData) {
  const values: Record<string, string | string[]> = {};
  for (const key of new Set(formData.keys())) {
    if (
      key.startsWith("$ACTION") ||
      key === HONEYPOT_FIELD ||
      key === STARTED_AT_FIELD
    ) {
      continue;
    }
    const all = formData.getAll(key).map(String);
    values[key] = key === "channels" ? all : (all[0] ?? "");
  }
  return values;
}

function invalid(error: z.ZodError, formData: FormData): ApplicationState {
  return {
    status: "error",
    message: "invalid",
    fieldErrors: z.flattenError(error).fieldErrors,
    values: echo(formData),
  };
}

const field = (formData: FormData, name: string) =>
  formData.get(name) ?? undefined;

export async function submitAffiliate(
  _prev: ApplicationState,
  formData: FormData,
): Promise<ApplicationState> {
  // Report success to bots so they have nothing to learn from.
  if (looksLikeSpam(formData)) return { status: "success" };

  const parsed = affiliateSchema.safeParse({
    fullName: field(formData, "fullName"),
    email: field(formData, "email"),
    phone: field(formData, "phone"),
    company: field(formData, "company"),
    website: field(formData, "website"),
    channels: formData.getAll("channels"),
  });
  if (!parsed.success) return invalid(parsed.error, formData);

  const a = parsed.data;
  const { ok } = await sendApplication({
    subject: `Affiliate application: ${a.fullName}${a.company ? ` (${a.company})` : ""}`,
    title: "New affiliate application",
    replyTo: a.email,
    rows: [
      { label: "Name", value: a.fullName },
      { label: "Email", value: a.email },
      { label: "Phone", value: a.phone },
      { label: "Company", value: a.company },
      { label: "Website or profile", value: a.website },
      {
        label: "Will share Hyper on",
        value: a.channels.map(englishLabel.channel).join(", "),
      },
    ],
  });

  return ok
    ? { status: "success", values: { phone: a.phone } }
    : { status: "error", message: "sendFailed", values: echo(formData) };
}

export async function submitPartner(
  _prev: ApplicationState,
  formData: FormData,
): Promise<ApplicationState> {
  if (looksLikeSpam(formData)) return { status: "success" };

  const parsed = partnerSchema.safeParse({
    fullName: field(formData, "fullName"),
    email: field(formData, "email"),
    phone: field(formData, "phone"),
    company: field(formData, "company"),
    website: field(formData, "website"),
    partnerType: field(formData, "partnerType"),
    notes: field(formData, "notes"),
  });
  if (!parsed.success) return invalid(parsed.error, formData);

  const p = parsed.data;
  const { ok } = await sendApplication({
    subject: `Partner application: ${p.company}`,
    title: "New partner application",
    replyTo: p.email,
    rows: [
      { label: "Name", value: p.fullName },
      { label: "Work email", value: p.email },
      { label: "Phone", value: p.phone },
      { label: "Company", value: p.company },
      { label: "Website", value: p.website },
      {
        label: "Type of company",
        value: englishLabel.partnerType(p.partnerType),
      },
      { label: "About their business", value: p.notes },
    ],
  });

  return ok
    ? { status: "success" }
    : { status: "error", message: "sendFailed", values: echo(formData) };
}
