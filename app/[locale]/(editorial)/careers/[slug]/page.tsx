import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import type { Metadata } from "next";

import { ArrowLeft, Briefcase, MapPin } from "lucide-react";

import { jsonLdText } from "@/components/JsonLd";
import { MdxContent } from "@/components/MdxContent";
import { ApplyButton } from "@/components/careers/ApplyButton";
import { RoleCard } from "@/components/careers/RoleCard";
import { Link } from "@/i18n/navigation";
import { routing, toLocale } from "@/i18n/routing";
import { SITE } from "@/lib/constants";
import { getAllRoles, getRoleBySlug } from "@/lib/roles";
import { pageMetadata } from "@/lib/seo";

type Params = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  return getAllRoles(toLocale(params.locale)).map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug, ...rest } = await params;
  const locale = toLocale(rest.locale);
  const role = getRoleBySlug(slug, locale);
  if (!role) return {};

  const t = await getTranslations({ locale, namespace: "Careers.role" });
  const description =
    role.summary ||
    t("description", {
      title: role.title,
      type: role.type,
      location: role.location,
    });

  return pageMetadata({
    title: role.title,
    description,
    path: `/careers/${role.slug}`,
    locale,
    // Only the languages the role is written in.
    languages: routing.locales.filter((l) => getRoleBySlug(slug, l)),
  });
}

export default async function RolePage({ params }: Params) {
  const { slug, ...rest } = await params;
  const locale = toLocale(rest.locale);
  setRequestLocale(locale);
  const role = getRoleBySlug(slug, locale);
  if (!role) notFound();

  const t = await getTranslations("Careers.role");
  const others = getAllRoles(locale).filter((r) => r.slug !== role.slug);
  // Search engines read the employment type in English ("FULL_TIME").
  const englishType =
    getRoleBySlug(slug, routing.defaultLocale)?.type ?? role.type;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: role.title,
    description: role.summary || role.title,
    employmentType: englishType.toUpperCase().replace(/[^A-Z]/g, "_"),
    hiringOrganization: {
      "@type": "Organization",
      name: SITE.name,
      sameAs: SITE.url,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Tel Aviv",
        addressCountry: "IL",
      },
    },
    directApply: false,
  };

  return (
    <div className="pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }}
      />

      <article className="measure">
        <header className="pt-2">
          <Link
            href="/careers"
            className="-my-2 inline-flex items-center gap-1.5 py-2 font-sans text-[13px] text-prose-muted no-underline transition-colors hover:text-brand-blue"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            {t("allPositions")}
          </Link>

          {role.department ? (
            <p className="mt-8 font-sans text-[12px] font-medium tracking-[0.08em] text-brand-blue uppercase">
              {role.department}
            </p>
          ) : null}

          <h1 className="mt-3 font-sans text-[2rem] leading-[1.15] font-medium tracking-tighter text-foreground md:text-[2.5rem]">
            {role.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-sans text-[13.5px] text-prose-muted">
            <span className="flex items-center gap-1.5">
              <MapPin className="size-4" aria-hidden="true" />
              {role.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Briefcase className="size-4" aria-hidden="true" />
              {role.type}
            </span>
          </div>
        </header>

        <div className="prose mt-12">
          {/* Shared across every role, so it cannot drift between them. */}
          <h2>{t("aboutCompany")}</h2>
          <p>{t("companyBlurb")}</p>

          <MdxContent source={role.content} />
        </div>

        <div className="mt-14 border-t border-border pt-12">
          <ApplyButton title={role.title} />
        </div>
      </article>

      {others.length > 0 && (
        <section className="measure-wide mt-20 border-t border-border pt-12">
          <h2 className="mb-5 font-sans text-lg font-medium tracking-tight text-foreground">
            {t("otherPositions")}
          </h2>
          <div className="space-y-3">
            {others.map((other) => (
              <RoleCard key={other.slug} role={other} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
