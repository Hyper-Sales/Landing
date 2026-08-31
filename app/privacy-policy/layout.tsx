import { clientEnv } from "@/lib/env";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Learn about ${clientEnv.NEXT_PUBLIC_PROJECT_NAME} privacy policy. Understand how we collect, use, and protect your data. Secure AI voice platform for businesses.`,
  openGraph: {
    title: "Privacy Policy",
    description: `Learn about ${clientEnv.NEXT_PUBLIC_PROJECT_NAME} privacy policy. Understand how we collect, use, and protect your data.`,
    url: `${clientEnv.NEXT_PUBLIC_URL}/privacy-policy`,
  },
};

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
