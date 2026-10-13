import { NextRequest, NextResponse } from "next/server";

import { contactSchema } from "@/lib/validations/contact";
import en from "@/messages/en/Contact.json";
import { addToNewsletter } from "@/services/newsletter.service";
import { emailServerService } from "@/services/server/email";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // The form already checked in the visitor's language.
    const parseResult = contactSchema(en.validation).safeParse(body);
    if (!parseResult.success) {
      return NextResponse.json(
        { error: parseResult.error.issues[0]?.message || "Invalid input data" },
        { status: 400 },
      );
    }

    const { firstName, lastName, email, company, phone, message, newsletter } =
      parseResult.data;

    if (newsletter) {
      try {
        await addToNewsletter(email, firstName, lastName);
      } catch (err) {
        if (err instanceof Error) {
          return NextResponse.json({ error: err.message }, { status: 500 });
        }
      }
    }

    const { data, resendError } = await emailServerService.sendContactEmail({
      firstName,
      lastName,
      email,
      company,
      phone,
      message,
      newsletter,
    });

    if (resendError) {
      return NextResponse.json(
        { error: "Failed to send email. Please try again later." },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true, data }, { status: 200 });
  } catch (err) {
    console.error("Contact route error:", err);
    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 },
    );
  }
}
