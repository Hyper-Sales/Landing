'use server';
import { cookies } from 'next/headers';

/**
 * Gets the session ID from a cookie.
 * @returns The session ID.
 */
export async function getSessionId() {
  const cookieStore = await cookies();
  return cookieStore.get('session_id')?.value;
}

/**
 * Deletes the session ID from a cookie.
 */
export async function deleteSessionId() {
  const cookieStore = await cookies();
  cookieStore.delete('session_id');
}
