/**
 * The homepage's live counter: minutes of calls Hyper agents have handled.
 *
 * Every page is a public claim, so this must be the real figure from the
 * Hyper app, never an estimate made up for the page. The counter starts at
 * `total` (counted at `asOf`) and climbs at `perDay`, the recent daily
 * average, so it keeps going up between updates. Refresh both from the app
 * now and then so the count stays true.
 *
 * Until the owner sends the figures it is null: production then leaves the
 * counter out, and development shows a labeled sample so the design can be
 * reviewed.
 */
export type LiveMinutes = {
  /** Total call minutes handled, counted at `asOf`. */
  total: number;
  /** When `total` was counted (ISO date-time). */
  asOf: string;
  /** Minutes handled per day, on average lately. */
  perDay: number;
};

export const LIVE_MINUTES: LiveMinutes | null = null;

/** For development only, clearly labeled on the page. Never shipped. */
export const SAMPLE_MINUTES: LiveMinutes = {
  total: 1_250_000,
  asOf: "2026-10-10T00:00:00Z",
  perDay: 9_000,
};

/** The count right now: `total` plus what `perDay` adds since `asOf`. */
export function minutesAt(stats: LiveMinutes, now: number) {
  const days = (now - Date.parse(stats.asOf)) / 86_400_000;
  return Math.floor(stats.total + Math.max(0, days) * stats.perDay);
}
