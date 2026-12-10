"use client";

import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { type ReactNode } from "react";

import { Odometer } from "@/components/home/Odometer";
import { Link } from "@/i18n/navigation";
import { clientEnv } from "@/lib/env";
import {
  PLANS,
  TRIAL_DAYS,
  cents,
  count,
  isPriced,
  type Plan,
} from "@/lib/pricing";
import { cn } from "@/lib/utils";

// Attio's buttons step up with the plan: outlined, its blue, black. Ours
// are Hyper's pills: outlined, the brand blue, navy.
const BUTTONS: Record<Plan["id"], string> = {
  starter:
    "border border-[#cfd8ea] bg-white text-[#0b1033] hover:border-[#1447e6] hover:text-[#1447e6]",
  basic:
    "border border-[#cfd8ea] bg-white text-[#0b1033] hover:border-[#1447e6] hover:text-[#1447e6]",
  advanced: "bg-[#1447e6] text-white hover:bg-[#0f3bc4]",
  custom: "bg-[#0b1033] text-white hover:bg-[#1b2559]",
};

const PRICE =
  "text-[44px] leading-[1.1] font-medium tracking-[-0.035em] xl:text-[40px]";

/** The light in each doorway: pale at the top, Hyper's sky at the floor. */
function DoorLight({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#dbe8ff" />
        <stop offset="1" stopColor="#9cc3ff" />
      </linearGradient>
    </defs>
  );
}

const SPILL = { fill: "#9cc3ff", fillOpacity: 0.45, stroke: "none" } as const;
const LEAF = { fill: "#ffffff", fillOpacity: 0.9 } as const;

/**
 * Each plan's door, growing with the plan (owner's design, 2026-12-04):
 * Starter is a pair of saloon half doors, Basic a small door, Advanced a
 * taller door under a half-round glass fanlight, opened wider, and Custom
 * a castle's arched double door, wide open. Every door lets out more
 * light than the one before. All are drawn on one 40 px floor line, so
 * the doors grow from the same ground.
 */
const DOORS: Record<Plan["id"], (light: string) => ReactNode> = {
  // Saloon doors: two louvred half leaves between two posts, the light
  // showing above and under them.
  starter: (light) => (
    <>
      <rect
        x={13}
        y={16}
        width={14}
        height={20}
        fill={`url(#${light})`}
        fillOpacity={0.6}
        stroke="none"
      />
      <path d="M13 36V16M27 36V16" />
      <path d="M13.5 20Q17 20 19.6 22.5V32H13.5Z" {...LEAF} />
      <path d="M26.5 20Q23 20 20.4 22.5V32H26.5Z" {...LEAF} />
      <path
        d="M14.3 25H18.8M14.3 27.5H18.8M14.3 30H18.8M21.2 25H25.7M21.2 27.5H25.7M21.2 30H25.7"
        strokeOpacity={0.55}
      />
      <path d="M15 36H25L26 38H14Z" {...SPILL} />
    </>
  ),
  // A small door, swung open a little on its hinge at the left.
  basic: (light) => (
    <>
      <rect
        x={22}
        y={12}
        width={5}
        height={24}
        fill={`url(#${light})`}
        stroke="none"
      />
      <path d="M22 36H27L30 39H20.5Z" {...SPILL} />
      <path d="M13 36V12H27V36" />
      <path d="M13 12L22 13.4V34.6L13 36Z" {...LEAF} />
      <circle cx={20.3} cy={24} r={0.9} fill="#1447e6" stroke="none" />
    </>
  ),
  // A taller door under a half-round glass fanlight, swung open wider
  // than Basic's, the fanlight lit along with the doorway.
  advanced: (light) => (
    <>
      <path d="M11 15A9 9 0 0 1 29 15Z" fill={`url(#${light})`} stroke="none" />
      <rect
        x={17}
        y={15}
        width={12}
        height={21}
        fill={`url(#${light})`}
        stroke="none"
      />
      <path d="M17 36H29L33.5 39.5H14.5Z" {...SPILL} />
      <path d="M11 36V15A9 9 0 0 1 29 15V36M11 15H29" />
      <path
        d="M17.5 15A2.5 2.5 0 0 1 22.5 15M20 12.5V6M18.2 13.2L13.6 8.6M21.8 13.2L26.4 8.6"
        strokeOpacity={0.55}
      />
      <path d="M11 15L17 16.8V34.2L11 36Z" {...LEAF} />
      <circle cx={15.6} cy={25.5} r={0.9} fill="#1447e6" stroke="none" />
    </>
  ),
  // A castle's double door under a stone arch, with iron straps and ring
  // knockers, both leaves swung wide open: the most light of all.
  custom: (light) => (
    <>
      <path
        d="M8 36V17A12 12 0 0 1 32 17V36Z"
        fill={`url(#${light})`}
        stroke="none"
      />
      <path d="M13.5 36H26.5L33 39.5H7Z" {...SPILL} />
      <path d="M5 36V17A15 15 0 0 1 35 17V36" />
      <path d="M8 36V17A12 12 0 0 1 32 17V36" />
      <path
        d="M20 2V5M9.4 6.4L11.5 8.5M30.6 6.4L28.5 8.5M5 17H8M32 17H35"
        strokeOpacity={0.55}
      />
      <path d="M8 36V17Q9 9.5 13.5 8.5V34.6Z" {...LEAF} />
      <path d="M32 36V17Q31 9.5 26.5 8.5V34.6Z" {...LEAF} />
      <path
        d="M8 14.5L13.5 13.6M26.5 13.6L32 14.5M8 30L13.5 29.4M26.5 29.4L32 30"
        strokeOpacity={0.55}
      />
      <circle cx={11.8} cy={22} r={1} />
      <circle cx={28.2} cy={22} r={1} />
    </>
  ),
};

