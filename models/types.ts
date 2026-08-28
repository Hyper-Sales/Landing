import { z } from "zod";

import {
  isValidPhoneNumber,
  parsePhoneNumberWithError,
} from "libphonenumber-js";

// Generic types used across multiple models
export const datetime = z
  .string()
  .refine((v) => !isNaN(Date.parse(v)), { message: "Invalid datetime" });
// export const phoneNumber = z.string().refine(v => /^\+\d{10,15}$/.test(v), { message: "Invalid phone number. Must start with '+' and contain 10 to 15 digits." });
export const phoneNumber = z
  .string()
  .refine((v) => isValidPhoneNumber(v), { message: "Invalid phone number." })
  .transform((v) => {
    // Normalize to E.164: remove spaces, handle leading zeros
    try {
      const parsed = parsePhoneNumberWithError(v);
      return parsed.format("E.164"); // Returns format like +972542852255
    } catch {
      return v; // Return as-is if parsing fails
    }
  });

// Default read model
export const DefaultReadModel = z.object({
  id: z.string().describe("ID"),
  created_at: datetime.describe("Created at"),
  created_by_type: z.string().describe("Created by type"),
  created_by_user_id: z
    .string()
    .describe("Created by user ID")
    .nullable()
    .optional(),
  updated_at: datetime.describe("Updated at").nullable().optional(),
  updated_by_type: z.string().describe("Updated by type").nullable().optional(),
  updated_by_user_id: z
    .string()
    .describe("Updated by user ID")
    .nullable()
    .optional(),
});
