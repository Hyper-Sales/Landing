"use client";

import { useMessages, useTranslations } from "next-intl";

import { SectionDescription } from "./SectionDescription";
import { SectionHeading } from "./SectionHeading";
import { CustomAccordion } from "@/components/CustomAccordion";
import { jsxText } from "@/i18n/jsx-text";
import { Link } from "@/i18n/navigation";
import { homeFaqs } from "@/lib/faqs";

export default function FAQ() {
  const t = useTranslations("Home.faq");
  const faqs = homeFaqs(useMessages().Faqs);
  return (
    <section className="w-full py-48">
      <div className="page-width flex flex-col items-center gap-5 py-4 text-center md:px-12 lg:py-8">
        {/* <span className="inline-flex items-center gap-1 w-fit rounded-full border bg-card px-3 py-0.5 text-sm font-normal tracking-tight shadow-sm">
            <MessageCircleQuestion className="size-4" aria-hidden="true" />
            <span>FAQ</span>
          </span> */}
        <SectionHeading>{t("title")}</SectionHeading>
        <SectionDescription className="max-w-full">
          {jsxText((v) => t.rich("description", v), {
            link: (chunks) => (
              <Link
                href="/contact-us"
                className="cursor-pointer underline hover:text-blue-600"
              >
                {chunks}
              </Link>
            ),
          })}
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
