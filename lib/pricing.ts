// The plans' numbers, set by the owner (2026-11-12; Starter and the free
// week added 2026-12-04). Everything /pricing
// shows is worked out from here: the cards, the FAQ's answers and the
// search description. The words are in messages/<locale>/Pricing.json.
// Plans are billed monthly only: the annual option and its discount were
// removed on 2026-12-09 (owner's ask).

/**
 * Unused minutes move to the next month until the
 * balance reaches this many times the plan's minutes.
 */
export const ROLLOVER_CAP = 2;

/** Basic and Advanced start free for this many days (a card is needed).
 *  Starter has no free week (owner's call, 2026-12-09). */
export const TRIAL_DAYS = 7;

type PricedPlan = {
  id: "starter" | "basic" | "advanced";
  /** Dollars a month when paid month by month. */
  monthly: number;
  /** Call minutes that come with each month. */
  minutes: number;
  /** Dollars for each minute past the plan's; null: the plan has no
   *  extra minutes, so it stops at its own (upgrade for more). */
  extraMinute: number | null;
  /** Starts with TRIAL_DAYS free. */
  trial: boolean;
  popular?: boolean;
};

/** Priced on a call with sales. */
type QuotedPlan = { id: "custom" };

export type Plan = PricedPlan | QuotedPlan;

export const PLANS: Plan[] = [
  {
    id: "starter",
    monthly: 100,
    minutes: 100,
    extraMinute: null,
    trial: false,
  },
  { id: "basic", monthly: 999, minutes: 5_000, extraMinute: 0.2, trial: true },
  {
    id: "advanced",
    monthly: 3000,
    minutes: 30_000,
    extraMinute: 0.1,
    trial: true,
    popular: true,
  },
  { id: "custom" },
];

export const isPriced = (plan: Plan): plan is PricedPlan => "monthly" in plan;

// Prices and counts read the same in every language: "$3,000", "10,000".
export const count = (value: number) => value.toLocaleString("en-US");
export const dollars = (value: number) => `$${count(value)}`;
export const cents = (value: number) => `$${value.toFixed(2)}`;

/**
 * The numbers the page's sentences quote, by name: `basicExtra`,
 * `advancedMinutes`… A message takes the ones it needs.
 */
export function pricingFigures(): Record<string, string> {
  const figures: Record<string, string> = {
    rollover: String(ROLLOVER_CAP),
    trialDays: String(TRIAL_DAYS),
  };
  for (const plan of PLANS) {
    if (!isPriced(plan)) continue;
    figures[`${plan.id}Monthly`] = dollars(plan.monthly);
    figures[`${plan.id}Minutes`] = count(plan.minutes);
    if (plan.extraMinute !== null)
      figures[`${plan.id}Extra`] = cents(plan.extraMinute);
  }
  return figures;
}
