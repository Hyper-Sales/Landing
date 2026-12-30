import { ArrowRight } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";

import { CustomAccordion } from "@/components/CustomAccordion";
import Footer from "@/components/Footer";
import { RolloverArt, SeatsArt } from "@/components/pricing/PricingArt";
import { PricingPlans } from "@/components/pricing/PricingPlans";
import { Link } from "@/i18n/navigation";
import { toLocale } from "@/i18n/routing";
import { pricingFigures } from "@/lib/pricing";
import { cn } from "@/lib/utils";

/**
 * /pricing, after getswan.com/pricing in Hyper's blues (owner's ask,
 * 2026-11-12): the plan cards, how the pricing works and the questions.
 * The owner removed the closing block ("Build your agent in
 * under an hour"), so the page ends on the questions. The numbers are in
 * lib/pricing.ts and the words in messages/<locale>/Pricing.json.
 *
 * Since 2026-11-13 (owner's asks): the cards follow attio.com/pricing, and
 * under them a line sends people to Mika's live demo to ask her for a
 * discount. Since 2026-12-09 plans are billed monthly only: the owner
 * removed the Annually / Monthly switch, the annual card and band, and the
 * annual discount. Since 2026-12-30 no plan has a free trial (the
 * database has none): the "Free week" card and the trial question are gone.
 */

const H2 =
  "text-4xl leading-[1.08] font-medium tracking-[-0.035em] md:text-[52px]";

// Swan's cards here are white, orange and lilac on black; Hyper's are
// white and a pale sky on navy (the brand-blue trial card is gone).
const HOW = [
  {
    id: "monthly",
    Art: RolloverArt,
    card: "bg-white text-[#0b1033]",
    soft: "text-stone-600",
  },
  {
    id: "seats",
    Art: SeatsArt,
    card: "bg-[#bcdcff] text-[#0b1033]",
    soft: "text-[#0b1033]/70",
  },
] as const;

const FAQ_IDS = [
  "minutes",
  "extra",
  "rollover",
  "seats",
  "change",
] as const;

const br = () => <br className="hidden sm:block" />;

type Props = { params: Promise<{ locale: string }> };

export default async function PricingPage({ params }: Props) {
  setRequestLocale(toLocale((await params).locale));
  const t = await getTranslations("Pricing");
  const figures = pricingFigures();
  const faqs = FAQ_IDS.map((id) => ({
    id,
    question: t(`faq.items.${id}.question`),
    answer: t(`faq.items.${id}.answer`, figures),
  }));

  return (
    <>
      <main className="bg-white font-sans text-[#0b1033]">
        {/* The plans */}
        {/* The blue at the top is strong enough to notice (owner's ask). */}
        <section className="bg-[#f2f5fb] bg-[radial-gradient(90%_640px_at_50%_-60px,#9ebdff_0%,#c8dbff_42%,rgba(242,245,251,0)_100%)]">
          <div className="page-width pt-32 pb-16 md:pt-44 md:pb-24">
            <div className="mx-auto max-w-4xl text-center">
              <h1 className="text-[40px] leading-none font-medium tracking-[-0.045em] text-balance sm:text-7xl lg:text-[92px]">
                {t.rich("hero.title", { br })}
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-lg text-stone-600 md:text-xl">
                {t("hero.body")}
              </p>
            </div>
            <PricingPlans />

            {/* The owner's Easter egg: ask Mika, on her live demo, for a
                discount, and she can send a coupon. */}
            <div className="mx-auto mt-4 flex max-w-3xl flex-col items-center gap-4 rounded-[20px] border border-[#dfe6f3] bg-white p-5 text-center sm:flex-row sm:text-start">
              <span className="relative size-14 shrink-0 overflow-hidden rounded-full bg-stone-200">
                <Image
                  src="/videos/agents/mika.webp"
                  alt=""
                  fill
                  sizes="56px"
                  className="object-cover object-top"
                />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-lg leading-6 font-medium tracking-[-0.02em]">
                  {t("discount.title")}
                </p>
                <p className="mt-1 text-[15px] leading-5 text-stone-600">
                  {t("discount.body")}
                </p>
              </div>
              <Link
                href="/use-cases/lead-qualification#live-demo"
                className="group inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-[#0b1033] px-5 text-[15px] font-medium text-white no-underline transition-colors hover:bg-[#1b2559]"
              >
                {t("discount.button")}
                <ArrowRight
                  aria-hidden
                  className="size-4 transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </section>

        {/* How pricing works */}
        <section className="bg-[#0b1033] text-white">
          <div className="page-width py-20 md:py-32">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
              <h2 className={H2}>{t("how.title")}</h2>
              <p className="max-w-[420px] text-white/60">{t("how.body")}</p>
            </div>
            <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:gap-6">
              {HOW.map(({ id, Art, card, soft }) => (
                <li
                  key={id}
                  className={cn(
                    "flex flex-col rounded-[20px] p-7 md:p-5 lg:p-9",
                    card,
                  )}
                >
                  <div className="flex h-[110px] items-end lg:h-[140px]">
                    <Art />
                  </div>
                  <div className="mt-10 flex flex-col gap-2.5 lg:mt-16">
                    <p className={cn("text-[15px] font-medium", soft)}>
                      {t(`how.${id}.label`)}
                    </p>
                    <h3 className="text-[26px] leading-[1.15] font-medium tracking-[-0.03em] md:text-2xl lg:text-[32px]">
                      {t(`how.${id}.title`, figures)}
                    </h3>
                    <p className={soft}>{t(`how.${id}.body`)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Questions */}
        <section className="page-width grid gap-10 py-20 md:py-32 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-16">
          <div>
            <h2 className={H2}>{t.rich("faq.title", { br })}</h2>
            <p className="mt-6 max-w-xs text-stone-600">{t("faq.body")}</p>
            <Link
              href="/contact-us"
              className="group mt-6 inline-flex items-center gap-2 py-2 font-semibold text-[#0b1033] no-underline"
            >
              {t("faq.link")}
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
          <CustomAccordion
            items={faqs}
            className="space-y-0 border-t border-stone-200"
            itemClassName="rounded-none border-b border-stone-200 bg-transparent px-0 sm:px-0 md:px-0"
            triggerClassName="py-6 text-lg font-medium tracking-[-0.016em] text-[#0b1033] sm:text-[19px] md:text-[19px]"
            contentClassName="max-w-2xl pb-6 text-base text-stone-600 sm:text-base"
          />
        </section>
      </main>
      <Footer />
    </>
  );
}
