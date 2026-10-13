import createMiddleware from "next-intl/middleware";

import { routing } from "./i18n/routing";

/** Serves each page in the language its address asks for (see i18n/routing.ts). */
export default createMiddleware(routing);

export const config = {
  // Everything except the API, the share-card route, Next's own files and
  // files with an extension (sitemap.xml, robots.txt, images…).
  matcher: "/((?!api|og|_next|_vercel|.*\\..*).*)",
};
