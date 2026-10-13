import { setRequestLocale } from "next-intl/server";
import { Source_Serif_4 } from "next/font/google";

import Footer from "@/components/Footer";
import { ClientMessages } from "@/i18n/client-messages";
import { toLocale } from "@/i18n/routing";

/** The article face, loaded here so landing pages never preload it. */
const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  display: "swap",
});

/**
 * Shared shell for the blog, careers, press and program pages. The
 * `editorial` class scopes the design tokens these pages were built on
 * (see app/globals.css), so they render as designed without changing
 * the tokens the landing pages use.
 */
export default async function EditorialLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale(toLocale((await params).locale));
  return (
    <div className="flex min-h-screen flex-col">
      {/* flex-1 rather than min-h-screen on main: the footer still sits
          at the bottom of a short page, without a viewport-tall gap
          above it on large displays. */}
      <main
        className={`editorial ${sourceSerif.variable} flex-1 bg-white pt-28 md:pt-32`}
      >
        {/* Post charts and code blocks read these. */}
        <ClientMessages namespaces={["Mdx"]}>{children}</ClientMessages>
      </main>
      <Footer />
    </div>
  );
}
