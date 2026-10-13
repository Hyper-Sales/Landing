/**
 * Hidden inputs used for spam checks. Shared by the client forms and the
 * server actions; kept out of actions.ts because a "use server" module
 * may only export async functions.
 */
export const HONEYPOT_FIELD = "homepage";
export const STARTED_AT_FIELD = "startedAt";
