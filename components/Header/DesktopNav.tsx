"use client";
import Link from "next/link";
import { menuItems } from "@/lib/constants";

export function DesktopNav() {
  return (
    <nav className="hidden lg:flex items-center gap-7 px-8 py-3 rounded-full backdrop-blur-md bg-white/70 absolute left-1/2 -translate-x-1/2">
      {menuItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="text-[16px] font-normal  tracking-tight text-black hover:opacity-70 transition-opacity no-underline whitespace-nowrap"
        >
          {item.name}
        </Link>
      ))}
    </nav>
  );
}
