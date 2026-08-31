import { clientEnv } from "@/lib/env";
import { getResendClient } from "@/lib/resend";

interface ContactEmailPayload {
  firstName: string;
  lastName: string;
  email: string;
  company?: string;
  phone?: string;
  message: string;
  newsletter: boolean;
}

export const emailServerService = {
  sendContactEmail,
};

async function sendContactEmail(payload: ContactEmailPayload) {
  const { firstName, lastName, email, company, phone, message, newsletter } =
    payload;

  const resend = await getResendClient();
  const { data, error: resendError } = await resend.emails.send({
    from: `${clientEnv.NEXT_PUBLIC_PROJECT_NAME} <${clientEnv.NEXT_PUBLIC_CONTACT_MAIL}>`,
    to: [`${clientEnv.NEXT_PUBLIC_CONTACT_MAIL}`],
    replyTo: email,
    subject: `New contact from ${firstName} ${lastName}`,
    html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${firstName} ${lastName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Company:</strong> ${company || "—"}</p>
        <p><strong>Phone:</strong> ${phone || "—"}</p>
        <p><strong>Newsletter:</strong> ${newsletter ? "Yes" : "No"}</p>
        <hr />
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
  });

  return { data, resendError };
}
