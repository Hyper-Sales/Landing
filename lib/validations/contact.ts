import { z } from "zod";

import type { Messages } from "next-intl";

/**
 * The contact form's rules, with their messages in one language
 * (messages/<locale>/Contact.json, `validation`). The form checks in the
 * visitor's language; the API checks again with the English messages.
 */
export const contactSchema = (m: Messages["Contact"]["validation"]) =>
  z.object({
    firstName: z.string().min(2, m.firstNameMin).max(50, m.firstNameMax),
    lastName: z.string().min(2, m.lastNameMin).max(50, m.lastNameMax),
    email: z.email(m.email),
    company: z.string().max(100, m.companyMax).optional().or(z.literal("")),
    phone: z
      .string()
      .regex(/^\+?[0-9\s\-\(\)]+$/, m.phone)
      .max(20, m.phoneMax)
      .optional()
      .or(z.literal("")),
    message: z.string().min(4, m.messageMin).max(10000, m.messageMax),
    newsletter: z.boolean().default(false),
  });
