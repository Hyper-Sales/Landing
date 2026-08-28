import { z } from "zod";

export const contactSchema = z.object({
  firstName: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name must be at most 50 characters"),
  lastName: z
    .string()
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name must be at most 50 characters"),
  email: z.email("Invalid email address"),
  company: z
    .string()
    .max(100, "Company name must be at most 100 characters")
    .optional()
    .or(z.literal("")),
  phone: z
    .string()
    .regex(/^\+?[0-9\s\-\(\)]+$/, "Invalid phone format")
    .max(20, "Phone number must be at most 20 characters")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .min(4, "Message is too short")
    .max(10000, "Message is too long"),
  newsletter: z.boolean().default(false),
});
