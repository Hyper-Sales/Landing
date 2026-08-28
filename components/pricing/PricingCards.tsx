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

const plans: PricingPlan[] = [
  {
    name: "Basic",
    price: "$999",
    description: "Perfect for small businesses getting started with AI",
    features: [
      "10,000 min/month (~333 calls)",
      "$0.10 / extra minute",
      "Human-like voice models",
      "Basic CRM integration",
      "Basic integrations",
      "Standard analytics",
      "Email & chat support",
    ],
    buttonText: "Get Started",
    variant: "basic",
  },
  {
    name: "Advanced",
    price: "$3,000",
    description: "Ideal for growing businesses with advanced needs",
    features: [
      "60,000 min/month (~2,000 calls)",
      "$0.05 / extra minute",
      "Full CRM integration & automation",
      "Advanced real-time analytics",
      "Advanced integrations",
      "Priority phone & chat support",
    ],
    buttonText: "Choose Advanced",
    popular: true,
    variant: "primary",
  },
  {
    name: "Custom",
    price: "Contact Us",
    description: "Enterprise solution tailored to your business",
    features: [
      "Everything in Advanced plus:",
      "Custom AI model training",
      "Dedicated account manager",
      "Enterprise-grade security",
      "Custom integrations",
    ],
    buttonText: "Contact Sales",
    isContact: true,
    variant: "enterprise",
  },
];

export function PricingCards() {
  return (
    <div className="mx-auto mt-8 flex w-full max-w-6xl flex-col items-stretch justify-center gap-[24px] lg:flex-row">
      {plans.map((plan, index) => {
        return (
          <PricingCard
            key={index}
            title={plan.name}
            price={plan.price}
            period={plan.price !== "Contact Us" ? " / monthly" : undefined}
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
