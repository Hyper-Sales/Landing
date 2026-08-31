import { clientEnv } from "@/lib/env";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with the ${clientEnv.NEXT_PUBLIC_PROJECT_NAME} team. We'll respond within 24 hours. Reach out for demos, partnerships, or any questions about our AI voice agents.`,
  openGraph: {
    title: "Contact Us",
    description: `Get in touch with the ${clientEnv.NEXT_PUBLIC_PROJECT_NAME} team. We'll respond within 24 hours.`,
    url: `${clientEnv.NEXT_PUBLIC_URL}/contact-us`,
  },
};

export default function ContactUsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
