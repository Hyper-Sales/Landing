"use client";

import { H3, LI, P, Section, UL } from "@/components/legal/primitives";
import { clientEnv } from "@/lib/env";

export default function PrivacyPolicyPage() {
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
          <h1 className="text-center text-5xl leading-[1.1] font-medium tracking-tight text-black sm:text-7xl lg:text-8xl">
            Privacy Policy
          </h1>
          <p className="text-center text-sm font-medium tracking-[1px] text-stone-700 uppercase">
            Last updated: September 1, 2026
          </p>
        </div>
        {/* <div className="flex flex-col items-center gap-8 py-30 px-[10%] bg-blue-600">

					<h1 className="text-9xl font-medium text-white text-center leading-[1.1]">
						Privacy Policy
					</h1>
					<p className="text-sm font-medium text-center text-stone-100 uppercase tracking-[1px]">
						Last updated: February 10, 2026
					</p>
				</div> */}

        {/* Layout */}
        <div className="page-width relative flex flex-col gap-10 py-[60px] pb-[80px] lg:flex-row lg:gap-[60px]">
          {/* Left Column (Content) */}
          <div className="w-full lg:w-[65%]">
            {/* Intro Sections */}
            <div className="mb-12">
              <P>
                At {clientEnv.NEXT_PUBLIC_PROJECT_NAME}, we are committed to
                protecting your privacy and ensuring the security of your
                personal information. This Privacy Policy explains how we
                collect, use, disclose, and safeguard your information when you
                use our AI-powered customer communication platform and services.
              </P>
              <P>
                By using {clientEnv.NEXT_PUBLIC_PROJECT_NAME} services, you
                consent to the data practices described in this policy. We
                encourage you to read this policy carefully to understand our
                privacy practices.
              </P>
            </div>

            <Section id="section-1" heading="1. Information We Collect">
              <P>
                {clientEnv.NEXT_PUBLIC_PROJECT_NAME} operates as a customer
                communication platform designed for authorized business
                communications, customer service, and qualified lead management.
                We do not facilitate unsolicited telemarketing activities.
              </P>

              <H3>Personal Information You Provide</H3>
              <P>
                We collect personal information that you voluntarily provide to
                us, including:
              </P>
              <UL>
                <LI>
                  <strong>Account Information:</strong> Name, email address,
                  phone number, company name, job title, and billing information
                </LI>
                <LI>
                  <strong>Authentication Data:</strong> Username, password, and
                  security credentials
                </LI>
                <LI>
                  <strong>Communication Data:</strong> Messages, emails, and
                  correspondence with our support team
                </LI>
                <LI>
                  <strong>Business Information:</strong> Company details, team
                  member information, and organizational data
                </LI>
                <LI>
                  <strong>Payment Information:</strong> Processed securely
                  through our payment processor (we do not store complete credit
                  card numbers)
                </LI>
              </UL>

              <H3>Automatically Collected Information</H3>
              <P>
                We automatically collect certain information about your use of
                our services:
              </P>
              <UL>
                <LI>
                  <strong>Usage Data:</strong> Pages visited, features used,
                  time spent on platform, click patterns, and interaction data
                </LI>
                <LI>
                  <strong>Device Information:</strong> IP address, browser type,
                  operating system, device identifiers, and mobile network
                  information
                </LI>
                <LI>
                  <strong>Performance Data:</strong> System performance metrics,
                  error reports, and diagnostic information
                </LI>
              </UL>

              <H3>AI Voice Call Data</H3>
              <P>
                When you use our AI voice calling features, we collect and
                process:
              </P>
              <UL>
                <LI>
                  <strong>Call Recordings:</strong> Audio recordings of calls
                  made through our AI agents
                </LI>
                <LI>
                  <strong>Call Metadata:</strong> Call duration, phone numbers,
                  timestamps, and call outcomes
                </LI>
                <LI>
                  <strong>Transcriptions:</strong> Text transcriptions of voice
                  conversations
                </LI>
                <LI>
                  <strong>Voice Patterns:</strong> Voice data used to improve AI
                  agent performance
                </LI>
                <LI>
                  <strong>Conversation Analytics:</strong> Sentiment analysis,
                  keywords, and performance metrics
                </LI>
              </UL>

              <H3>Usage and Billing Data</H3>
              <P>
                To manage your subscription plan and usage alerts, we collect
                and track:
              </P>
              <UL>
                <LI>
                  <strong>Plan Usage:</strong> Total minutes consumed during
                  each billing period against your plan allowance (10,000
                  minutes/month for Basic; 60,000 minutes/month for Advanced;
                  custom limits for Enterprise)
                </LI>
                <LI>
                  <strong>Usage Percentage:</strong> Real-time percentage of
                  plan minutes consumed, used to trigger 80% usage alerts
                </LI>
                <LI>
                  <strong>Billing Records:</strong> Records of subscription
                  payments and any applicable refunds, retained for financial
                  and legal compliance
                </LI>
              </UL>

              <H3>Customer Data (Data We Process on Your Behalf)</H3>
              <P>
                Through our AI voice agents, we process customer data on your
                behalf as a data processor, including:
              </P>
              <UL>
                <LI>Contact information of your customers and leads</LI>
                <LI>Communication records and interaction history</LI>
                <LI>Conversation data and outcomes</LI>
                <LI>CRM data you integrate with our platform</LI>
              </UL>
              <P>
                <strong>Important:</strong> For customer data, you are the data
                controller and we act as your data processor. You are
                responsible for ensuring you have proper legal basis and consent
                to collect and process this data.
              </P>
            </Section>

            <Section id="section-2" heading="2. How We Use Your Information">
              <P>We use your information for the following purposes:</P>

              <H3>Service Delivery</H3>
              <UL>
                <LI>
                  Provide, operate, and maintain our conversational AI
                  automation platform
                </LI>
                <LI>Process your transactions and manage your subscription</LI>
                <LI>Enable AI voice calling and conversation automation</LI>
                <LI>Provide CRM and analytics features</LI>
                <LI>Deliver customer support and technical assistance</LI>
                <LI>
                  Track plan usage in minutes and enforce plan limits for Basic
                  (10,000 min/month), Advanced (60,000 min/month), and
                  Enterprise plans
                </LI>
                <LI>
                  Send 80% usage alerts via email, in-app notifications, and
                  dashboard alerts
                </LI>
                <LI>
                  To facilitate authorized business communications and customer
                  service activities in compliance with applicable laws
                </LI>
              </UL>

              <H3>Platform Improvement</H3>
              <UL>
                <LI>
                  Improve our AI agents through enhanced prompting, updated
                  modules, and refined conversation flows
                </LI>
                <LI>
                  Enhance call quality through improved audio processing and
                  artificial background sounds
                </LI>
                <LI>
                  Analyze aggregated, anonymized usage patterns to enhance
                  features and user experience
                </LI>
                <LI>Develop new products and services</LI>
              </UL>
              <P>
                <strong>Important:</strong> We do not train AI or machine
                learning models on individual user data or content. Our AI
                improvements are achieved through engineering methods such as
                better prompting, improved software modules, and enhanced audio
                processing — not by training on your data. Data obtained through
                Google API Services (such as Gmail and Google Calendar) is used
                solely to provide and improve the specific user-facing features
                described in the &quot;Google API Services&quot; section below,
                and is never used for AI improvement, analytics, advertising, or
                any other purpose.
              </P>

              <H3>Communication</H3>
              <UL>
                <LI>Send service-related notifications and updates</LI>
                <LI>Respond to your inquiries and support requests</LI>
                <LI>Send marketing communications (with your consent)</LI>
                <LI>Provide educational content and best practices</LI>
                <LI>
                  Send usage alerts when you reach 80% of your plan&apos;s
                  included minutes
                </LI>
              </UL>

              <H3>Security and Compliance</H3>
              <UL>
                <LI>Detect and prevent fraud, abuse, and security threats</LI>
                <LI>Enforce our Terms of Service and policies</LI>
                <LI>
                  Comply with legal obligations and regulatory requirements
                </LI>
                <LI>Resolve disputes and enforce agreements</LI>
                <LI>
                  To facilitate authorized business communications and customer
                  service activities in compliance with applicable laws
                </LI>
              </UL>
            </Section>

            <Section id="section-3" heading="3. How We Share Your Information">
              <P>
                We do not sell, trade, or rent your personal information to
                third parties. We may share your information only in the
                following circumstances:
              </P>
              <P>
                <strong>Note:</strong> We do not share, transfer, sell, or
                disclose data obtained through Google API Services to any third
                party, except as strictly necessary to provide the
                application&apos;s core functionality (sending emails and
                managing calendar events), with user consent, for security
                purposes, or to comply with applicable law.
              </P>

              <H3>Service Providers</H3>
              <P>
                We share information with trusted third-party service providers
                who assist us in operating our platform:
              </P>
              <UL>
                <LI>
                  <strong>Cloud Hosting:</strong> Infrastructure providers for
                  data storage and computing
                </LI>
                <LI>
                  <strong>Payment Processor (Merchant of Record):</strong> Our
                  Merchant of Record provider handles all subscription billing,
                  refunds, and global tax compliance securely. Usage data is
                  shared with our MoR provider only to the extent necessary to
                  process payments, issue refunds, calculate and remit
                  applicable taxes (VAT/GST/sales tax), and comply with tax
                  regulations. Our current MoR provider is Creem (Armitage Labs
                  OÜ). You can review Creem&apos;s privacy practices at{" "}
                  <a
                    href="https://www.creem.io/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    https://www.creem.io/privacy
                  </a>
                  .
                </LI>
                <LI>
                  <strong>Email Services:</strong> For transactional and
                  marketing email delivery, including usage alerts and grace
                  period notifications
                </LI>
                <LI>
                  <strong>Analytics Tools:</strong> For usage analysis and
                  platform improvement
                </LI>
                <LI>
                  <strong>Customer Support:</strong> Tools to manage support
                  tickets and communications
                </LI>
              </UL>
              <P>
                All service providers are contractually required to protect your
                information and use it only for specified purposes.
              </P>

              <H3>Legal Requirements</H3>
              <P>
                We may disclose your information when required by law, court
                order, or government regulation, or when necessary to:
              </P>
              <UL>
                <LI>
                  Comply with legal processes or requests from authorities
                </LI>
                <LI>Protect our rights, property, or safety</LI>
                <LI>
                  Protect the rights, property, or safety of our users or the
                  public
                </LI>
                <LI>Prevent fraud or investigate potential violations</LI>
              </UL>

              <H3>Business Transfers</H3>
              <P>
                In the event of a merger, acquisition, reorganization, or sale
                of assets, your information may be transferred as part of the
                business transaction. You will be notified of any such change
                and the choices you have regarding your information.
              </P>

              <H3>With Your Consent</H3>
              <P>
                We may share your information with third parties when you
                explicitly consent or direct us to do so.
              </P>
            </Section>

            <Section id="section-4" heading="4. Data Security">
              <P>
                We implement comprehensive security measures to protect your
                information:
              </P>

              <H3>Technical Safeguards</H3>
              <UL>
                <LI>Encryption of data in transit using TLS/SSL protocols</LI>
                <LI>Encryption of sensitive data at rest</LI>
                <LI>Secure data centers with physical access controls</LI>
                <LI>Regular security audits and vulnerability assessments</LI>
                <LI>Intrusion detection and prevention systems</LI>
              </UL>

              <H3>Organizational Safeguards</H3>
              <UL>
                <LI>
                  Access controls limiting employee access to personal data
                </LI>
                <LI>Background checks for employees with data access</LI>
                <LI>Regular security training for staff</LI>
                <LI>Incident response procedures</LI>
              </UL>

              <H3>AI-Specific Security</H3>
              <UL>
                <LI>Secure voice data processing and storage</LI>
                <LI>
                  AI improvements are achieved through engineering methods
                  (prompting, modules, audio processing) — not through training
                  on user data
                </LI>
                <LI>Isolated environments for AI development and testing</LI>
                <LI>
                  Google API data (Gmail, Calendar) is processed only through
                  secure, authorized channels and is never used for AI
                  development
                </LI>
              </UL>

              <P>
                <strong>Important:</strong> While we implement strong security
                measures, no method of transmission over the internet or
                electronic storage is 100% secure. We cannot guarantee absolute
                security but are committed to using industry best practices.
              </P>
            </Section>

            <Section id="section-5" heading="5. Your Privacy Rights">
              <P>
                You have the following rights regarding your personal
                information:
              </P>

              <H3>Right to Access</H3>
              <P>
                Request access to your personal data and obtain a copy in a
                structured, machine-readable format.
              </P>

              <H3>Right to Rectification</H3>
              <P>
                Request correction of inaccurate, incomplete, or outdated
                personal information.
              </P>

              <H3>Right to Erasure (&quot;Right to be Forgotten&quot;)</H3>
              <P>
                Request deletion of your personal information, subject to legal
                and contractual obligations.
              </P>

              <H3>Right to Restrict Processing</H3>
              <P>
                Request that we limit how we use your personal information in
                certain circumstances.
              </P>

              <H3>Right to Data Portability</H3>
              <P>
                Receive your personal data in a structured format and transmit
                it to another controller.
              </P>

              <H3>Right to Object</H3>
              <P>
                Object to our processing of your personal information for direct
                marketing or other purposes based on legitimate interests.
              </P>

              <H3>Right to Withdraw Consent</H3>
              <P>
                Withdraw your consent for processing activities that require
                consent at any time.
              </P>

              <H3>Right to Opt-Out</H3>
              <P>
                Opt out of marketing communications by following unsubscribe
                instructions in emails or contacting us. Note: usage alerts (80%
                plan usage notifications) are service-critical notifications and
                cannot be opted out of while your account is active.
              </P>

              <H3>Right to Account Deletion</H3>
              <P>
                Deactivate and delete your account at any time through account
                settings or by contacting support.
              </P>

              <P>
                <strong>
                  To exercise your rights, contact us at:
                  {clientEnv.NEXT_PUBLIC_CONTACT_MAIL}
                </strong>
              </P>
            </Section>

            <Section id="section-6" heading="6. International Data Transfers">
              <P>
                {clientEnv.NEXT_PUBLIC_PROJECT_NAME} operates from Israel and
                may transfer and process your information in countries other
                than your country of residence. When we transfer personal data
                internationally, we ensure compliance with applicable data
                protection laws.
              </P>

              <H3>For European Users (GDPR)</H3>
              <P>
                For transfers of personal data from the European Economic Area
                (EEA), United Kingdom, or Switzerland, we rely on:
              </P>
              <UL>
                <LI>
                  Standard Contractual Clauses (SCCs) approved by the European
                  Commission
                </LI>
                <LI>Adequacy decisions where available</LI>
                <LI>Other approved transfer mechanisms under GDPR</LI>
              </UL>
              <P>
                We implement appropriate safeguards to ensure your data receives
                adequate protection regardless of where it is processed.
              </P>

              <H3>Data Processing Locations</H3>
              <P>Your data may be processed in:</P>
              <UL>
                <LI>Israel (our primary operations)</LI>
                <LI>
                  Cloud service provider data centers (varies by service
                  provider)
                </LI>
                <LI>Countries where our service providers operate</LI>
              </UL>
            </Section>

            <Section id="section-7" heading="7. Data Retention">
              <P>
                We retain your personal information for as long as necessary to
                provide our services and fulfill the purposes outlined in this
                policy.
              </P>

              <H3>Retention Periods</H3>
              <UL>
                <LI>
                  <strong>Account Data:</strong> Retained while your account is
                  active, plus 30 days after deletion
                </LI>
                <LI>
                  <strong>Call Recordings:</strong> Retained for 90 days unless
                  you specify longer retention for compliance
                </LI>
                <LI>
                  <strong>Transaction Records:</strong> Retained for 7 years for
                  tax and accounting purposes (includes subscription billing)
                </LI>
                <LI>
                  <strong>Support Communications:</strong> Retained for 3 years
                </LI>
                <LI>
                  <strong>Analytics Data:</strong> Retained for 24 months
                </LI>
                <LI>
                  <strong>Marketing Data:</strong> Retained until you opt out or
                  for 2 years of inactivity
                </LI>
              </UL>

              <H3>Legal Retention</H3>
              <P>
                We may retain information longer when required by law,
                regulation, or to establish, exercise, or defend legal claims.
              </P>

              <H3>Data Deletion</H3>
              <P>
                Upon account termination or at your request, we will delete or
                anonymize your personal information within 30 days, except where
                retention is required by law.
              </P>
            </Section>

            <Section
              id="section-8"
              heading="8. Google API Services — User Data Disclosure"
            >
              <P>
                {clientEnv.NEXT_PUBLIC_PROJECT_NAME} integrates with Google API
                Services to provide core application functionality. This section
                describes how we access, use, store, and protect data obtained
                through Google APIs.
              </P>
              <P>
                <strong>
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
                </strong>
              </P>

              <H3>Google Gmail API</H3>
              <P>
                <strong>What we access:</strong> Permission to send emails on
                behalf of the authenticated user via the Gmail API.
              </P>
              <P>
                <strong>How we use it:</strong> Solely to send emails (such as
                appointment confirmations, follow-ups, and notifications) on
                behalf of the user through their connected Gmail account, as
                part of {clientEnv.NEXT_PUBLIC_PROJECT_NAME}&apos; communication
                automation features.
              </P>
              <P>
                <strong>What we do NOT do:</strong> We do not read, scan, index,
                store, or analyze the content of users&apos; emails. We do not
                access users&apos; inboxes, drafts, or email history.
              </P>

              <H3>Google Calendar API</H3>
              <P>
                <strong>What we access:</strong> Permission to search, create,
                update, and cancel calendar events in the authenticated
                user&apos;s Google Calendar.
              </P>
              <P>
                <strong>How we use it:</strong> Solely to search, create,
                update, or cancel calendar events (such as scheduled
                appointments and meetings) on behalf of the user, as part of
                {clientEnv.NEXT_PUBLIC_PROJECT_NAME}&apos; scheduling and
                appointment management features.
              </P>
              <P>
                <strong>What we do NOT do:</strong> We do not export, store, or
                analyze calendar data. Calendar searches are performed in real
                time solely to check availability and manage appointments — no
                calendar data is saved in our systems.
              </P>

              <H3>Google Account Data Collected</H3>
              <P>
                When you connect your Google account, we store only the OAuth
                authentication tokens necessary to maintain your connection to
                Google services. We do not collect, store, or retain any data
                from your Gmail account or Google Calendar. The Gmail API and
                Google Calendar API are used strictly as pass-through services —
                emails are sent and calendar events are created on your behalf
                in real time, and no email content, calendar event details, or
                any other Google data is saved in our systems.
              </P>
              <P>
                All user data stored in our platform (such as call recordings,
                transcriptions, conversation data, and usage minutes) originates
                exclusively from phone calls, direct user input, and platform
                interactions — never from Google APIs.
              </P>

              <H3>Limited Use Requirements</H3>
              <P>In accordance with Google&apos;s Limited Use requirements:</P>
              <UL>
                <LI>
                  We <strong>limit our use</strong> of Google user data to
                  providing and improving user-facing features that are
                  prominent in {clientEnv.NEXT_PUBLIC_PROJECT_NAME}&apos; user
                  interface (email sending and calendar management).
                </LI>
                <LI>
                  We <strong>do not use</strong> Google user data for
                  advertising, including retargeted, personalized, or
                  interest-based advertising.
                </LI>
                <LI>
                  We <strong>do not sell</strong> Google user data to third
                  parties, data brokers, or information resellers.
                </LI>
                <LI>
                  We <strong>do not use</strong> Google user data for
                  determining credit-worthiness, lending purposes, or building
                  databases unrelated to the app&apos;s core functionality.
                </LI>
                <LI>
                  We <strong>do not use</strong> Google user data to train AI or
                  machine learning models. Our AI is improved through
                  engineering methods such as enhanced prompting, improved
                  modules, and audio processing — not through training on any
                  user data.
                </LI>
                <LI>
                  We <strong>do not allow humans to read</strong> Google user
                  data unless (a) the user has given affirmative consent, (b) it
                  is necessary for security purposes such as investigating
                  abuse, (c) it is necessary to comply with applicable law, or
                  (d) the data is aggregated and anonymized for internal
                  operations.
                </LI>
                <LI>
                  We <strong>only transfer</strong> Google user data to third
                  parties when necessary to provide or improve user-facing
                  features, with user consent, for security purposes, or to
                  comply with applicable laws.
                </LI>
              </UL>

              <H3>Data Retention of Google Data</H3>
              <P>
                We do not store any Google user data other than OAuth
                authentication tokens required to maintain your Google account
                connection. No email content, calendar event details, or other
                Google API data is ever saved in our systems. Upon account
                deletion or disconnection of Google services, we immediately
                revoke and delete the stored OAuth tokens.
              </P>

              <H3>Data Protection of Google Data</H3>
              <P>
                OAuth tokens are encrypted in transit using TLS/SSL and
                encrypted at rest in our database. Access to Google API
                credentials and stored tokens is restricted to authorized
                systems only and is never exposed to unauthorized personnel.
                Since we do not store any Google user content (emails, calendar
                events, etc.), there is no risk of such data being compromised
                in our systems.
              </P>

              <H3>Disconnecting Google Services</H3>
              <P>
                You may disconnect your Google account from{" "}
                {clientEnv.NEXT_PUBLIC_PROJECT_NAME} at any time through your
                account settings. Upon disconnection, we will immediately revoke
                and delete the stored OAuth tokens. You may also revoke access
                directly from your{" "}
                <a
                  href="https://myaccount.google.com/permissions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  Google Account permissions page
                </a>
                .
              </P>
            </Section>

            <Section id="section-9" heading="9. Israeli Privacy Law Compliance">
              <P>As a company operating in Israel, we comply with:</P>
              <UL>
                <LI>Israeli Privacy Protection Law, 5741-1981</LI>
                <LI>
                  Privacy Protection Regulations (Data Security), 5777-2017
                </LI>
                <LI>
                  Guidelines issued by the Israeli Privacy Protection Authority
                </LI>
              </UL>

              <P>
                Our databases are registered with the Israeli Privacy Protection
                Authority in accordance with Israeli law. We maintain
                appropriate technical and organizational measures to protect
                personal information as required under Israeli regulations.
              </P>

              <H3>Your Rights Under Israeli Law</H3>
              <P>Under Israeli privacy law, you have the right to:</P>
              <UL>
                <LI>Know what personal information we hold about you</LI>
                <LI>Access and review your personal information</LI>
                <LI>Request correction of inaccurate information</LI>
                <LI>
                  Request deletion of your information (subject to legal
                  requirements)
                </LI>
                <LI>
                  Object to processing of your information in certain
                  circumstances
                </LI>
                <LI>
                  Lodge a complaint with the Israeli Privacy Protection
                  Authority
                </LI>
              </UL>

              <P>
                <strong>
                  For privacy inquiries under Israeli law, contact:
                  {clientEnv.NEXT_PUBLIC_CONTACT_MAIL}
                </strong>
              </P>
            </Section>

            <Section
              id="section-10"
              heading="10. Third-Party Links and Services"
            >
              <P>
                Our platform may contain links to third-party websites,
                applications, or services that are not operated by us. We are
                not responsible for the privacy practices of these third
                parties.
              </P>
              <P>
                We recommend reviewing the privacy policies of any third-party
                services you use. Our Privacy Policy does not apply to
                third-party websites or services.
              </P>
            </Section>

            <Section id="section-11" heading="11. Children's Privacy">
              <P>
                {clientEnv.NEXT_PUBLIC_PROJECT_NAME} is not intended for use by
                children under the age of 16. We do not knowingly collect
                personal information from children under 16.
              </P>
              <P>
                If you believe we have inadvertently collected information from
                a child under 16, please contact us immediately at
                {clientEnv.NEXT_PUBLIC_CONTACT_MAIL}, and we will take prompt
                steps to delete such information.
              </P>
            </Section>

            <Section
              id="section-12"
              heading="12. California Privacy Rights (CCPA)"
            >
              <P>
                If you are a California resident, you have additional rights
                under the California Consumer Privacy Act (CCPA):
              </P>
              <UL>
                <LI>
                  <strong>Right to Know:</strong> What personal information we
                  collect, use, and disclose
                </LI>
                <LI>
                  <strong>Right to Delete:</strong> Request deletion of your
                  personal information
                </LI>
                <LI>
                  <strong>Right to Opt-Out:</strong> Opt out of the sale of
                  personal information (note: we do not sell personal
                  information)
                </LI>
                <LI>
                  <strong>Right to Non-Discrimination:</strong> Not receive
                  discriminatory treatment for exercising your rights
                </LI>
              </UL>

              <P>
                <strong>
                  To exercise CCPA rights, contact:{" "}
                  {clientEnv.NEXT_PUBLIC_CONTACT_MAIL}
                </strong>
              </P>
            </Section>

            <Section
              id="section-13"
              heading="13. Changes to This Privacy Policy"
            >
              <P>
                We may update this Privacy Policy from time to time to reflect
                changes in our practices, technology, legal requirements, or
                other factors.
              </P>

              <H3>How We Notify You</H3>
              <P>We will notify you of material changes by:</P>
              <UL>
                <LI>
                  Posting the updated policy on our website with a new
                  &quot;Last Updated&quot; date
                </LI>
                <LI>
                  Sending an email notification to your registered email address
                </LI>
                <LI>Displaying a prominent notice on our platform</LI>
              </UL>

              <H3>Your Acceptance</H3>
              <P>
                Your continued use of our services after the effective date of
                the updated policy constitutes acceptance of the changes. If you
                do not agree to the updated policy, you should discontinue use
                of our services.
              </P>
            </Section>

            <Section id="section-14" heading="14. Contact Us">
              <P>
                If you have any questions, concerns, or requests regarding this
                Privacy Policy or our data practices, please contact us:
              </P>
              <div className="flex flex-col gap-2 rounded-lg bg-muted p-6">
                <p className="font-medium">
                  {clientEnv.NEXT_PUBLIC_PROJECT_NAME} Privacy Team
                </p>
                <p>Email: {clientEnv.NEXT_PUBLIC_CONTACT_MAIL}</p>
                <p>Address: Huhit Street, Afula 24, Israel</p>
                <p>Phone: +972-53-719-0123</p>
              </div>
              <P>
                We are committed to resolving any privacy-related concerns
                promptly and will respond to your inquiry within 30 days.
              </P>
            </Section>

            {/* Footer Note */}
            <div className="mt-[60px] border-t border-[#EEE] pt-10 font-bold">
              By using {clientEnv.NEXT_PUBLIC_PROJECT_NAME}, you acknowledge
              that you have read, understood, and agree to this Privacy Policy.
            </div>
          </div>

          {/* Right Column (Menu) */}
          <div className="sticky top-10 hidden h-fit w-[30%] lg:block">
            <h3 className="mb-4 text-lg font-semibold">Table of contents</h3>
            <nav className="flex flex-col">
              {[
                "1. Information We Collect",
                "2. How We Use Your Information",
                "3. How We Share Your Information",
                "4. Data Security",
                "5. Your Privacy Rights",
                "6. International Data Transfers",
                "7. Data Retention",
                "8. Google API Services — User Data Disclosure",
                "9. Israeli Privacy Law Compliance",
                "10. Third-Party Links and Services",
                "11. Children's Privacy",
                "12. California Privacy Rights (CCPA)",
                "13. Changes to This Privacy Policy",
                "14. Contact Us",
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
