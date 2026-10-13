import { useTranslations } from "next-intl";

import { PricingCard } from "./PricingCard";

export type PricingPlan = {
  name: string;
  price: string;
  description: string;
  features: string[];
  buttonText: string;
  popular?: boolean;
  isContact?: boolean;
  variant?: "basic" | "primary" | "enterprise";
};

// Each plan's name, price, description, features and button are in
// messages/<locale>/Pricing.json.
const PLANS: Pick<PricingPlan, "popular" | "isContact" | "variant">[] = [
  { variant: "basic" },
  { popular: true, variant: "primary" },
  { isContact: true, variant: "enterprise" },
];
const PLAN_IDS = ["basic", "advanced", "custom"] as const;

export function PricingCards() {
  const t = useTranslations("Pricing");
  const plans: PricingPlan[] = PLANS.map((plan, i) => {
    const id = PLAN_IDS[i];
    return {
      ...plan,
      name: t(`plans.${id}.name`),
      price: t(`plans.${id}.price`),
      description: t(`plans.${id}.description`),
      features: t.raw(`plans.${id}.features`),
      buttonText: t(`plans.${id}.button`),
    };
  });
  return (
    <div className="mx-auto mt-8 flex w-full max-w-6xl flex-col items-stretch justify-center gap-[24px] lg:flex-row">
      {plans.map((plan, index) => {
        return (
          <PricingCard
            key={index}
            title={plan.name}
            price={plan.price}
            period={plan.isContact ? undefined : t("period")}
            description={plan.description}
            features={plan.features}
            ctaText={plan.buttonText}
            ctaVariant={plan.popular ? "filled" : "outline"}
            variant={plan.variant}
          />
        );
      })}
    </div>
  );
}
