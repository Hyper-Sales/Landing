import { readFile } from "node:fs/promises";
import { basename, join } from "node:path";

import type { NextRequest } from "next/server";

/**
 * The files in public/images/pricing/{light,dark} as /pricing/<file>, with
 * `?theme=dark` for the dark-background version (light by default).
 */
export async function GET(
  request: NextRequest,
  ctx: RouteContext<"/pricing/[file]">,
) {
  const { file } = await ctx.params;
  const theme =
    request.nextUrl.searchParams.get("theme") === "dark" ? "dark" : "light";
  const path = join(
    process.cwd(),
    "public/images/pricing",
    theme,
    basename(file),
  );

  try {
    const svg = await readFile(path, "utf8");
    return new Response(svg, {
      headers: {
        "Content-Type": "image/svg+xml",
        "Cache-Control": "public, max-age=86400",
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
