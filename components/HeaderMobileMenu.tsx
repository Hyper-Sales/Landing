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
      className="relative z-20 flex lg:hidden items-center justify-center p-2 rounded-lg border-none bg-transparent cursor-pointer transition-all duration-200 hover:scale-105 active:scale-95"
    >
      <Menu
        className={`w-5 h-5 text-gray-500 transition-all duration-300 ${
          isOpen ? "rotate-180 scale-0 opacity-0" : ""
        }`}
      />
      <X
        className={`w-5 h-5 text-gray-500 absolute inset-0 m-auto transition-all duration-300 ${
          isOpen
            ? "rotate-0 scale-100 opacity-100"
            : "-rotate-180 scale-0 opacity-0"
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
    <div className="w-full mt-4 flex flex-col items-stretch px-6 py-6 animate-[slideDown_0.3s_ease-out]">
      <ul className="list-none m-0 p-0 flex flex-col gap-5 text-base">
        {menuItems.map((item) => (
          <li
            key={item.href}
            className="py-2 border-b border-white/10 last:border-b-0"
          >
            <Link
              href={item.href}
              onClick={onClose}
              className="block px-3 py-2 rounded-lg no-underline font-medium text-gray-600 transition-all duration-200 hover:text-blue-600 hover:bg-white/10 hover:translate-x-1"
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-2 w-full mt-2 pt-4 border-t border-white/10">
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
          className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium no-underline transition-all duration-200 hover:bg-blue-700 active:scale-95"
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
