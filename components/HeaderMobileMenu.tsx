"use client";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

interface MenuItem {
  name: string;
  href: string;
}

interface HeaderMobileMenuProps {
  menuItems: MenuItem[];
  applicationUrl: string | undefined;
}

function Trigger({
  isOpen,
  onToggle,
}: {
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      onClick={onToggle}
      aria-label={isOpen ? "Close Menu" : "Open Menu"}
      className="relative z-20 flex cursor-pointer items-center justify-center rounded-lg border-none bg-transparent p-2 transition-all duration-200 hover:scale-105 active:scale-95 lg:hidden"
    >
      <Menu
        className={`h-5 w-5 text-gray-500 transition-all duration-300 ${
          isOpen ? "scale-0 rotate-180 opacity-0" : ""
        }`}
      />
      <X
        className={`absolute inset-0 m-auto h-5 w-5 text-gray-500 transition-all duration-300 ${
          isOpen
            ? "scale-100 rotate-0 opacity-100"
            : "scale-0 -rotate-180 opacity-0"
        }`}
      />
    </button>
  );
}

function MobileMenuDropdown({
  menuItems,
  applicationUrl,
  onClose,
}: {
  menuItems: MenuItem[];
  applicationUrl: string | undefined;
  onClose: () => void;
}) {
  return (
    <div className="mt-4 flex w-full animate-[slideDown_0.3s_ease-out] flex-col items-stretch px-6 py-6">
      <ul className="m-0 flex list-none flex-col gap-5 p-0 text-base">
        {menuItems.map((item) => (
          <li
            key={item.href}
            className="border-b border-white/10 py-2 last:border-b-0"
          >
            <Link
              href={item.href}
              onClick={onClose}
              className="block rounded-lg px-3 py-2 font-medium text-gray-600 no-underline transition-all duration-200 hover:translate-x-1 hover:bg-white/10 hover:text-blue-600"
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-2 flex w-full flex-col items-center justify-center gap-2 border-t border-white/10 pt-4 sm:flex-row">
        <Link
          href={`${applicationUrl}/login`}
          target="_blank"
          className="text-black no-underline transition-colors duration-200 hover:text-blue-600 hover:underline"
        >
          Login
        </Link>
        <Link
          href="#cal-section"
          onClick={onClose}
          className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white no-underline transition-all duration-200 hover:bg-blue-700 active:scale-95"
        >
          Schedule a Demo
        </Link>
      </div>
    </div>
  );
}

export function HeaderMobileMenu({
  menuItems,
  applicationUrl,
}: HeaderMobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Trigger isOpen={isOpen} onToggle={() => setIsOpen((prev) => !prev)} />
      {isOpen && (
        <MobileMenuDropdown
          menuItems={menuItems}
          applicationUrl={applicationUrl}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
