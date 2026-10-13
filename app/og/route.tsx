import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { rtlWords } from "./visual-order";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

import type { NextRequest } from "next/server";

/**
 * The share card for links to the site (1200×630): the page's title on the
 * brand blue, with the blue logo (the rounded square, as in the header). Every page points to it through pageMetadata()
 * in lib/seo.ts, with its title in `?title=` (and `&lang=he` for Hebrew
 * pages, which get Heebo and a right-to-left card).
 */

const SIZE = { width: 1200, height: 630 };
const DOMAIN = new URL(SITE_URL).host.replace(/^www\./, "");

const heeboFont = async (file: string, weight: 400 | 600) => ({
  name: "Heebo",
  data: await readFile(join(process.cwd(), "public/fonts/heebo", file)),
  weight,
  style: "normal" as const,
});

export async function GET(request: NextRequest) {
  const raw = request.nextUrl.searchParams.get("title") ?? SITE_NAME;
  const title = raw.length > 110 ? `${raw.slice(0, 107)}…` : raw;
  const hebrew = request.nextUrl.searchParams.get("lang") === "he";
  const logo = await readFile(
    join(process.cwd(), "public/press/logos/hyper-logo-square.png"),
  );
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  const titleSize = title.length > 60 ? 60 : 72;

  if (hebrew) {
    // Satori draws text left to right only: see ./visual-order.ts.
    const words = (text: string) =>
      rtlWords(text).map((word, i) => (
        <div key={i} style={{ display: "flex", whiteSpace: "pre" }}>
          {word}
        </div>
      ));
    return new ImageResponse(
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "flex-end",
          padding: "72px 80px",
          background: "linear-gradient(225deg, #0d3897 0%, #1447e6 100%)",
          color: "white",
          fontFamily: "Heebo",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "row-reverse",
            alignItems: "center",
            gap: 22,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} alt="" width={84} height={84} />
          <span style={{ fontSize: 44, fontWeight: 600 }}>{SITE_NAME}</span>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "row-reverse",
            flexWrap: "wrap",
            columnGap: Math.round(titleSize * 0.26),
            fontSize: titleSize,
            fontWeight: 600,
            lineHeight: 1.15,
            maxWidth: 1000,
          }}
        >
          {words(title)}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "row-reverse",
            columnGap: 8,
            fontSize: 30,
            color: "#bcd3ff",
          }}
        >
          {words(`סוכנים קוליים מבוססי AI · ${DOMAIN}`)}
        </div>
      </div>,
      {
        ...SIZE,
        fonts: await Promise.all([
          heeboFont("heebo-hebrew-400-normal.woff", 400),
          heeboFont("heebo-latin-400-normal.woff", 400),
          heeboFont("heebo-hebrew-600-normal.woff", 600),
          heeboFont("heebo-latin-600-normal.woff", 600),
        ]),
        headers: {
          "Cache-Control":
            "public, max-age=86400, stale-while-revalidate=604800",
        },
      },
    );
  }

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: "linear-gradient(135deg, #0d3897 0%, #1447e6 100%)",
        color: "white",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} alt="" width={84} height={84} />
        <span style={{ fontSize: 44, fontWeight: 600 }}>{SITE_NAME}</span>
      </div>
      <div
        style={{
          display: "flex",
          fontSize: titleSize,
          fontWeight: 600,
          lineHeight: 1.08,
          letterSpacing: "-0.02em",
          maxWidth: 1000,
        }}
      >
        {title}
      </div>
      <div style={{ display: "flex", fontSize: 30, color: "#bcd3ff" }}>
        AI voice agents · {DOMAIN}
      </div>
    </div>,
    {
      ...SIZE,
      headers: {
        "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      },
    },
  );
}
