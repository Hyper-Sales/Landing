import { getTranslations, setRequestLocale } from "next-intl/server";

import type { Metadata } from "next";

import { RoleCard } from "@/components/careers/RoleCard";
import { jsxText } from "@/i18n/jsx-text";
import { toLocale } from "@/i18n/routing";
import { CAREERS_EMAIL, SITE } from "@/lib/constants";
import { getAllRoles, getRolesByDepartment } from "@/lib/roles";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "Careers.seo" });
  return pageMetadata({
    title: t("title"),
    description: t("description", { name: SITE.name }),
    path: "/careers",
    locale,
  });
}

export default async function CareersPage({ params }: Props) {
  const locale = toLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations("Careers");
  const roles = getAllRoles(locale);
  const byDepartment = getRolesByDepartment(locale, t("otherDepartment"));

  return (
    <div className="measure-wide pb-28">
      <header className="pt-4 pb-10">
        <h1 className="font-sans text-4xl leading-none font-medium tracking-tighter text-foreground md:text-5xl">
          {t("title")}
        </h1>
        <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-prose-muted md:text-lg">
          {t("intro")}
        </p>
        <p className="mt-6 font-sans text-[13.5px] font-medium tracking-tight text-brand-blue">
          {jsxText((v) => t.rich("openPositions", v), {
            count: roles.length,
            positions: t("positions", { count: roles.length }),
          })}
        </p>
      </header>

      {roles.length === 0 ? (
        <div className="rounded-2xl border border-border p-8 text-center">
          <p className="font-sans text-[15px] text-prose-muted">{t("none")}</p>
          <p className="mt-2 font-sans text-[13.5px] text-prose-muted">
            {jsxText((v) => t.rich("cvNote", v), {
              email: CAREERS_EMAIL,
              link: (chunks) => (
                <a href={`mailto:${CAREERS_EMAIL}`} className="text-brand-blue">
                  {chunks}
                </a>
              ),
            })}
          </p>
        </div>
      ) : (
        <div className="space-y-12">
          {byDepartment.map(([department, departmentRoles]) => (
            <section key={department}>
              <h2 className="mb-4 font-sans text-[12px] font-medium tracking-[0.08em] text-prose-muted uppercase">
                {department}
              </h2>
              <div className="space-y-3">
                {departmentRoles.map((role) => (
                  <RoleCard key={role.slug} role={role} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      <div className="mt-16 rounded-2xl border border-border bg-surface p-8 text-center">
        <h2 className="font-sans text-xl font-medium tracking-tight text-foreground">
          {t("fit.title")}
        </h2>
        <p className="mx-auto mt-2 max-w-md font-sans text-[14.5px] leading-relaxed text-prose-muted">
          {t("fit.body")}
        </p>
        <a
          href={`mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(t("fit.subject"))}`}
          className="mt-5 inline-flex rounded-full border border-brand-blue px-6 py-2.5 font-sans text-[14px] font-medium tracking-tight text-brand-blue no-underline transition-colors hover:bg-brand-blue hover:text-white"
        >
          {t("fit.cta")}
        </a>
      </div>
    </div>
  );
}
