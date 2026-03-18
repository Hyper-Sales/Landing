import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Explore Hyper Sales pricing plans. Find the right plan for your business — from startups to enterprise. Start building AI voice agents today.",
  openGraph: {
    title: "Pricing | Hyper Sales",
    description:
      "Explore Hyper Sales pricing plans. Find the right plan for your business — from startups to enterprise.",
    url: "https://www.hyper-sales.com/pricing",
  },
};

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
