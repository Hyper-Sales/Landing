// The plans /pricing shows: the cards, the FAQ's answers and the search
// description are all worked out from here. The numbers mirror the App's
// `public.subscription_plans` rows field for field (by slug); keep them in
// sync with the database. The words are in messages/<locale>/Pricing.json
// under plans.<slug>.

/**
 * Unused minutes move to the next month until the
 * balance reaches this many times the plan's minutes.
 */
export const ROLLOVER_CAP = 2;

export type PricedPlan = {
  slug: "starter" | "basic" | "advanced";
  price_cents: number;
  currency: string;
  billing_period: "month";
  included_minutes: number;
  overage_rate_cents: number;
  trial_days: number | null;
  /** Slug of the plan whose features this one builds on. */
  includes: PricedPlan["slug"] | null;
  popular?: boolean;
};

/** Priced on a call with sales; not in the database. */
type QuotedPlan = { slug: "custom"; includes: PricedPlan["slug"] };

export type Plan = PricedPlan | QuotedPlan;

export const PLANS: Plan[] = [
  {
    slug: "starter",
    price_cents: 9900,
    currency: "USD",
    billing_period: "month",
    included_minutes: 250,
    overage_rate_cents: 50,
    trial_days: null,
    includes: null,
  },
  {
    slug: "basic",
    price_cents: 99900,
    currency: "USD",
    billing_period: "month",
    included_minutes: 5000,
    overage_rate_cents: 25,
    trial_days: null,
    includes: "starter",
  },
  {
    slug: "advanced",
    price_cents: 299900,
    currency: "USD",
    billing_period: "month",
    included_minutes: 15000,
    overage_rate_cents: 20,
    trial_days: null,
    includes: "basic",
    popular: true,
  },
  { slug: "custom", includes: "advanced" },
];

export const isPriced = (plan: Plan): plan is PricedPlan =>
  "price_cents" in plan;

// Prices and counts read the same in every language: "$2,999", "10,000".
export const count = (value: number) => value.toLocaleString("en-US");
export const money = (
  cents: number,
  currency = "USD",
  fractionDigits?: number,
) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: fractionDigits,
  }).format(cents / 100);

/**
 * The numbers the page's sentences quote, by name: `basicExtra`,
 * `advancedMinutes`… A message takes the ones it needs.
 */
export function pricingFigures(): Record<string, string> {
  const figures: Record<string, string> = { rollover: String(ROLLOVER_CAP) };
  for (const plan of PLANS) {
    if (!isPriced(plan)) continue;
    figures[`${plan.slug}Monthly`] = money(plan.price_cents, plan.currency, 0);
    figures[`${plan.slug}Minutes`] = count(plan.included_minutes);
    figures[`${plan.slug}Extra`] = money(
      plan.overage_rate_cents,
      plan.currency,
    );
    if (plan.trial_days) figures.trialDays = String(plan.trial_days);
  }
  return figures;
}
