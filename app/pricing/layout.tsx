import { clientEnv } from "@/lib/env";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing",
  description: `Explore ${clientEnv.NEXT_PUBLIC_PROJECT_NAME} pricing plans. Find the right plan for your business — from startups to enterprise. Start building AI voice agents today.`,
  openGraph: {
    title: "Pricing",
    description: `Explore ${clientEnv.NEXT_PUBLIC_PROJECT_NAME} pricing plans. Find the right plan for your business — from startups to enterprise.`,
    url: `${clientEnv.NEXT_PUBLIC_URL}/pricing`,
  },
};

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
