import { ArrowUpRight, Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import Link from "next/link";

import Footer from "@/components/Footer";
import { SubprocessorTable } from "@/components/legal/SubprocessorTable";
import { ComplianceGrid } from "@/components/trust/ComplianceBadges";
import { toLocale } from "@/i18n/routing";
import { COMPLIANCE, type ComplianceId } from "@/lib/compliance";
import { clientEnv } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";

import { jsxText } from "@/i18n/jsx-text";

import type { Metadata } from "next";

// Program facts (Twilio tier, Meta via Twilio, Google OAuth verification,
// Google for Startups Cloud Program, AWS Activate Founders) were confirmed by
// the team on 2026-10-03. Claims about Twilio, Google and AWS certifications
// are theirs, taken from their own security pages. The data-protection
// summary mirrors the DPA; keep the two in sync.

// The words, the date included, are in messages/<locale>/TrustPage.json.

const name = clientEnv.NEXT_PUBLIC_PROJECT_NAME;

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "TrustPage.seo" });
  return pageMetadata({
    title: t("title"),
    description: t("description", { name }),
    path: "/trust",
    locale,
  });
}

type Program = {
  id: "twilio" | "meta" | "google" | "aws";
  company: string;
  logo: string;
  source?: { href: string };
};

const programs: Program[] = [
  {
    id: "twilio",
    company: "Twilio",
    logo: "/images/logos/twilio.svg",
    source: {
      href: "https://www.twilio.com/en-us/legal/security-overview",
    },
  },
  {
    id: "meta",
    company: "Meta",
    logo: "/images/logos/meta.svg",
  },
  {
    id: "google",
    company: "Google",
    logo: "/images/logos/google-cloud.svg",
  },
  {
    id: "aws",
    company: "AWS",
    logo: "/images/logos/aws.svg",
  },
];

// Mirrors DPA sections 6, 8, 9, 10 and 11, in the order of
// `protection.items` in the messages.
const protectionLinks = [
  "/dpa#security",
  "/dpa#security",
  "/dpa#transfers",
  "/dpa#breach",
  "/dpa#sub-processors",
  "/dpa#retention",
];

// In the order of `documents.items` in the messages. These pages are in
// English only, so every language links to them as they are.
const documentLinks = ["/dpa", "/privacy-policy", "/terms-of-service"];

const sections = [
  "partners",
  "data-protection",
  "subprocessors",
  "compliance",
  "documents",
] as const;

/** Fills in the name in copy read with t.raw (the lists of points). */
const withName = (text: string) => text.replaceAll("{name}", name);

function SideLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-2 text-xs font-medium tracking-[1px] text-stone-500 uppercase">
      {children}
    </p>
  );
}

function SectionHeading({
  id,
  title,
  intro,
}: {
  id: string;
  title: string;
  intro?: React.ReactNode;
}) {
  return (
    <div className="mb-8">
      <h2
        id={id}
        className="scroll-mt-28 text-2xl font-medium tracking-tight text-black md:text-3xl"
      >
        {title}
      </h2>
      {intro && <p className="mt-3 max-w-2xl text-stone-600">{intro}</p>}
    </div>
  );
}

