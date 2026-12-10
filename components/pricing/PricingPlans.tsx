"use client";

import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { type ReactNode } from "react";

import { Link } from "@/i18n/navigation";
import { clientEnv } from "@/lib/env";
import { PLANS, count, isPriced, money, type Plan } from "@/lib/pricing";
import { cn } from "@/lib/utils";

// The buttons step up with the plan: outlined, the brand blue, navy.
const BUTTONS: Record<Plan["slug"], string> = {
  starter:
    "border border-[#cfd8ea] bg-white text-[#0b1033] hover:border-[#1447e6] hover:text-[#1447e6]",
  basic:
    "border border-[#cfd8ea] bg-white text-[#0b1033] hover:border-[#1447e6] hover:text-[#1447e6]",
  advanced: "bg-[#1447e6] text-white hover:bg-[#0f3bc4]",
  custom: "bg-[#0b1033] text-white hover:bg-[#1b2559]",
};

const PRICE = "text-[40px] leading-[1.1] font-medium tracking-[-0.03em]";
const SOFT = "text-sm text-stone-500";

/**
 * One plan, laid out like the App's PlanCard: the door and minutes, the
 * name and description, the price, then a panel with the features, the
 * button and the free-trial line.
 */
function PlanCard({ plan }: { plan: Plan }) {
  const t = useTranslations("Pricing");
  const name = t(`plans.${plan.slug}.name`);
  const features: string[] = t.raw(`plans.${plan.slug}.features`);
  const priced = isPriced(plan);
  const trialDays = priced ? plan.trial_days : null;
  const button = cn(
    "flex h-11 w-full items-center justify-center rounded-full px-3 text-center text-[15px] leading-tight font-medium no-underline transition-colors",
    BUTTONS[plan.slug],
  );

  let pricing: ReactNode;
  let action: ReactNode;
  if (priced) {
    pricing = (
      <>
        {/* A price reads left to right in Hebrew too. */}
        <span dir="ltr" className={PRICE}>
          {money(plan.price_cents, plan.currency, 0)}
        </span>
        <span className={SOFT}>{t("perMonth")}</span>
        <span dir="ltr" className={cn("ms-auto", SOFT)}>
          {t("overage", {
            price: money(plan.overage_rate_cents, plan.currency),
          })}
        </span>
      </>
    );
    action = (
      <a href={`${clientEnv.NEXT_PUBLIC_APP_URL}/signup`} className={button}>
        {trialDays ? t("startFree") : t("choose", { name })}
      </a>
    );
  } else {
    pricing = (
      <>
        <span className={PRICE}>{t("plans.custom.price")}</span>
        <span className={cn("ms-auto", SOFT)}>{t("plans.custom.note")}</span>
      </>
    );
    action = (
      <Link href="/contact-us" className={button}>
        {t("plans.custom.button")}
      </Link>
    );
  }

  return (
    <li
      className={cn(
        "relative flex flex-col gap-4 rounded-[20px] border bg-white p-4",
        // The popular plan has a blue outline with a soft ring.
        priced && plan.popular
          ? "border-[#1447e6] shadow-[0_0_0_4px_rgba(20,71,230,0.12)]"
          : "border-[#dfe6f3]",
      )}
    >
      <div className="flex h-10 items-center justify-between px-2">
        <Image
          src={`/images/pricing/light/door-${plan.slug}.svg`}
          alt=""
          width={37}
          height={37}
          className="-translate-y-0.5"
        />
        {priced && (
          <span
            dir="ltr"
            className="rounded-full border border-[#c9d9ff] bg-[#eaf1ff] px-3 py-0.5 text-sm text-[#1447e6]"
          >
            {t("minutes", { minutes: count(plan.included_minutes) })}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1 px-2">
        <h2 className="text-2xl leading-[1.25] font-medium tracking-[-0.02em]">
          {name}
        </h2>
        {/* Room for the longest wrap, so the prices stay level. */}
        <p className="min-h-10 text-sm leading-5 text-stone-600">
          {t(`plans.${plan.slug}.description`)}
        </p>
      </div>

      <div className="flex items-baseline gap-1.5 px-2">{pricing}</div>

      <div className="flex grow flex-col gap-4 rounded-[12px] border border-[#e6ebf5] bg-[#f7f9fd] p-4">
        {plan.includes && (
          <p className="text-sm leading-5 font-medium">
            {t("includesPlan", { name: t(`plans.${plan.includes}.name`) })}
          </p>
        )}
        <ul className="flex grow flex-col gap-4 text-sm leading-5 text-[#2a3350]">
          {features.map((feature) => (
            <li key={feature} className="flex items-center gap-4">
              <Check
                aria-hidden
                strokeWidth={1.75}
                className="size-4 shrink-0 text-[#1447e6]"
              />
              {feature}
            </li>
          ))}
        </ul>
        <div>
          {action}
          {/* An empty line on cards without a trial keeps the buttons level. */}
          <p
            aria-hidden={!trialDays}
            className="mt-2.5 text-center text-xs leading-4 text-stone-500"
          >
            {trialDays ? t("trial", { days: trialDays }) : " "}
          </p>
        </div>
      </div>
    </li>
  );
}

/** The plan cards, from lib/pricing.ts and messages/<locale>/Pricing.json. */
export function PricingPlans() {
  return (
    <ul className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 xl:grid-cols-4">
      {PLANS.map((plan) => (
        <PlanCard key={plan.slug} plan={plan} />
      ))}
    </ul>
  );
}
