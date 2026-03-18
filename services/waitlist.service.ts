import { SupabaseClient } from "@supabase/supabase-js";

export const waitlistService = {
    addToWaitlist
};

async function addToWaitlist(supabase: SupabaseClient, email: string) {
    const { error: supabaseError } = await supabase
        .from("waitlist")
        .insert([{ email }]);

    if (supabaseError) {
        if (supabaseError.code === "23505") {
            throw new Error("You are already on the waitlist!");
        }
        console.error("Waitlist insert error:", supabaseError.message);
        throw new Error("Failed to join the waitlist. Please try again.");
    }
}
