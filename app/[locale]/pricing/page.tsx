"use client";
import Footer from "@/components/Footer";
import { PricingCards } from "@/components/pricing/PricingCards";
import { PricingHeader } from "@/components/pricing/PricingHeader";

export default function PricingPage() {
  return (
    <main>
      <div className="page-width mx-auto flex min-h-screen max-w-7xl flex-col bg-white px-3 pt-24 pb-16 font-sans text-gray-900 md:px-6 md:pt-36 lg:px-8">
        {/* Header Section */}
        <div className="mb-8 flex flex-col items-center justify-center gap-6 md:mb-[40px] md:flex-row md:items-start">
          <PricingHeader />
          {/* <BillingToggle billingCycle={billingCycle} setBillingCycle={setBillingCycle} /> */}
        </div>

        {/* Pricing Cards */}
        <PricingCards />
      </div>
      <Footer />
    </main>
  );
}
