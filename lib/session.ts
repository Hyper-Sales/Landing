"use server";
import { cookies } from "next/headers";

/**
 * Sets the session ID in a cookie.
 * @param sessionId The session ID to set.
 */
export async function setSessionId(sessionId: string) {
  const currentSessionId = await getSessionId();
  if (!!currentSessionId) return;

  const cookieStore = await cookies();
  cookieStore.set("session_id", sessionId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });
}

/**
 * Gets the session ID from a cookie.
 * @returns The session ID.
 */
export async function getSessionId() {
  const cookieStore = await cookies();
  return cookieStore.get("session_id")?.value;
}

/**
 * Deletes the session ID from a cookie.
 */
export async function deleteSessionId() {
  const cookieStore = await cookies();
  cookieStore.delete("session_id");
}
