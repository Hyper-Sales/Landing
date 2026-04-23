"use client";
import Footer from "@/components/Footer";
import { PricingCards } from "@/components/pricing/PricingCards";
import { PricingHeader } from "@/components/pricing/PricingHeader";

export default function PricingPage() {
	return (
		<main>
			<div className="flex flex-col font-sans page-width pb-16 pt-24 md:pt-36 px-3 md:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen bg-white text-gray-900">
				{/* Header Section */}
				<div className="flex flex-col md:flex-row justify-center items-center md:items-start mb-8 md:mb-[40px] gap-6">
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
