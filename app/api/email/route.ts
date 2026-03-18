import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { waitlistService } from "@/services/waitlist.service";
import { emailServerService } from "@/services/server/email";
import { contactSchema } from "@/lib/validations/contact";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        const parseResult = contactSchema.safeParse(body);
        if (!parseResult.success) {
            return NextResponse.json(
                { error: parseResult.error.issues[0]?.message || "Invalid input data" },
                { status: 400 }
            );
        }

        const { firstName, lastName, email, company, phone, message, waitlist } = parseResult.data;

        if (waitlist) {
            const supabase = await createClient();
            try {
                await waitlistService.addToWaitlist(supabase, email);
            } catch (err) {
                if (err instanceof Error && err.message !== "You are already on the waitlist!") {
                    return NextResponse.json(
                        { error: err.message },
                        { status: 500 }
                    );
                }
            }
        }

        const { data, resendError } = await emailServerService.sendContactEmail({
            firstName, lastName, email, company, phone, message, waitlist
        });


        if (resendError) {
            return NextResponse.json({ error: "Failed to send email. Please try again later." }, { status: 500 });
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