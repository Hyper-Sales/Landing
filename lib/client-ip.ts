import { NextRequest } from "next/server";

/**
 * The visitor's IP, forwarded to the API so it can rate limit the visitor
 * instead of this server. On Vercel `x-real-ip` is set by the platform (a
 * client-supplied value is overwritten), so it is safe to trust.
 */
export function getClientIp(req: NextRequest): string | undefined {
  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || undefined;
}
