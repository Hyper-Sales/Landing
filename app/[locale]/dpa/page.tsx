import { setRequestLocale } from "next-intl/server";
import Link from "next/link";

import Footer from "@/components/Footer";
import { SubprocessorTable } from "@/components/legal/SubprocessorTable";
import { Clause, LI, P, Section, UL } from "@/components/legal/primitives";
import { toLocale } from "@/i18n/routing";
import { clientEnv } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";

import type { Metadata } from "next";

// Facts (entity, region, vendors, retention, security, contract terms)
// were supplied by the team on 2026-10-03. Have a lawyer review before
// publishing, and keep this page in sync when vendors or settings change.

const LAST_UPDATED = "October 7, 2026";

const description = `How ${clientEnv.NEXT_PUBLIC_PROJECT_NAME} processes personal data on behalf of its customers.`;

export const metadata: Metadata = pageMetadata({
  title: "Data Processing Addendum",
  description,
  path: "/dpa",
  locale: "en",
  languages: ["en"],
});

const documents = [
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Data Processing Addendum", href: "/dpa" },
];

function SideLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-2 text-xs font-medium tracking-[1px] text-stone-500 uppercase">
      {children}
    </p>
  );
}

// English only: the other languages link to this page as it is.
export default async function DpaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale(toLocale((await params).locale));
  const name = clientEnv.NEXT_PUBLIC_PROJECT_NAME;
  const contactMail = clientEnv.NEXT_PUBLIC_CONTACT_MAIL;

  return (
    <>
      <main className="bg-white font-sans text-[#1A1A1A]">
        <div className="page-width pt-32 pb-20 md:pt-40 md:pb-28">
          <nav aria-label="Breadcrumb" className="text-sm text-stone-500">
            <ol className="flex flex-wrap items-center gap-2">
              <li>Legal</li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-stone-900">
                Data Processing Addendum
              </li>
            </ol>
          </nav>

          <h1 className="mt-4 text-4xl leading-[1.1] font-medium tracking-tight text-black sm:text-5xl lg:text-7xl">
            Data Processing Addendum
          </h1>

          <div className="mt-10 flex flex-col gap-10 lg:mt-16 lg:flex-row lg:gap-16">
            {/* Side panel; sits above the text on smaller screens */}
            <aside className="lg:sticky lg:top-28 lg:h-fit lg:w-64 lg:shrink-0">
              <div className="grid gap-6 rounded-2xl border border-stone-200 p-6 sm:grid-cols-3 lg:grid-cols-1 lg:gap-8 lg:border-0 lg:p-0">
                <div>
                  <SideLabel>Last updated</SideLabel>
                  <p className="text-sm">{LAST_UPDATED}</p>
                </div>
                <div>
                  <SideLabel>Documents</SideLabel>
                  <ul className="space-y-0.5 text-sm">
                    {documents.map((doc) => {
                      const current = doc.href === "/dpa";
                      return (
                        <li key={doc.href}>
                          <Link
                            href={doc.href}
                            aria-current={current ? "page" : undefined}
                            className={
                              current
                                ? "-my-1 inline-block py-2 font-medium text-black"
                                : "-my-1 inline-block py-2 text-stone-600 underline-offset-4 hover:text-black hover:underline"
                            }
                          >
                            {doc.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
                <div>
                  <SideLabel>Questions?</SideLabel>
                  <a
                    href={`mailto:${contactMail}`}
                    className="-my-2 inline-block py-2 text-sm break-all text-[#1447e6] underline-offset-4 hover:underline"
                  >
                    {contactMail}
                  </a>
                </div>
              </div>
            </aside>

            <article className="min-w-0 flex-1 text-[15px] md:text-base lg:max-w-3xl">
              <Section id="introduction" heading="1. Introduction">
                <Clause n="1.1">
                  This Data Processing Addendum (the “DPA”) is entered into
                  between Hyper Sales, with its registered address at 24 Huhit
                  Street, Afula, Israel (“{name}”), and the business that uses{" "}
                  {name}’s services (the “Customer”).
                </Clause>
                <Clause n="1.2">
                  This DPA forms part of the {name}{" "}
                  <Link href="/terms-of-service" className="underline">
                    Terms of Service
                  </Link>{" "}
                  (together with this DPA, the “Agreement”). It applies whenever{" "}
                  {name} processes Personal Data on the Customer’s behalf while
                  providing the Services.
                </Clause>
                <Clause n="1.3">
                  For that processing, the Customer is the Controller and {name}{" "}
                  is the Processor. Section 3.5 describes the limited data{" "}
                  {name} handles as an independent controller.
                </Clause>
              </Section>

              <Section id="definitions" heading="2. Definitions">
                <Clause n="2.1">
                  “Data Protection Laws” means the laws on privacy and the
                  processing of personal data that apply to the processing under
                  this DPA, which may include:
                  <UL>
                    <LI>
                      the Israeli Protection of Privacy Law, 5741-1981, and the
                      regulations made under it;
                    </LI>
                    <LI>
                      the EU General Data Protection Regulation (Regulation (EU)
                      2016/679) (“EU GDPR”);
                    </LI>
                    <LI>
                      the EU GDPR as it forms part of the law of the United
                      Kingdom, and the UK Data Protection Act 2018 (“UK GDPR”);
                    </LI>
                    <LI>
                      the California Consumer Privacy Act, as amended by the
                      California Privacy Rights Act (“CCPA/CPRA”); and
                    </LI>
                    <LI>
                      any other data protection laws that apply to the
                      Customer’s use of the Services.
                    </LI>
                  </UL>
                </Clause>
                <Clause n="2.2">
                  “Personal Data” means any information relating to an
                  identified or identifiable natural person that {name}{" "}
                  processes on the Customer’s behalf in providing the Services.
                </Clause>
                <Clause n="2.3">
                  “Services” means the {name} platform and related services
                  described in the Terms of Service, including AI voice agents,
                  WhatsApp messaging, the {name} API and integrations.
                </Clause>
                <Clause n="2.4">
                  “Sub-processor” means a third party that {name} engages to
                  process Personal Data on the Customer’s behalf.
                </Clause>
                <Clause n="2.5">
                  “Standard Contractual Clauses” or “SCCs” means the standard
                  contractual clauses for transfers of personal data to third
                  countries approved by the European Commission, together with
                  the UK International Data Transfer Addendum where UK GDPR
                  applies.
                </Clause>
                <Clause n="2.6">
                  “Controller”, “Processor”, “Data Subject”, “Processing” and
                  “Personal Data Breach” have the meanings given to them in the
                  applicable Data Protection Laws. Under the CCPA/CPRA,
                  “Controller” includes a “business” and “Processor” includes a
                  “service provider”.
                </Clause>
              </Section>

              <Section id="roles" heading="3. Roles and Responsibilities">
                <Clause n="3.1" title="The Customer decides">
                  The Customer determines the purposes of, and the legal basis
                  for, processing Personal Data through the Services.
                </Clause>
                <Clause n="3.2" title={`${name} follows instructions`}>
                  {name} processes Personal Data only on the Customer’s
                  documented instructions. These include the Agreement, the way
                  the Customer configures the Services (its agents, workflows,
                  campaigns and integrations) and any other written instructions
                  the parties agree. {name} will tell the Customer if it
                  believes an instruction breaks Data Protection Laws.
                </Clause>
                <Clause n="3.3" title="Customer responsibilities">
                  The Customer is responsible for:
                  <UL>
                    <LI>
                      having a lawful basis to collect Personal Data and share
                      it with {name};
                    </LI>
                    <LI>
                      giving Data Subjects the notices the law requires and
                      obtaining any consents the law requires; and
                    </LI>
                    <LI>
                      making sure its calls and messages comply with the law,
                      including rules on telemarketing and electronic messaging.
                    </LI>
                  </UL>
                </Clause>
                <Clause n="3.4" title="Call recording consent">
                  In some places, everyone on a call must be told about, or
                  agree to, the call being recorded or handled by an AI agent.
                  Where the law requires it, the Customer is responsible for
                  configuring its agents to give that notice and for obtaining
                  that consent.
                </Clause>
                <Clause n="3.5" title={`${name} as an independent controller`}>
                  {name} acts as an independent controller, not as a processor,
                  for Account Data (the names and contact details of the
                  Customer’s users and billing contacts) and Usage Data (logs,
                  feature usage, and diagnostic and performance data generated
                  by operating the Services). {name} uses this data to manage
                  the customer relationship, bill for and secure the Services,
                  prevent fraud and misuse, improve the Services and meet its
                  legal obligations, as described in the{" "}
                  <Link href="/privacy-policy" className="underline">
                    Privacy Policy
                  </Link>
                  . Account Data and Usage Data are not Personal Data processed
                  on the Customer’s behalf under this DPA.
                </Clause>
              </Section>

              <Section id="scope" heading="4. Scope of Processing">
                <Clause n="4.1" title="Nature and purpose">
                  {name} processes Personal Data only as needed to provide the
                  Services, which includes:
                  <UL>
                    <LI>
                      placing and receiving phone calls on the Customer’s behalf
                      through its AI voice agents;
                    </LI>
                    <LI>
                      speech recognition, transcription, generating AI responses
                      and generating the agent’s voice during calls, using the
                      third-party model providers listed in Schedule A. {name}’s
                      agreements with these providers prohibit them from using
                      Customer data to train their models;
                    </LI>
                    <LI>
                      creating and storing call recordings, transcripts,
                      summaries and fields extracted from calls;
                    </LI>
                    <LI>
                      sending and receiving WhatsApp messages through WhatsApp
                      Business accounts the Customer connects;
                    </LI>
                    <LI>
                      syncing call results and other records to the Customer’s
                      CRM and other systems through the {name} API and the
                      integrations the Customer enables; and
                    </LI>
                    <LI>
                      escalating calls in real time and handing them over, with
                      the relevant context, to human agents the Customer
                      designates.
                    </LI>
                  </UL>
                </Clause>
                <Clause n="4.2" title="Bring your own model">
                  {name} is model-agnostic. At the Customer’s request, {name}{" "}
                  can add any model the Customer chooses, including one that
                  runs on dedicated hardware. If that model needs a provider not
                  listed in Schedule A, {name} will name the provider to the
                  Customer before switching the model on. That provider then
                  processes only the Customer’s Personal Data, as a
                  Sub-processor under Section 8.4, and the Customer’s request is
                  its authorization in place of the notice in Section 8.2.
                </Clause>
                <Clause n="4.3" title="Data Subjects">
                  The Customer decides whose Personal Data is processed. This
                  typically includes the Customer’s leads, prospects and
                  customers who call or are called by its agents or who message
                  it on WhatsApp, and the Customer’s own staff who use the
                  Services.
                </Clause>
                <Clause n="4.4" title="Duration">
                  {name} processes Personal Data for the term of the Agreement
                  and for any period afterwards needed to return or delete it
                  under Section 9.
                </Clause>
              </Section>

              <Section id="categories" heading="5. Categories of Personal Data">
                <Clause n="5.1">
                  Depending on how the Customer uses the Services, the Personal
                  Data may include:
                  <UL>
                    <LI>phone numbers and names;</LI>
                    <LI>voice recordings of calls;</LI>
                    <LI>
                      call transcripts, summaries and fields extracted from
                      calls;
                    </LI>
                    <LI>the content of WhatsApp messages;</LI>
                    <LI>
                      contact details and other records synced from the
                      Customer’s CRM;
                    </LI>
                    <LI>
                      call metadata, such as time, duration and outcome; and
                    </LI>
                    <LI>
                      prompts and agent configurations, to the extent they
                      contain Personal Data.
                    </LI>
                  </UL>
                </Clause>
                <Clause n="5.2" title="Sensitive data">
                  The Customer may use the Services to process sensitive
                  Personal Data, such as health or financial information. Where
                  it does, the Customer is responsible for having a lawful basis
                  for that processing and for giving any additional notices and
                  obtaining any additional consents the law requires.
                </Clause>
              </Section>

              <Section id="security" heading="6. Security Measures">
                <Clause n="6.1">
                  {name} implements technical and organizational measures
                  designed to protect Personal Data against accidental or
                  unlawful destruction, loss, alteration, and unauthorized
                  disclosure or access. These measures include:
                  <UL>
                    <LI>encryption of data in transit using TLS;</LI>
                    <LI>encryption of data at rest;</LI>
                    <LI>
                      access controls that limit access to Personal Data to the
                      staff who need it;
                    </LI>
                    <LI>
                      multi-factor authentication for access to production
                      systems;
                    </LI>
                    <LI>
                      logging and monitoring of access to production systems;
                    </LI>
                    <LI>regular security reviews and vulnerability scans;</LI>
                    <LI>a documented incident response plan; and</LI>
                    <LI>
                      hosting on Google Cloud Platform, which is responsible for
                      the physical security of its data centers.
                    </LI>
                  </UL>
                </Clause>
                <Clause n="6.2">
                  Everyone {name} authorizes to process Personal Data has signed
                  a confidentiality agreement.
                </Clause>
                <Clause n="6.3">
                  {name} may update these measures over time, as long as the
                  overall level of protection is not reduced.
                </Clause>
              </Section>

              <Section
                id="data-subject-rights"
                heading="7. Data Subject Rights"
              >
                <Clause n="7.1">
                  The Customer is responsible for responding to Data Subjects
                  who exercise their rights under Data Protection Laws, such as
                  the rights to access, correct or delete their Personal Data,
                  or to object to its processing.
                </Clause>
                <Clause n="7.2">
                  If {name} receives a request about Personal Data it processes
                  for the Customer, it will forward the request to the Customer
                  without undue delay. {name} will not answer the request
                  itself, other than to say it has been passed on, unless the
                  Customer authorizes it or the law requires it.
                </Clause>
                <Clause n="7.3">
                  Taking into account the nature of the processing, {name} will
                  give the Customer reasonable help to respond to these
                  requests, including by deleting call recordings, transcripts
                  and other Personal Data when the Customer asks.
                </Clause>
              </Section>

              <Section id="sub-processors" heading="8. Sub-processors">
                <Clause n="8.1" title="General authorization">
                  The Customer authorizes {name} to engage Sub-processors. The
                  current list is in{" "}
                  <a href="#schedule-a" className="underline">
                    Schedule A
                  </a>
                  .
                </Clause>
                <Clause n="8.2" title="Notice of changes">
                  {name} will email the Customer at least 30 days before adding
                  or replacing a Sub-processor.
                </Clause>
                <Clause n="8.3" title="Right to object">
                  The Customer may object to a new Sub-processor on reasonable
                  data protection grounds during the notice period. The parties
                  will discuss the objection in good faith. If they cannot
                  resolve it, the Customer may terminate the affected Services
                  and receive a refund of any prepaid fees for the period after
                  termination.
                </Clause>
                <Clause n="8.4" title="Sub-processor obligations">
                  {name} puts data protection obligations on each Sub-processor
                  that are at least as protective as those in this DPA, and
                  remains responsible for how its Sub-processors meet them.
                </Clause>
              </Section>

              <Section id="retention" heading="9. Retention and Deletion">
                <Clause n="9.1" title="Retention">
                  {name} keeps Personal Data only for as long as needed to
                  provide the Services, or for the period the Customer
                  configures. The Customer can delete data sooner at any time.
                  Unless the Customer sets a different period, the retention
                  periods are:
                  <UL>
                    <LI>call recordings: 90 days;</LI>
                    <LI>
                      transcripts, summaries and extracted fields: for as long
                      as the Customer’s account is active;
                    </LI>
                    <LI>
                      WhatsApp message content: for as long as the Customer’s
                      account is active; and
                    </LI>
                    <LI>call and system logs: 30 days.</LI>
                  </UL>
                </Clause>
                <Clause n="9.2" title="Export">
                  When the Agreement ends, the Customer may export its Personal
                  Data for 30 days.
                </Clause>
                <Clause n="9.3" title="Deletion after termination">
                  After the export window, {name} deletes the Customer’s
                  Personal Data within 30 days, unless the law requires {name}{" "}
                  to keep it. Copies in backups are deleted within a further 30
                  days.
                </Clause>
                <Clause n="9.4">
                  Retention of Account Data and Usage Data is covered by the
                  Privacy Policy.
                </Clause>
              </Section>

              <Section id="transfers" heading="10. International Transfers">
                <Clause n="10.1" title="Where data is processed">
                  {name} runs the Services on Google Cloud Platform. {name}’s
                  systems store and process Personal Data in the europe-west1
                  region, in Belgium, in the European Union. Sub-processors may
                  process Personal Data in the locations listed in Schedule A.
                </Clause>
                <Clause n="10.2" title="Israel">
                  {name} is based in Israel. The European Commission and the
                  United Kingdom have both recognized Israel as providing an
                  adequate level of protection for personal data.
                </Clause>
                <Clause n="10.3" title="Standard Contractual Clauses">
                  Where Personal Data from the European Economic Area or the
                  United Kingdom is transferred to a Sub-processor in a country
                  without an adequacy decision, such as the United States,{" "}
                  {name} relies on the Standard Contractual Clauses (Module
                  Three, processor to processor) and, for data from the United
                  Kingdom, the UK International Data Transfer Addendum, or on
                  another valid transfer mechanism, such as the EU-U.S. Data
                  Privacy Framework where the Sub-processor is certified under
                  it.
                </Clause>
              </Section>

              <Section id="breach" heading="11. Breach Notification">
                <Clause n="11.1">
                  If {name} becomes aware of a Personal Data Breach affecting
                  Personal Data it processes for the Customer, it will notify
                  the Customer without undue delay, and in any case within 72
                  hours.
                </Clause>
                <Clause n="11.2">
                  The notice will include what {name} knows at the time: the
                  nature of the breach, the categories and approximate number of
                  Data Subjects and records affected, its likely consequences,
                  and the steps taken or proposed to address it. {name} will
                  share more information as it becomes available.
                </Clause>
                <Clause n="11.3">
                  {name} will take reasonable steps to contain and remedy the
                  breach, and will cooperate with the Customer so it can meet
                  its own obligations, including any notice to regulators or
                  Data Subjects.
                </Clause>
                <Clause n="11.4">
                  Notifying the Customer of a breach is not an admission of
                  fault or liability.
                </Clause>
              </Section>

              <Section id="audits" heading="12. Audits and Compliance">
                <Clause n="12.1" title="Documentation">
                  On written request, {name} will provide the information
                  reasonably needed to show that it meets its obligations under
                  this DPA, such as a description of its security measures and
                  policies, and will answer reasonable security questionnaires.
                </Clause>
                <Clause n="12.2" title="Audits">
                  If that information is not enough for the Customer to meet its
                  obligations under Data Protection Laws, the Customer may audit{" "}
                  {name}’s compliance with this DPA, itself or through an
                  independent auditor bound by confidentiality. Audits are
                  limited to once a year, require at least 30 days’ written
                  notice, take place during normal business hours, and must not
                  unreasonably disrupt {name}’s operations. Each party bears its
                  own costs.
                </Clause>
                <Clause n="12.3" title="Certifications">
                  {name} plans to pursue independent security certifications as
                  its security program develops. When it obtains a certification
                  or an independent audit report, {name} will make it available
                  to the Customer on request, subject to confidentiality.
                </Clause>
              </Section>

              <Section id="term" heading="13. Term and Termination">
                <Clause n="13.1">
                  This DPA starts when the Agreement starts and continues for as
                  long as {name} processes Personal Data on the Customer’s
                  behalf.
                </Clause>
                <Clause n="13.2">
                  It ends when the Agreement ends and {name} has returned or
                  deleted the Personal Data under Section 9. Provisions that by
                  their nature should continue, including those on
                  confidentiality, deletion and liability, survive its end.
                </Clause>
              </Section>

              <Section id="miscellaneous" heading="14. Miscellaneous">
                <Clause n="14.1" title="Conflicts">
                  If this DPA conflicts with the Terms of Service, this DPA
                  controls as to the processing of Personal Data. If the
                  Standard Contractual Clauses apply and conflict with this DPA,
                  the Standard Contractual Clauses control.
                </Clause>
                <Clause n="14.2" title="Governing law">
                  This DPA is governed by the laws of the State of Israel, and
                  the competent courts in Israel have exclusive jurisdiction, as
                  in the Terms of Service, except where the Standard Contractual
                  Clauses require otherwise.
                </Clause>
                <Clause n="14.3" title="Amendments">
                  {name} may update this DPA to reflect changes in the law or in
                  the Services, and will notify the Customer of material changes
                  by email. No update will reduce the protection this DPA gives
                  to Personal Data.
                </Clause>
                <Clause n="14.4" title="Limitation of liability">
                  Each party’s liability under this DPA is subject to the
                  limitations and exclusions of liability in the Terms of
                  Service.
                </Clause>
              </Section>

              <Section id="schedule-a" heading="Schedule A: Sub-processors">
                <P>
                  {name} uses the following Sub-processors to provide the
                  Services.
                </P>
                <SubprocessorTable />
              </Section>

              <div className="mt-12 border-t border-stone-200 pt-8 text-sm text-stone-600">
                Questions about this DPA? Contact us at{" "}
                <a
                  href={`mailto:${contactMail}`}
                  className="text-[#1447e6] underline-offset-4 hover:underline"
                >
                  {contactMail}
                </a>
                .
              </div>
            </article>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