function ProgramCard({ program }: { program: Program }) {
  const t = useTranslations("TrustPage");
  const points: string[] = t.raw(`programs.${program.id}.points`);
  return (
    <article
      id={program.id}
      className="flex scroll-mt-28 flex-col rounded-2xl border border-stone-200 p-6 md:p-7"
    >
      <div className="flex items-center gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-stone-200 bg-white">
          <Image
            src={program.logo}
            alt=""
            width={24}
            height={24}
            className="size-6 object-contain"
          />
        </span>
        <div>
          <h3 className="text-lg font-medium tracking-tight text-black">
            {program.company}
          </h3>
          <p className="text-sm text-[#1447e6]">
            {t(`programs.${program.id}.status`)}
          </p>
        </div>
      </div>

      <p className="mt-5 text-[15px] text-stone-700">
        {t(`programs.${program.id}.summary`, { name })}
      </p>

      <p className="mt-5 text-xs font-medium tracking-[1px] text-stone-500 uppercase">
        {t("meansForYou")}
      </p>
      <ul className="mt-3 space-y-2.5">
        {points.map(withName).map((point) => (
          <li key={point} className="flex gap-2.5 text-[15px] text-stone-700">
            <Check
              aria-hidden
              className="mt-1 size-4 shrink-0 text-[#1447e6]"
            />
            {point}
          </li>
        ))}
      </ul>

      {program.source && (
        <a
          href={program.source.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-1 self-start text-sm text-stone-500 underline-offset-4 hover:text-black hover:underline"
        >
          {t("programs.twilio.source")}
          <ArrowUpRight aria-hidden className="size-3.5" />
        </a>
      )}
    </article>
  );
}

export default async function TrustPage({ params }: Props) {
  setRequestLocale(toLocale((await params).locale));
  const t = await getTranslations("TrustPage");
  const contactMail = clientEnv.NEXT_PUBLIC_CONTACT_MAIL;
  const protections: { title: string; body: string }[] =
    t.raw("protection.items");
  const documents: { label: string; body: string }[] = t.raw("documents.items");
  // What each standard is, shown when a badge is hovered.
  const complianceAbout = Object.fromEntries(
    COMPLIANCE.map((item) => [item.id, t(`compliance.about.${item.id}`)]),
  ) as Record<ComplianceId, string>;

  return (
    <>
      <main className="bg-white font-sans text-[#1A1A1A]">
        <div className="page-width pt-32 pb-20 md:pt-40 md:pb-28">
          <nav
            aria-label={t("breadcrumb.label")}
            className="text-sm text-stone-500"
          >
            <ol className="flex flex-wrap items-center gap-2">
              <li>{t("breadcrumb.company")}</li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-stone-900">
                {t("breadcrumb.current")}
              </li>
            </ol>
          </nav>

          <h1 className="mt-4 text-4xl leading-[1.1] font-medium tracking-tight text-black sm:text-5xl lg:text-7xl">
            {t("title")}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-stone-600 md:text-xl">
            {jsxText((v) => t.rich("intro", v), { name })}
          </p>

          <div className="mt-10 flex flex-col gap-10 lg:mt-16 lg:flex-row lg:gap-16">
            {/* Side panel; sits above the content on smaller screens */}
            <aside className="lg:sticky lg:top-28 lg:h-fit lg:w-64 lg:shrink-0">
              <div className="grid gap-6 rounded-2xl border border-stone-200 p-6 sm:grid-cols-3 lg:grid-cols-1 lg:gap-8 lg:border-0 lg:p-0">
                <div>
                  <SideLabel>{t("side.onThisPage")}</SideLabel>
                  <ul className="space-y-0.5 text-sm">
                    {sections.map((section) => (
                      <li key={section}>
                        <a
                          href={`#${section}`}
                          className="-my-1 inline-block py-2 text-stone-600 underline-offset-4 hover:text-black hover:underline"
                        >
                          {t(`sections.${section}`)}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <SideLabel>{t("side.lastUpdated")}</SideLabel>
                  <p className="text-sm">{t("side.lastUpdatedDate")}</p>
                </div>
                <div>
                  <SideLabel>{t("side.questions")}</SideLabel>
                  <a
                    href={`mailto:${contactMail}`}
                    className="-my-2 inline-block py-2 text-sm break-all text-[#1447e6] underline-offset-4 hover:underline"
                  >
                    {contactMail}
                  </a>
                </div>
              </div>
            </aside>

            <div className="min-w-0 flex-1 space-y-20 md:space-y-24">
              <section>
                <SectionHeading
                  id="partners"
                  title={t("partners.title")}
                  intro={t("partners.intro", { name })}
                />
                <div className="grid items-start gap-5 2xl:grid-cols-2">
                  {programs.map((program) => (
                    <ProgramCard key={program.id} program={program} />
                  ))}
                </div>
              </section>

              <section>
                <SectionHeading
                  id="data-protection"
                  title={t("protection.title")}
                  intro={jsxText((v) => t.rich("protection.intro", v), {
                    link: (chunks) => (
                      <Link
                        href="/dpa"
                        className="text-[#1447e6] underline-offset-4 hover:underline"
                      >
                        {chunks}
                      </Link>
                    ),
                  })}
                />
                <ul className="grid gap-px overflow-hidden rounded-2xl border border-stone-200 bg-stone-200 sm:grid-cols-2 xl:grid-cols-3">
                  {protections.map((item, i) => (
                    <li key={item.title} className="bg-white">
                      <Link
                        href={protectionLinks[i]}
                        className="group block h-full p-6 no-underline transition-colors hover:bg-stone-50"
                      >
                        <p className="font-medium tracking-tight text-black">
                          {item.title}
                        </p>
                        <p className="mt-2 text-[15px] text-stone-600">
                          {item.body}
                        </p>
                        <p className="mt-3 text-sm text-stone-500 group-hover:text-black">
                          {t("protection.readInDpa")}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 max-w-2xl text-[15px] text-stone-600">
                  {jsxText((v) => t.rich("protection.certifications", v), {
                    email: contactMail,
                    link: (chunks) => (
                      <a
                        href={`mailto:${contactMail}`}
                        className="text-[#1447e6] underline-offset-4 hover:underline"
                      >
                        {chunks}
                      </a>
                    ),
                  })}
                </p>
              </section>

              <section>
                <SectionHeading
                  id="subprocessors"
                  title={t("subprocessors.title")}
                  intro={t("subprocessors.intro", { name })}
                />
                <SubprocessorTable />
              </section>

              {/* Only a badge marked live is a claim; see lib/compliance.ts. */}
              <section>
                <SectionHeading
                  id="compliance"
                  title={t("compliance.title")}
                  intro={jsxText((v) => t.rich("compliance.intro", v), {
                    link: (chunks) => (
                      <Link
                        href="/dpa"
                        className="text-[#1447e6] underline-offset-4 hover:underline"
                      >
                        {chunks}
                      </Link>
                    ),
                  })}
                />
                <ComplianceGrid
                  items={COMPLIANCE}
                  labels={{
                    live: t("compliance.live"),
                    soon: t("compliance.soon"),
                  }}
                  about={complianceAbout}
                />
              </section>

              <section>
                <SectionHeading id="documents" title={t("documents.title")} />
                <ul className="grid gap-4 sm:grid-cols-3">
                  {documents.map((doc, i) => (
                    <li key={documentLinks[i]}>
                      <Link
                        href={documentLinks[i]}
                        className="block h-full rounded-2xl border border-stone-200 p-6 no-underline transition-colors hover:bg-stone-50"
                      >
                        <p className="font-medium tracking-tight text-black">
                          {doc.label}
                        </p>
                        <p className="mt-1 text-sm text-stone-600">
                          {doc.body}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
