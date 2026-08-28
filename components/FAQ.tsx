"use client";

import Link from "next/link";

import { SectionDescription } from "./SectionDescription";
import { SectionHeading } from "./SectionHeading";
import {
  type AccordionItem,
  CustomAccordion,
} from "@/components/CustomAccordion";

const faqs: AccordionItem[] = [
  {
    id: "ai-voice-demo",
    question: "Can I hear the AI voice before signing up?",
    answer:
      "Yes — try it right now. Call our live demo agent directly from this page and experience exactly what your customers will hear. No sign up, no credit card, no sales call.",
  },
  {
    id: "inbound-outbound",
    question: "Can the agent handle both inbound and outbound calls?",
    answer:
      "Yes. Your agent can answer incoming calls from leads and customers, and proactively call leads on your behalf — qualifying them, answering questions, and booking meetings automatically.",
  },
  {
    id: "human-handoff",
    question: "What happens when a caller needs a real human?",
    answer:
      "The agent detects when a caller needs to speak with a human and transfers them instantly to the right person or department — with zero hold time and full context passed along.",
  },
  {
    id: "business-knowledge",
    question: "How does the agent know about my business?",
    answer:
      "You connect your own knowledge base — docs, FAQs, pricing sheets, your website and prompt instructions. The agent learns from your materials and answers questions the way your best employee would.",
  },
  {
    id: "integrations",
    question: "Which tools does it integrate with?",
    answer:
      "Your agent connects directly to Google Calendar for booking, Gmail for follow-ups, WhatsApp for messaging, and CRMs like HubSpot and Salesforce — triggering actions automatically mid-call, without any manual work.",
  },
  {
    id: "setup-time",
    question: "How long does it take to set up?",
    answer:
      "Less than an hour. Our no-code builder lets you configure your agent, connect your tools, and go live without writing a single line of code or involving your engineering team.",
  },
];

export default function FAQ() {
  return (
    <section className="w-full py-48">
      <div className="page-width flex flex-col items-center gap-5 py-4 text-center md:px-12 lg:py-8">
        {/* <span className="inline-flex items-center gap-1 w-fit rounded-full border bg-card px-3 py-0.5 text-sm font-normal tracking-tight shadow-sm">
            <MessageCircleQuestion className="size-4" aria-hidden="true" />
            <span>FAQ</span>
          </span> */}
        <SectionHeading>Everything you need to know</SectionHeading>
        <SectionDescription className="max-w-full">
          Do you have any further questions? Contact us through our{" "}
          <Link
            href="/contact-us"
            className="cursor-pointer underline hover:text-blue-600"
          >
            contact page
          </Link>
          .
        </SectionDescription>
      </div>

      <div className="page-width mx-auto">
        <div className="mx-auto w-full max-w-5xl pt-8 pb-4 md:pb-8 lg:pt-15 lg:pb-[50px]">
          <CustomAccordion items={faqs} className="pb-px" />
        </div>
      </div>

      {/* <div className="h-8 w-full border-y md:h-12 lg:h-[112px]">
        <div className="container h-full w-full border-x" />
      </div> */}
    </section>
  );
}
