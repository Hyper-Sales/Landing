"use client";
import Link from "next/link";

import { menuItems } from "@/lib/constants";

export function DesktopNav() {
  return (
    <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 rounded-full bg-white/70 px-8 py-3 backdrop-blur-md lg:flex">
      {menuItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="text-[16px] font-normal tracking-tight whitespace-nowrap text-black no-underline transition-opacity hover:opacity-70"
        >
          {item.name}
        </Link>
      ))}
    </nav>
  );
}
