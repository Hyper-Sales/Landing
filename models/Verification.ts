import { z } from "zod";

import { phoneNumber } from "./types";

export const VerificationChannel = z.enum(["sms", "whatsapp", "voice"]);

export const VerificationStatus = z.enum([
  "pending",
  "approved",
  "canceled",
  "max_attempts_reached",
  "deleted",
  "failed",
  "expired",
]);
export const TerminalVerificationStatus = z.enum([
  "deleted",
  "canceled",
  "expired",
]);

export const VerificationCreateSchema = z.object({
  phone_number: phoneNumber.describe("Phone Number"),
  channel: VerificationChannel.describe("Channel")
    .default("whatsapp")
    .optional(),
});

export const VerificationCheckSchema = z.object({
  phone_number: phoneNumber.describe("Phone Number"),
  code: z.string().describe("Verification Code"),
});

export const VerificationResponseSchema = z.object({
  status: VerificationStatus.describe("Status"),
  valid: z.boolean().describe("Is the verification valid"),
});

export type VerificationCreate = z.infer<typeof VerificationCreateSchema>;
export type VerificationCheck = z.infer<typeof VerificationCheckSchema>;
export type VerificationResponse = z.infer<typeof VerificationResponseSchema>;
