import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the Hyper Sales team. We'll respond within 24 hours. Reach out for demos, partnerships, or any questions about our AI voice agents.",
  openGraph: {
    title: "Contact Us | Hyper Sales",
    description:
      "Get in touch with the Hyper Sales team. We'll respond within 24 hours.",
    url: "https://www.hyper-sales.com/contact-us",
  },
};

export default function ContactUsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
