export interface EmailPayload {
    firstName: string;
    lastName: string;
    email: string;
    company?: string;
    phone?: string;
    message: string;
    waitlist: boolean;
}

export const emailService = {
    sendEmail
};

async function sendEmail(payload: EmailPayload) {
    const response = await fetch("/api/email", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.error || "Failed to send message");
    }

    return result;
}