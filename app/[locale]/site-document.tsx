import { getTranslations } from "next-intl/server";
import { Geist_Mono, Google_Sans, Inter, Roboto } from "next/font/google";
import localFont from "next/font/local";
import { preload } from "react-dom";
import { Toaster } from "sonner";

import "../globals.css";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { HeaderExperimental } from "@/components/Header/index";
import { JsonLd } from "@/components/JsonLd";
import { VerifiedPhoneProvider } from "@/components/LiveDemo/contexts/VerifiedPhone";
import { DirectionProvider } from "@/i18n/direction-provider";
import { IntlProvider } from "@/i18n/intl-provider";
import { TIME_ZONE, type Locale } from "@/i18n/routing";
import { getFeaturedPost } from "@/lib/posts";
import { getAllRoles } from "@/lib/roles";
import { siteJsonLd } from "@/lib/seo";

import type { Messages } from "next-intl";

/*
 * The document every page is drawn in: <html>, fonts, the header and the
 * site's structured data. Shared by app/[locale]/layout.tsx and the root
 * 404 (app/not-found.tsx), so it takes its language and words as props and
 * never reads them from the request: Next renders the root 404 with every
 * page, and a request read there would change every page's language.
 */

const googleSans = Google_Sans({
  variable: "--font-google-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

// Heebo is Hebrew pages' only font: globals.css declares it and points
// every font variable at it under html[lang="he"]. Its Hebrew and Latin
// files (spaces and the line-break marks are Latin) are preloaded on Hebrew
// pages only, so the text doesn't re-wrap when it arrives, and English
// pages never download it.
const HEEBO_FIRST_PAINT = [
  "/fonts/heebo/heebo-hebrew-86c8c589.woff2",
  "/fonts/heebo/heebo-latin-1c9ef42b.woff2",
];

const untitledSans = localFont({
  variable: "--font-untitled-sans",
  src: [
    {
      path: "../../public/fonts/untitled-sans/TestUntitledSans-Light-BF664576c40f710.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/untitled-sans/TestUntitledSans-LightItalic-BF664576c3f40a6.otf",
      weight: "300",
      style: "italic",
    },
    {
      path: "../../public/fonts/untitled-sans/TestUntitledSans-Regular-BF664576c4080d1.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/untitled-sans/TestUntitledSans-RegularItalic-BF664576c41a34a.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../../public/fonts/untitled-sans/TestUntitledSans-Medium-BF664576c414505.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/untitled-sans/TestUntitledSans-MediumItalic-BF664576c428ddc.otf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../../public/fonts/untitled-sans/TestUntitledSans-Bold-BF664576c3d01a7.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/untitled-sans/TestUntitledSans-BoldItalic-BF664576c4430eb.otf",
      weight: "700",
      style: "italic",
    },
    {
      path: "../../public/fonts/untitled-sans/TestUntitledSans-Black-BF664576c3cc132.otf",
      weight: "900",
      style: "normal",
    },
    {
      path: "../../public/fonts/untitled-sans/TestUntitledSans-BlackItalic-BF664576c40273c.otf",
      weight: "900",
      style: "italic",
    },
  ],
});

const untitledSerif = localFont({
  variable: "--font-untitled-serif",
  src: [
    {
      path: "../../public/fonts/untitled-sans/TestUntitledSerif-Regular-BF664576c34dded.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/untitled-sans/TestUntitledSerif-RegularItalic-BF664576c41aee1.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../../public/fonts/untitled-sans/TestUntitledSerif-Medium-BF664576c3b2971.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/untitled-sans/TestUntitledSerif-MediumItalic-BF664576c404f28.otf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../../public/fonts/untitled-sans/TestUntitledSerif-Bold-BF664576c439263.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/untitled-sans/TestUntitledSerif-BoldItalic-BF664576c404f54.otf",
      weight: "700",
      style: "italic",
    },
  ],
});

const denton = localFont({
  variable: "--font-denton",
  src: [
    {
      path: "../../public/fonts/denton/DentonCondensedTest-Thin.otf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../public/fonts/denton/DentonCondensedTest-ThinItalic.otf",
      weight: "100",
      style: "italic",
    },
    {
      path: "../../public/fonts/denton/DentonCondensedTest-Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/denton/DentonCondensedTest-LightItalic.otf",
      weight: "300",
      style: "italic",
    },
    {
      path: "../../public/fonts/denton/DentonCondensedTest-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/denton/DentonCondensedTest-RegularItalic.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../../public/fonts/denton/DentonCondensedTest-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/denton/DentonCondensedTest-MediumItalic.otf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../../public/fonts/denton/DentonCondensedTest-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/denton/DentonCondensedTest-BoldItalic.otf",
      weight: "700",
      style: "italic",
    },
    {
      path: "../../public/fonts/denton/DentonCondensedTest-ExtraBold.otf",
      weight: "800",
      style: "normal",
    },
    {
      path: "../../public/fonts/denton/DentonCondensedTest-ExtraBoldItalic.otf",
      weight: "800",
      style: "italic",
    },
    {
      path: "../../public/fonts/denton/DentonCondensedTest-Black.otf",
      weight: "900",
      style: "normal",
    },
    {
      path: "../../public/fonts/denton/DentonCondensedTest-BlackItalic.otf",
      weight: "900",
      style: "italic",
    },
  ],
});

/** What the header and the structured data need, in one language. */
export async function siteChrome(locale: Locale) {
  const seo = await getTranslations({ locale, namespace: "Seo" });
  const blog = await getTranslations({ locale, namespace: "Blog" });

  // Shown in the header's Resources menu.
  const post = getFeaturedPost(locale);
  const featuredPost = post && {
    title: post.title,
    description: post.description,
    href: `/blog/${post.slug}`,
    category: blog(`categories.${post.category}`),
    cover: post.cover,
  };
  return {
    orgDescription: seo("orgDescription"),
    featuredPost,
    // Careers carries a "We're hiring" tag only while a role is open.
    hiring: getAllRoles(locale).length > 0,
  };
}

export function SiteDocument({
  locale,
  messages,
  orgDescription,
  featuredPost,
  hiring,
  children,
}: Awaited<ReturnType<typeof siteChrome>> & {
  locale: Locale;
  /** The words client components on every page read. */
  messages: Partial<Messages>;
  children: React.ReactNode;
}) {
  if (locale === "he")
    for (const href of HEEBO_FIRST_PAINT)
      preload(href, {
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
        // Ahead of the other fonts' preloads, which Hebrew pages don't use.
        fetchPriority: "high",
      });
  return (
    <html lang={locale} dir={locale === "he" ? "rtl" : undefined}>
      <body
        className={`${roboto.variable} ${inter.variable} ${googleSans.variable} ${geistMono.variable} ${denton.variable} ${untitledSans.variable} ${untitledSerif.variable} antialiased`}
      >
        <JsonLd data={siteJsonLd(orgDescription)} />
        <IntlProvider locale={locale} messages={messages} timeZone={TIME_ZONE}>
          <DirectionProvider dir={locale === "he" ? "rtl" : "ltr"}>
            <Toaster position="top-right" richColors />
            <AnnouncementBar />
            <HeaderExperimental featuredPost={featuredPost} hiring={hiring} />
            {/* Verify a phone once for every live demo, until refresh. */}
            <VerifiedPhoneProvider>{children}</VerifiedPhoneProvider>
          </DirectionProvider>
        </IntlProvider>
      </body>
    </html>
  );
}
