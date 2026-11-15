"use client";

import { H3, LI, P, Section, UL } from "@/components/legal/primitives";
import { Link } from "@/i18n/navigation";
import { clientEnv } from "@/lib/env";

export default function TermsOfServicePage() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100; // Account for sticky header/spacing
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-[#1A1A1A]">
      <div className="max-w-full">
        {/* Header */}
        <div className="flex flex-col items-center gap-5 px-[10%] pt-36 pb-12">
          <h1 className="text-center text-8xl leading-[1.1] font-medium tracking-tight text-black">
            Terms of Service
          </h1>
          <p className="text-center text-sm font-medium tracking-[1px] text-stone-700 uppercase">
            Last updated: November 15, 2026
          </p>
        </div>

        {/* Layout */}
        <div className="page-width relative flex flex-col gap-10 py-[60px] pb-[80px] lg:flex-row lg:gap-[60px]">
          {/* Left Column (Content) */}
          <div className="w-full lg:w-[65%]">
            {/* Intro Sections */}
            <div className="mb-12">
              <P>
                Welcome to {clientEnv.NEXT_PUBLIC_PROJECT_NAME}. By accessing or
                using our AI-powered customer communication platform and
                services, you agree to be bound by these Terms of Service
                (&quot;Terms&quot;). Please read these Terms carefully before
                using our services.
              </P>
              <P>
                If you do not agree to these Terms, you may not access or use
                our services. We reserve the right to update or modify these
                Terms at any time, and your continued use of our services
                constitutes acceptance of any changes.
              </P>
            </div>

            <Section id="section-1" heading="1. About Our Services">
              <P>
                {clientEnv.NEXT_PUBLIC_PROJECT_NAME} provides an AI-powered
                customer communication platform that enables businesses to
                automate customer service interactions and qualified lead
                management through intelligent AI agents. Our services include:
              </P>

              <UL>
                <LI>Automated customer service and support calls</LI>
                <LI>Qualified lead follow-up and nurturing</LI>
                <LI>Customer inquiry management and routing</LI>
                <LI>
                  Business communication automation for existing relationships
                </LI>
                <LI>Integration with CRM and business platforms</LI>
              </UL>

              <P>
                While we strive to provide uninterrupted service, we do not
                guarantee that our services will be available at all times. We
                may modify, suspend, or discontinue any aspect of our services
                at any time, with or without notice.
              </P>
            </Section>

            <Section
              id="section-2"
              heading="2. Account Registration and Eligibility"
            >
              <P>To use {clientEnv.NEXT_PUBLIC_PROJECT_NAME}, you must:</P>
              <UL>
                <LI>
                  Be at least 18 years old or the age of majority in your
                  jurisdiction
                </LI>
                <LI>
                  Provide accurate, current, and complete registration
                  information
                </LI>
                <LI>Maintain and update your account information</LI>
                <LI>Comply with all applicable laws and regulations</LI>
                <LI>
                  Have the authority to enter into these Terms on behalf of your
                  organization
                </LI>
              </UL>

              <P>
                You are responsible for maintaining the confidentiality of your
                account credentials and for all activities that occur under your
                account. You must immediately notify us of any unauthorized
                access or security breach. We are not liable for any losses
                resulting from unauthorized use of your account.
              </P>

              <H3>Electronic Signature Consent</H3>
              <P>
                By creating an account, clicking &quot;Sign Up,&quot;
                &quot;Subscribe,&quot; or any similar button, or by using our
                services, you acknowledge and agree that:
              </P>
              <UL>
                <LI>
                  You are electronically signing and agreeing to be bound by
                  these Terms of Service
                </LI>
                <LI>
                  Your electronic signature has the same legal effect as a
                  handwritten signature
                </LI>
                <LI>You consent to conduct transactions electronically</LI>
                <LI>
                  You consent to receive agreements, notices, disclosures, and
                  other communications electronically
                </LI>
              </UL>
              <P>
                Electronic records of your acceptance and transactions will be
                maintained in accordance with applicable law. You have the right
                to receive a paper copy of any electronic communications by
                contacting us at {clientEnv.NEXT_PUBLIC_CONTACT_MAIL}.
              </P>
            </Section>

            <Section id="section-3" heading="3. Subscription Plans and Pricing">
              <P>
                {clientEnv.NEXT_PUBLIC_PROJECT_NAME} offers multiple
                subscription plans. Current plan prices, included minutes and
                per-minute rates are listed on our{" "}
                <Link href="/pricing" className="text-primary hover:underline">
                  Pricing page
                </Link>
                . The price and allowance that apply to you are those shown at
                the time of your purchase or renewal. Custom plans are priced
                and scoped in a separate written agreement.
              </P>

              <H3>Minutes and Usage</H3>
              <UL>
                <LI>
                  Each plan includes a monthly allowance of call minutes. The
                  allowance resets at the start of each billing period, and
                  unused included minutes do not roll over.
                </LI>
                <LI>
                  Additional minutes can be purchased as credit packs, priced at
                  the per-minute rate of your current plan. Purchased minutes
                  carry over between billing periods.
                </LI>
                <LI>
                  When you change plans, the new plan&apos;s price, allowance
                  and per-minute rate apply from the next billing period.
                </LI>
              </UL>

              <H3>Price Changes</H3>
              <P>
                We may change our prices from time to time. We will notify you
                by email at least 30 days before a price change takes effect for
                your subscription. The new price applies from your first renewal
                after that date. If you do not agree, you may cancel before the
                change takes effect.
              </P>

              <P>
                Subscription fees are billed monthly in advance through our
                payment processor. You authorize us to charge your designated
                payment method on a recurring basis.
              </P>
              <P>
                If payment fails, we may suspend or terminate your access to our
                services. You are responsible for all applicable taxes, duties,
                and government fees.
              </P>

              <H3>Payment Processing and Merchant of Record</H3>
              <P>
                <strong>
                  All payments will be processed by our Merchant of Record (MoR)
                  provider,
                </strong>{" "}
                who acts as the seller for all transactions. Our MoR provider
                handles payment processing, tax collection, sales tax/VAT
                compliance, and billing administration on our behalf. When you
                make a purchase, our MoR provider will appear on your credit
                card statement as the merchant of record.
              </P>
              <P>
                Our current Merchant of Record provider is Creem (Armitage Labs
                OÜ). By subscribing to {clientEnv.NEXT_PUBLIC_PROJECT_NAME}, you
                also agree to Creem&apos;s Buyer Terms of Service, available at{" "}
                <a
                  href="https://www.creem.io/buyer-terms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  https://www.creem.io/buyer-terms
                </a>
                . Creem is responsible for transaction processing, payment
                security, and tax remittance in accordance with applicable laws.
              </P>
            </Section>

            <Section id="section-4" heading="4. Refund Policy">
              <H3>14-Day Money-Back Guarantee</H3>
              <P>
                We offer a 14-day refund policy for new subscribers. If you are
                not satisfied with {clientEnv.NEXT_PUBLIC_PROJECT_NAME} for any
                reason, you may request a full refund within 14 days of your
                initial subscription purchase.
              </P>

              <H3>To request a refund:</H3>
              <UL>
                <LI>
                  Contact our support team at{" "}
                  {clientEnv.NEXT_PUBLIC_CONTACT_MAIL} within 14 days of
                  purchase
                </LI>
                <LI>
                  Include your account email and reason for the refund request
                </LI>
                <LI>Refunds will be processed within 5-10 business days</LI>
              </UL>

              <H3>Refund Exclusions:</H3>
              <UL>
                <LI>
                  Refunds are only available for the first month of a new
                  subscription
                </LI>
                <LI>
                  Renewal payments after the initial 14-day period are
                  non-refundable
                </LI>
                <LI>
                  Enterprise custom development services may have different
                  refund terms as specified in your contract
                </LI>
                <LI>
                  Refunds do not apply to usage-based fees or add-on services
                  already consumed
                </LI>
              </UL>

              <H3>Additional Rights:</H3>
              <P>
                You may have additional statutory rights under applicable
                consumer protection laws, including EU consumer protection laws,
                which are not affected by this refund policy.
              </P>
            </Section>

            <Section id="section-5" heading="5. Cancellation">
              <P>
                You may cancel your subscription at any time through your
                account settings, by contacting our support team at
                {clientEnv.NEXT_PUBLIC_CONTACT_MAIL}, or through the Creem
                Customer Portal accessible from your account dashboard.
              </P>
              <P>
                Cancellations take effect at the end of the current billing
                period. You will retain access to your account and services
                until the end of your paid subscription period. No refunds are
                provided for partial months of service, except as outlined in
                our 14-day refund policy above.
              </P>
              <P>
                For billing inquiries or subscription management, you can also
                access your Creem Customer Portal directly at{" "}
                <a
                  href="https://creem.io/my-orders"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  https://creem.io/my-orders
                </a>
                . The Creem Customer Portal provides self-service access to your
                billing history, invoices, payment methods, and subscription
                details.
              </P>
            </Section>

            <Section id="section-6" heading="6. Communications Compliance">
              <P>
                You are solely responsible for ensuring that your use of our
                services complies with all applicable laws and regulations,
                including but not limited to:
              </P>

              <UL>
                <LI>
                  Obtaining proper consent for all customer communications
                </LI>
                <LI>
                  Compliance with do-not-call registries and telemarketing
                  regulations
                </LI>
                <LI>
                  Adherence to privacy laws including GDPR, CCPA, and local data
                  protection requirements
                </LI>
                <LI>
                  Maintaining records of customer consent and communication
                  preferences
                </LI>
              </UL>

              <P>
                Our platform is designed for authorized business communications
                with existing customers or qualified leads who have provided
                proper consent. Users must not use our services for unsolicited
                telemarketing or spam communications.
              </P>

              <P>
                You agree to indemnify {clientEnv.NEXT_PUBLIC_PROJECT_NAME}{" "}
                against any claims arising from your non-compliance with
                communications laws and regulations.
              </P>
            </Section>

            <Section id="section-7" heading="7. Acceptable Use Policy">
              <P>
                You agree to use {clientEnv.NEXT_PUBLIC_PROJECT_NAME} services
                only for lawful purposes and in compliance with these Terms. You
                may not:
              </P>

              <UL>
                <LI>
                  Violate any applicable laws, regulations, or third-party
                  rights
                </LI>
                <LI>Use our services to harass, abuse, or harm others</LI>
                <LI>Transmit spam, malware, or malicious code</LI>
                <LI>
                  Attempt to gain unauthorized access to our systems or other
                  users&apos; accounts
                </LI>
                <LI>
                  Reverse engineer, decompile, or attempt to extract source code
                  from our software
                </LI>
                <LI>
                  Resell or redistribute our services without written
                  authorization
                </LI>
                <LI>
                  Use our services for fraudulent, deceptive, or misleading
                  purposes
                </LI>
                <LI>
                  Impersonate any person or entity or misrepresent your
                  affiliation
                </LI>
                <LI>
                  Use our services for unsolicited telemarketing or mass calling
                  without proper consent
                </LI>
                <LI>
                  Contact individuals on do-not-call registries unless legally
                  permitted
                </LI>
                <LI>
                  Use our services in violation of telemarketing, privacy, or
                  communications laws
                </LI>
                <LI>
                  Make calls without maintaining proper records of customer
                  consent
                </LI>
              </UL>

              <P>
                You are solely responsible for ensuring your use of our AI
                calling services complies with all applicable laws and
                regulations, including but not limited to the Telephone Consumer
                Protection Act (TCPA), GDPR, and other privacy and telemarketing
                regulations in your jurisdiction.
              </P>

              <P>
                <strong>IMPORTANT:</strong> You acknowledge that our platform
                facilitates business communications and customer service
                activities. You are solely responsible for ensuring all
                communications comply with applicable laws in your jurisdiction,
                including obtaining proper consent and maintaining compliance
                with telemarketing regulations.
              </P>
            </Section>

            <Section id="section-8" heading="8. Intellectual Property Rights">
              <H3>Our Property</H3>
              <P>
                All rights, title, and interest in and to{" "}
                {clientEnv.NEXT_PUBLIC_PROJECT_NAME}, including all software,
                technology, content, trademarks, and intellectual property, are
                owned by {clientEnv.NEXT_PUBLIC_PROJECT_NAME} and our licensors.
                These Terms do not grant you any ownership rights to our
                services or intellectual property.
              </P>

              <H3>Your Content</H3>
              <P>
                You retain ownership of any content, data, or materials you
                provide to our services (&quot;User Content&quot;). By using our
                services, you grant us a limited, worldwide, non-exclusive
                license to use, process, and store your User Content solely to
                provide and improve our services.
              </P>

              <H3>Feedback</H3>
              <P>
                If you provide feedback, suggestions, or ideas about our
                services, you grant us an unrestricted, perpetual, royalty-free
                right to use such feedback for any purpose without compensation
                or attribution.
              </P>
            </Section>

            <Section id="section-9" heading="9. Privacy and Data Protection">
              <P>
                Your privacy is important to us. Our collection, use, and
                protection of your personal information is governed by our
                Privacy Policy, which is incorporated into these Terms by
                reference.
              </P>

              <H3>Data Processing</H3>
              <P>
                We act as a data processor for customer data you process through
                our AI agents. You are responsible for ensuring you have proper
                consent and legal basis to collect and process such data. We
                implement industry-standard security measures to protect your
                data, as detailed in our Privacy Policy.
              </P>

              <H3>Data Retention</H3>
              <P>
                We retain your data for as long as necessary to provide services
                and comply with legal obligations. Upon account termination, we
                will delete or anonymize your data within 30 days, except where
                retention is required by law.
              </P>
            </Section>

            <Section id="section-10" heading="10. Service Level and Warranties">
              <P>
                We warrant that our services will perform substantially in
                accordance with our documentation. However, we do not guarantee
                that our services will be error-free, uninterrupted, or meet all
                your requirements.
              </P>

              <H3>DISCLAIMER OF WARRANTIES</H3>
              <P>
                EXCEPT AS EXPRESSLY STATED IN THESE TERMS, OUR SERVICES ARE
                PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; WITHOUT
                WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT
                NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS
                FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
              </P>
              <P>
                We do not warrant that our AI agents will achieve specific
                results, conversion rates, or business outcomes. AI performance
                may vary based on numerous factors beyond our control.
              </P>
            </Section>

            <Section id="section-11" heading="11. Limitation of Liability">
              <P>
                TO THE MAXIMUM EXTENT PERMITTED BY LAW,{" "}
                {clientEnv.NEXT_PUBLIC_PROJECT_NAME} AND ITS OFFICERS,
                DIRECTORS, EMPLOYEES, AND AGENTS SHALL NOT BE LIABLE FOR:
              </P>

              <UL>
                <LI>
                  ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE
                  DAMAGES
                </LI>
                <LI>
                  LOSS OF PROFITS, REVENUE, DATA, OR BUSINESS OPPORTUNITIES
                </LI>
                <LI>SERVICE INTERRUPTIONS OR DELAYS</LI>
                <LI>UNAUTHORIZED ACCESS TO YOUR DATA</LI>
                <LI>THIRD-PARTY ACTIONS OR CONTENT</LI>
              </UL>

              <P>
                IN NO EVENT SHALL OUR TOTAL LIABILITY EXCEED THE AMOUNT YOU PAID
                US IN THE TWELVE (12) MONTHS PRECEDING THE EVENT GIVING RISE TO
                LIABILITY, OR $1,000, WHICHEVER IS GREATER.
              </P>

              <H3>Jurisdictional Limitations</H3>
              <P>
                Some jurisdictions do not allow the exclusion of certain
                warranties or limitation of liability for incidental or
                consequential damages. In such jurisdictions, our liability will
                be limited to the greatest extent permitted by law.
              </P>
            </Section>

            <Section id="section-12" heading="12. Indemnification">
              <P>
                You agree to indemnify, defend, and hold harmless{" "}
                {clientEnv.NEXT_PUBLIC_PROJECT_NAME}
                and its officers, directors, employees, and agents from any
                claims, liabilities, damages, losses, costs, or expenses
                (including reasonable attorneys&apos; fees) arising from:
              </P>

              <UL>
                <LI>Your use of our services</LI>
                <LI>Your violation of these Terms</LI>
                <LI>Your violation of any law or third-party rights</LI>
                <LI>Your User Content or business practices</LI>
              </UL>

              <P>
                We reserve the right to assume exclusive defense and control of
                any matter subject to indemnification, and you agree to
                cooperate with our defense of such claims.
              </P>
            </Section>

            <Section id="section-13" heading="13. Termination">
              <H3>Your Right to Terminate</H3>
              <P>
                You may terminate your account at any time by canceling your
                subscription through your account settings or contacting our
                support team at {clientEnv.NEXT_PUBLIC_CONTACT_MAIL}.
              </P>

              <H3>Our Right to Terminate</H3>
              <P>
                We may suspend or terminate your access to our services
                immediately, without prior notice, if:
              </P>
              <UL>
                <LI>You breach these Terms or our Acceptable Use Policy</LI>
                <LI>You fail to pay applicable fees</LI>
                <LI>Your use poses security or legal risks</LI>
                <LI>Required by law or regulatory authority</LI>
              </UL>

              <H3>Effects of Termination</H3>
              <P>
                Upon termination, your right to access and use our services
                immediately ceases. We will provide you with a reasonable
                opportunity to export your data, after which we will delete or
                anonymize your data in accordance with our Privacy Policy.
                Provisions that by their nature should survive termination will
                remain in effect.
              </P>
            </Section>

            <Section id="section-14" heading="14. Dispute Resolution">
              <H3>Informal Resolution</H3>
              <P>
                Before filing any formal dispute, you agree to contact us at
                {clientEnv.NEXT_PUBLIC_CONTACT_MAIL} and attempt to resolve the
                issue informally. We will make good faith efforts to resolve any
                disputes amicably.
              </P>

              <H3>Governing Law</H3>
              <P>
                These Terms shall be governed by and construed in accordance
                with the laws of the State of Israel, without regard to its
                conflict of law provisions.
              </P>

              <H3>Jurisdiction</H3>
              <P>
                Any legal action or proceeding arising under these Terms shall
                be brought exclusively in the competent courts located in
                Israel, and you irrevocably consent to the jurisdiction of such
                courts.
              </P>

              <H3>Class Action Waiver</H3>
              <P>
                You agree that any dispute resolution proceedings will be
                conducted only on an individual basis and not in a class,
                consolidated, or representative action. You waive any right to
                participate in a class action lawsuit or class-wide arbitration.
              </P>
            </Section>

            <Section id="section-15" heading="15. Third-Party Services">
              <P>
                Our services may integrate with or include access to third-party
                services, applications, or content. We are not responsible for:
              </P>

              <UL>
                <LI>
                  The availability, accuracy, or content of third-party services
                </LI>
                <LI>Third-party terms, policies, or practices</LI>
                <LI>Any damages or losses caused by third-party services</LI>
              </UL>

              <P>
                Your use of third-party services is governed by their respective
                terms and policies. We recommend reviewing such terms before
                using any third-party integrations.
              </P>
            </Section>

            <Section id="section-16" heading="16. Google API Integration">
              <P>
                Our Service integrates with Google API Services, including the
                Gmail API and Google Calendar API, to enable email sending and
                calendar management features. By connecting your Google account
                to {clientEnv.NEXT_PUBLIC_PROJECT_NAME}, you authorize us to
                access and use your Google account data solely for the purposes
                described in our Privacy Policy.
              </P>

              <P>
                Specifically, {clientEnv.NEXT_PUBLIC_PROJECT_NAME} uses Google
                APIs to:
              </P>
              <UL>
                <LI>
                  <strong>Gmail API:</strong> Send emails on your behalf (such
                  as appointment confirmations, follow-ups, and notifications)
                </LI>
                <LI>
                  <strong>Google Calendar API:</strong> Search, create, update,
                  and cancel calendar events (such as scheduled appointments and
                  meetings)
                </LI>
              </UL>

              <P>
                {clientEnv.NEXT_PUBLIC_PROJECT_NAME}&apos; use and transfer of
                information received from Google APIs adheres to the{" "}
                <a
                  href="https://developers.google.com/terms/api-services-user-data-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  Google API Services User Data Policy
                </a>
                , including the Limited Use requirements.
              </P>

              <P>
                Your use of Google services through our platform is also subject
                to the{" "}
                <a
                  href="https://policies.google.com/terms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  Google Terms of Service
                </a>{" "}
                and{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  Google Privacy Policy
                </a>
                .
              </P>

              <P>
                You may disconnect your Google account from{" "}
                {clientEnv.NEXT_PUBLIC_PROJECT_NAME} at any time through your
                account settings. Upon disconnection, we will immediately revoke
                and delete stored OAuth tokens. No Google user content (emails,
                calendar events) is ever stored in our systems.
              </P>
            </Section>

            <Section id="section-17" heading="17. Export Compliance">
              <P>
                Our services are subject to export control and economic
                sanctions laws. You agree to comply with all applicable import,
                export, and re-export restrictions. You represent that you are
                not:
              </P>

              <UL>
                <LI>
                  Located in a country subject to U.S. or international embargo
                </LI>
                <LI>Listed on any government restricted parties list</LI>
                <LI>Prohibited from receiving exports under applicable laws</LI>
              </UL>
            </Section>

            <Section id="section-18" heading="18. General Provisions">
              <H3>Entire Agreement</H3>
              <P>
                These Terms, together with our Privacy Policy and any other
                policies referenced herein, constitute the entire agreement
                between you and {clientEnv.NEXT_PUBLIC_PROJECT_NAME} regarding
                our services and supersede all prior agreements and
                understandings.
              </P>

              <H3>Modifications</H3>
              <P>
                We reserve the right to modify these Terms at any time. We will
                notify you of material changes by email or through our platform.
                Your continued use after such modifications constitutes
                acceptance of the updated Terms.
              </P>

              <H3>Severability</H3>
              <P>
                Our failure to enforce any provision of these Terms shall not
                constitute a waiver. If any provision is found unenforceable,
                the remaining provisions will continue in full effect, and an
                enforceable provision that most closely matches the intent will
                be substituted.
              </P>

              <H3>Assignment</H3>
              <P>
                You may not assign or transfer these Terms or your account
                without our prior written consent. We may assign our rights and
                obligations without restriction. Any attempted assignment in
                violation of this section is void.
              </P>

              <H3>Force Majeure</H3>
              <P>
                We shall not be liable for any failure or delay in performance
                due to circumstances beyond our reasonable control, including
                acts of God, natural disasters, war, terrorism, labor disputes,
                or internet service provider failures.
              </P>

              <H3>No Third-Party Beneficiaries</H3>
              <P>
                These Terms do not create any third-party beneficiary rights
                except as expressly stated herein.
              </P>
            </Section>

            <Section id="section-19" heading="19. Contact Information">
              <P>
                If you have any questions, concerns, or requests regarding these
                Terms of Service, please contact us:
              </P>
              <div className="flex flex-col gap-2 rounded-lg bg-muted p-6">
                <p className="font-medium">
                  {clientEnv.NEXT_PUBLIC_PROJECT_NAME} Legal Team
                </p>
                <p>Email: {clientEnv.NEXT_PUBLIC_CONTACT_MAIL}</p>
                <p>Address: Huhit Street, Afula 24, Israel</p>
                <p>Phone: +972-53-719-0123</p>
              </div>
              <P>
                We are committed to addressing your concerns promptly and will
                respond to your inquiry within 30 days.
              </P>
            </Section>

            {/* Footer Note */}
            <div className="mt-[60px] border-t border-[#EEE] pt-10 font-semibold">
              By using {clientEnv.NEXT_PUBLIC_PROJECT_NAME}, you acknowledge
              that you have read, understood, and agree to be bound by these
              Terms of Service.
            </div>
          </div>

          {/* Right Column (Menu) */}
          <div className="sticky top-10 hidden h-fit w-[30%] lg:block">
            <h3 className="mb-4 text-lg font-semibold">Table of contents</h3>
            <nav className="flex flex-col">
              {[
                "1. About Our Services",
                "2. Account Registration and Eligibility",
                "3. Subscription Plans and Pricing",
                "4. Refund Policy",
                "5. Cancellation",
                "6. Communications Compliance",
                "7. Acceptable Use Policy",
                "8. Intellectual Property Rights",
                "9. Privacy and Data Protection",
                "10. Service Level and Warranties",
                "11. Limitation of Liability",
                "12. Indemnification",
                "13. Termination",
                "14. Dispute Resolution",
                "15. Third-Party Services",
                "16. Google API Integration",
                "17. Export Compliance",
                "18. General Provisions",
                "19. Contact Information",
              ].map((item, index) => {
                const id = `section-${index + 1}`;
                return (
                  <button
                    key={id}
                    onClick={() => scrollToSection(id)}
                    className="mb-2.5 cursor-pointer border-none bg-none p-0 text-start text-[13px] leading-loose text-[#1A1A1A] underline transition-colors hover:text-primary"
                  >
                    {item}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}