/**
 * A plan's mark: Hyper's door (the logo's own story: the door opens and the
 * light comes out), bigger for each plan up. Our own line drawing, in Hyper
 * blue; it never mirrors.
 */
function PlanDoor({ id }: { id: Plan["id"] }) {
  const light = `door-light-${id}`;
  return (
    <svg
      viewBox="0 0 40 40"
      direction="ltr"
      aria-hidden
      className="size-10 shrink-0 overflow-visible"
      fill="none"
      stroke="#1447e6"
      strokeWidth={1.25}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <DoorLight id={light} />
      <path d="M3 36H37" strokeOpacity={0.35} />
      {DOORS[id](light)}
    </svg>
  );
}

function PlanCard({ plan }: { plan: Plan }) {
  const t = useTranslations("Pricing");
  const features: string[] = t.raw(`plans.${plan.id}.features`);
  const popular = isPriced(plan) && plan.popular;
  const button = cn(
    "mt-6 flex h-11 w-full items-center justify-center rounded-full px-3 text-center text-[15px] leading-tight font-medium no-underline transition-colors",
    BUTTONS[plan.id],
  );

  return (
    <li
      className={cn(
        "relative flex flex-col rounded-[20px] border bg-white p-6",
        // Attio's popular plan has a blue outline with a soft ring.
        popular
          ? "border-[#1447e6] shadow-[0_0_0_4px_rgba(20,71,230,0.12)]"
          : "border-[#dfe6f3]",
      )}
    >
      {/* A set height, so the popular label doesn't push its card's lines
          a pixel lower than its neighbours'. */}
      <PlanDoor id={plan.id} />
      <div className="mt-4 flex h-7 items-center gap-2.5">
        <h2 className="text-xl leading-[1.25] font-medium tracking-[-0.02em]">
          {t(`plans.${plan.id}.name`)}
        </h2>
        {popular && (
          <span className="ms-auto rounded-md border border-[#c9d9ff] bg-[#eaf1ff] px-2 py-0.5 text-xs leading-5 font-medium whitespace-nowrap text-[#1447e6]">
            {t("popular")}
          </span>
        )}
      </div>
      {/* Lines keep room for their longest wrap, so the three cards' prices
          and buttons stay level. */}
      <p className="mt-3 min-h-10 text-sm leading-5 text-stone-600 xl:min-h-[60px]">
        {t(`plans.${plan.id}.description`)}
      </p>

      {isPriced(plan) ? (
        <>
          <p className="mt-5 flex items-baseline gap-1.5">
            {/* A price reads left to right in Hebrew too. */}
            <span dir="ltr" className={cn("inline-flex", PRICE)}>
              $
              <Odometer value={plan.monthly} duration={600} plain />
            </span>
            <span className="text-sm font-medium text-stone-500">
              {t("perMonth")}
            </span>
          </p>
          <p className="mt-2 text-sm leading-5 font-medium">
            {t("minutesMonthly", { minutes: count(plan.minutes) })}
          </p>
          <p className="min-h-10 text-sm leading-5 text-stone-600">
            {plan.extraMinute === null
              ? t("noExtra")
              : t("extraMinute", { price: cents(plan.extraMinute) })}
          </p>
          <a
            href={`${clientEnv.NEXT_PUBLIC_APP_URL}/signup`}
            className={button}
          >
            {t(`plans.${plan.id}.button`)}
          </a>
          {plan.trial ? (
            <p className="mt-2.5 text-center text-xs leading-4 text-stone-500">
              {t("trial", { days: TRIAL_DAYS })}
            </p>
          ) : (
            // Starter has no free week; the space keeps the cards level.
            <p aria-hidden className="mt-2.5 text-xs leading-4">
              &nbsp;
            </p>
          )}
        </>
      ) : (
        <>
          <p className={cn("mt-5", PRICE)}>{t("plans.custom.price")}</p>
          <p className="mt-2 text-sm leading-5 font-medium">
            {t("plans.custom.note")}
          </p>
          <p aria-hidden className="min-h-10 text-sm leading-5">
            &nbsp;
          </p>
          <Link href="/contact-us" className={button}>
            {t("plans.custom.button")}
          </Link>
          {/* Level with the free-week line under Basic's and Advanced's buttons. */}
          <p aria-hidden className="mt-2.5 text-xs leading-4">
            &nbsp;
          </p>
        </>
      )}

      {/* The rule runs edge to edge, as on Attio's cards. */}
      <div className="-mx-6 mt-6 grow border-t border-[#e6ebf5] px-6 pt-5">
        {(plan.id === "advanced" || plan.id === "custom") && (
          <p className="mb-3 text-sm leading-5 font-medium">
            {t(`plans.${plan.id}.includes`)}
          </p>
        )}
        <ul className="flex flex-col gap-2.5 text-sm leading-5 text-[#2a3350]">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <Check
                aria-hidden
                strokeWidth={1.75}
                className="mt-0.5 size-4 shrink-0 text-[#1447e6]"
              />
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

/**
 * The plan cards, at their monthly prices (the only billing since
 * 2026-12-09; the owner removed the annual option and its switch). The
 * cards follow attio.com/pricing (owner's pick, 2026-11-13): white, a mark
 * and the name, the price, the button, then the list under a rule, with a
 * blue outline on the popular plan.
 */
export function PricingPlans() {
  return (
    <ul className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 xl:grid-cols-4">
      {PLANS.map((plan) => (
        <PlanCard key={plan.id} plan={plan} />
      ))}
    </ul>
  );
}
