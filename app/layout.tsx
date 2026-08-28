import { Geist_Mono, Google_Sans, Inter, Roboto } from "next/font/google";
import localFont from "next/font/local";
import { Toaster } from "sonner";

import "./globals.css";
import { HeaderExperimental } from "@/components/Header/index";
import { clientEnv } from "@/lib/env";

import type { Metadata } from "next";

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

const untitledSans = localFont({
  variable: "--font-untitled-sans",
  src: [
    {
      path: "../public/fonts/untitled-sans/TestUntitledSans-Light-BF664576c40f710.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/untitled-sans/TestUntitledSans-LightItalic-BF664576c3f40a6.otf",
      weight: "300",
      style: "italic",
    },
    {
      path: "../public/fonts/untitled-sans/TestUntitledSans-Regular-BF664576c4080d1.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/untitled-sans/TestUntitledSans-RegularItalic-BF664576c41a34a.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../public/fonts/untitled-sans/TestUntitledSans-Medium-BF664576c414505.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/untitled-sans/TestUntitledSans-MediumItalic-BF664576c428ddc.otf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../public/fonts/untitled-sans/TestUntitledSans-Bold-BF664576c3d01a7.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/untitled-sans/TestUntitledSans-BoldItalic-BF664576c4430eb.otf",
      weight: "700",
      style: "italic",
    },
    {
      path: "../public/fonts/untitled-sans/TestUntitledSans-Black-BF664576c3cc132.otf",
      weight: "900",
      style: "normal",
    },
    {
      path: "../public/fonts/untitled-sans/TestUntitledSans-BlackItalic-BF664576c40273c.otf",
      weight: "900",
      style: "italic",
    },
  ],
});

const untitledSerif = localFont({
  variable: "--font-untitled-serif",
  src: [
    {
      path: "../public/fonts/untitled-sans/TestUntitledSerif-Regular-BF664576c34dded.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/untitled-sans/TestUntitledSerif-RegularItalic-BF664576c41aee1.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../public/fonts/untitled-sans/TestUntitledSerif-Medium-BF664576c3b2971.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/untitled-sans/TestUntitledSerif-MediumItalic-BF664576c404f28.otf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../public/fonts/untitled-sans/TestUntitledSerif-Bold-BF664576c439263.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/untitled-sans/TestUntitledSerif-BoldItalic-BF664576c404f54.otf",
      weight: "700",
      style: "italic",
    },
  ],
});

const denton = localFont({
  variable: "--font-denton",
  src: [
    {
      path: "../public/fonts/denton/DentonCondensedTest-Thin.otf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../public/fonts/denton/DentonCondensedTest-ThinItalic.otf",
      weight: "100",
      style: "italic",
    },
    {
      path: "../public/fonts/denton/DentonCondensedTest-Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/denton/DentonCondensedTest-LightItalic.otf",
      weight: "300",
      style: "italic",
    },
    {
      path: "../public/fonts/denton/DentonCondensedTest-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/denton/DentonCondensedTest-RegularItalic.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../public/fonts/denton/DentonCondensedTest-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/denton/DentonCondensedTest-MediumItalic.otf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../public/fonts/denton/DentonCondensedTest-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/denton/DentonCondensedTest-BoldItalic.otf",
      weight: "700",
      style: "italic",
    },
    {
      path: "../public/fonts/denton/DentonCondensedTest-ExtraBold.otf",
      weight: "800",
      style: "normal",
    },
    {
      path: "../public/fonts/denton/DentonCondensedTest-ExtraBoldItalic.otf",
      weight: "800",
      style: "italic",
    },
    {
      path: "../public/fonts/denton/DentonCondensedTest-Black.otf",
      weight: "900",
      style: "normal",
    },
    {
      path: "../public/fonts/denton/DentonCondensedTest-BlackItalic.otf",
      weight: "900",
      style: "italic",
    },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(clientEnv.NEXT_PUBLIC_URL),
  title: {
    default: clientEnv.NEXT_PUBLIC_PROJECT_NAME,
    template: `%s | ${clientEnv.NEXT_PUBLIC_PROJECT_NAME}`,
  },
  description:
    "Launch human-like voice agents that manage your entire customer journey. Easy setup, infinite possibilities, and a voice your customers will appreciate.",
  keywords: [
    "AI voice agents",
    "customer service AI",
    "voice automation",
    "no-code AI",
    "AI sales agents",
    "conversational AI",
    clientEnv.NEXT_PUBLIC_PROJECT_NAME,
  ],
  openGraph: {
    title: {
      default: clientEnv.NEXT_PUBLIC_PROJECT_NAME,
      template: `%s | ${clientEnv.NEXT_PUBLIC_PROJECT_NAME}`,
    },
    description:
      "Launch human-like voice agents that manage your entire customer journey. Easy setup, infinite possibilities.",
    url: clientEnv.NEXT_PUBLIC_URL,
    siteName: clientEnv.NEXT_PUBLIC_PROJECT_NAME,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: clientEnv.NEXT_PUBLIC_PROJECT_NAME,
    description:
      "Launch human-like voice agents that manage your entire customer journey. Easy setup, infinite possibilities.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${roboto.variable} ${inter.variable} ${googleSans.variable} ${geistMono.variable} ${denton.variable} ${untitledSans.variable} ${untitledSerif.variable} antialiased`}
      >
        <Toaster position="top-right" richColors />
        <HeaderExperimental />
        {children}
      </body>
    </html>
  );
}
