import { createNavigation } from "next-intl/navigation";

import { routing } from "./routing";

/**
 * Locale-aware versions of Next's navigation: `Link` and `redirect` add the
 * current language's prefix to a path, `usePathname` returns the path
 * without it.
 */
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
