import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

interface ContactEmailPayload {
    firstName: string;
    lastName: string;
    email: string;
    company?: string;
    phone?: string;
    message: string;
    waitlist: boolean;
}

export const emailServerService = {
    sendContactEmail
};

async function sendContactEmail(payload: ContactEmailPayload) {
    const { firstName, lastName, email, company, phone, message, waitlist } = payload;

    const { data, error: resendError } = await resend.emails.send({
        from: "Hyper Sales <contact@hyper-sales.com>",
        to: ["contact@hyper-sales.com"],
        replyTo: email,
        subject: `New contact from ${firstName} ${lastName}`,
        html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${firstName} ${lastName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Company:</strong> ${company || "—"}</p>
        <p><strong>Phone:</strong> ${phone || "—"}</p>
        <p><strong>Waitlist:</strong> ${waitlist ? "Yes ✅" : "No"}</p>
        <hr />
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    });

    return { data, resendError };
}
