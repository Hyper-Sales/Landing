/**
 * Choices shown in the affiliate and partner forms. The form UI, the
 * server validation and the notification email all read these lists, so
 * a choice cannot exist in one place and be rejected in another.
 *
 * Each choice's label is in messages/<locale>/Programs.json (`form.channels`
 * and `form.partnerTypes`); the email to the team uses the English ones.
 */

export type Option = { value: string; label: string };

/** The choices with their labels in one language. */
export const withLabels = <T extends string>(
  values: readonly T[],
  labels: Record<T, string>,
): Option[] => values.map((value) => ({ value, label: labels[value] }));

export const PROMOTION_CHANNELS = [
  "youtube",
  "blog",
  "newsletter",
  "social",
  "podcast",
  "community",
  "network",
] as const;

export const PARTNER_TYPES = [
  "agency",
  "consultancy",
  "call-center",
  "reseller",
  "integrator",
  "other",
] as const;

type Values<T extends readonly string[]> = [T[number], ...T[number][]];

/** A list of choices, typed for z.enum(). */
export function valuesOf<const T extends readonly string[]>(values: T) {
  return [...values] as unknown as Values<T>;
}
