"use server";
import { getResendClient } from "@/lib/resend";

export async function addToNewsletter(
  email: string,
  firstName?: string,
  lastName?: string,
) {
  const resend = await getResendClient();
  const { data, error } = await resend.contacts.create({
    email,
    firstName,
    lastName,
    unsubscribed: false,
  });

  if (error) {
    console.error("Newsletter error:", error);
    throw new Error("Failed to join the newsletter. Please try again.");
  }

  return data;
}
