import { clientEnv } from "@/lib/env";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Read the terms of service for ${clientEnv.NEXT_PUBLIC_PROJECT_NAME}.`,
  openGraph: {
    title: "Terms of Service",
    description: `Read the terms of service for ${clientEnv.NEXT_PUBLIC_PROJECT_NAME}.`,
    url: `${clientEnv.NEXT_PUBLIC_URL}/terms-of-service`,
  },
};

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
