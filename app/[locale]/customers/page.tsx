import { ArrowRight } from "lucide-react";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import Image from "next/image";

import { ClosingCta } from "@/components/ClosingCta";
import Footer from "@/components/Footer";
import { Link } from "@/i18n/navigation";
import { toLocale } from "@/i18n/routing";
import { customerStoryHref, publishedStories } from "@/lib/customers";
import { clientEnv } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

import { jsxText } from "@/i18n/jsx-text";

import type { Metadata } from "next";

const name = clientEnv.NEXT_PUBLIC_PROJECT_NAME;

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "Customers.index.seo" });
  return pageMetadata({
    title: t("title"),
    description: t("description", { name }),
    path: "/customers",
    locale,
  });
}

export default async function CustomersPage({ params }: Props) {
  setRequestLocale(toLocale((await params).locale));
  const t = await getTranslations("Customers.index");
  const stories = await getTranslations("Stories");
  const published = publishedStories((await getMessages()).Customers);
  return (
    <>
      <main className="bg-white font-sans text-[#1A1A1A]">
        <div className="page-width pt-32 pb-20 md:pt-40 md:pb-28">
          <h1 className="text-4xl leading-[1.05] font-medium tracking-tight text-black sm:text-5xl lg:text-7xl">
            {t("title")}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-stone-600 md:text-xl">
            {t("seo.description", { name })}
          </p>

          <ul className="mt-14 space-y-6">
            {published.map((story, index) => {
              // Every other story has its photo on the right (wide screens).
              const flip = index % 2 === 1;
              return (
                <li key={story.slug}>
                  <Link
                    href={customerStoryHref(story)}
                    className={cn(
                      "group grid overflow-hidden rounded-[28px] border border-stone-200 no-underline transition-colors hover:border-stone-300",
                      flip
                        ? "lg:grid-cols-[1.2fr_0.8fr]"
                        : "lg:grid-cols-[0.8fr_1.2fr]",
                    )}
                  >
                    <div
                      className={cn(
                        "relative overflow-hidden px-8 pt-8",
                        flip
                          ? "bg-[linear-gradient(200deg,#44b4ff_0%,#2563eb_45%,#1a0d8a_100%)] lg:order-2"
                          : "bg-[linear-gradient(160deg,#44b4ff_0%,#2563eb_45%,#1a0d8a_100%)]",
                      )}
                    >
                      <div
                        aria-hidden
                        className={cn(
                          "absolute -top-16 size-64 rounded-full bg-white/30 blur-3xl",
                          flip ? "-right-16" : "-left-16",
                        )}
                      />
                      <span className="relative block text-sm font-semibold tracking-[0.25em] text-white">
                        {story.company.toUpperCase()}
                      </span>
                      <Image
                        src={story.person.photo}
                        alt={t("photoAlt", {
                          name: story.person.name,
                          role: story.person.role,
                        })}
                        width={896}
                        height={1195}
                        sizes="(min-width: 1024px) 30vw, 90vw"
                        className="relative mt-6 aspect-[4/3.6] w-full rounded-t-[20px] object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="flex flex-col p-8 md:p-12">
                      <p className="text-sm text-stone-500">
                        {jsxText((v) => t.rich("meta", v), {
                          company: story.company,
                          industry: story.industry,
                        })}
                      </p>
                      <blockquote className="mt-4 text-2xl leading-snug font-medium tracking-tight text-black md:text-[2rem]">
                        {jsxText((v) => stories.rich("quoted", v), {
                          text: story.quote,
                        })}
                      </blockquote>
                      <p className="mt-4 text-stone-600">
                        <span className="font-medium text-black">
                          {story.person.name}
                        </span>
                        , {story.person.role}
                      </p>
                      <p className="mt-6 flex-1 text-stone-600">
                        {story.summary}
                      </p>
                      <span className="mt-8 inline-flex items-center gap-1 text-sm font-medium text-blue-700">
                        {t("read")}
                        <ArrowRight
                          aria-hidden
                          className="size-4 transition-transform group-hover:translate-x-1"
                        />
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>

          <p className="mt-12 text-stone-600">
            {jsxText((v) => t.rich("share", v), {
              name,
              link: (chunks) => (
                <Link
                  href="/contact-us"
                  className="text-blue-700 underline-offset-4 hover:underline"
                >
                  {chunks}
                </Link>
              ),
            })}
          </p>
        </div>
        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
