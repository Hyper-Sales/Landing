"use client";

import { Direction } from "radix-ui";

/**
 * Tells Radix components (tabs, menus, accordions) the page's direction.
 * They assume left to right otherwise, and stamp dir="ltr" on themselves.
 */
export function DirectionProvider({
  dir,
  children,
}: {
  dir: "ltr" | "rtl";
  children: React.ReactNode;
}) {
  return <Direction.Provider dir={dir}>{children}</Direction.Provider>;
}
