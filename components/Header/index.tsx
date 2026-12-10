"use client";
import { Menu, X } from "lucide-react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { LoginButton, SignupButton } from "../AuthActionButtons";
import { DesktopNav } from "./DesktopNav";
import { MobileMenu } from "./MobileMenu";
import { useAnnouncementHeight } from "@/components/AnnouncementBar";
import { useIsMobile } from "@/hooks/useMediaQuery";
import { Link } from "@/i18n/navigation";
import { clientEnv } from "@/lib/env";
import { cn } from "@/lib/utils";

import type { NavFeaturedPost } from "@/lib/navigation";

interface MobileMenuBtnProps {
  isOpen: boolean;
  onToggle: () => void;
}

function MobileMenuBtn({ isOpen, onToggle }: MobileMenuBtnProps) {
  const t = useTranslations("Header");
  return (
    <button
      className="z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/70 text-black backdrop-blur-md transition-colors hover:bg-white/90 lg:hidden"
      onClick={onToggle}
      aria-label={isOpen ? t("closeMenu") : t("openMenu")}
      aria-expanded={isOpen}
    >
      {isOpen ? <X size={20} /> : <Menu size={20} />}
    </button>
  );
}

export function HeaderExperimental({
  featuredPost,
  hiring = false,
}: {
  featuredPost?: NavFeaturedPost;
  /** A role is open, so Careers shows "We're hiring". */
  hiring?: boolean;
}) {
  const t = useTranslations("Header");
  const isMobile = useIsMobile();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDesktopMenuOpen, setIsDesktopMenuOpen] = useState(false);
  const isMenuOpen = isMobileMenuOpen || isDesktopMenuOpen;
  const { scrollY } = useScroll();
  // Sit below the announcement bar at the top of the page (the homepage is
  // the only one with it), and move up to the top edge as it scrolls away.
  const barHeight = useAnnouncementHeight();
  const bar = useMotionValue(barHeight);
  useEffect(() => {
    bar.set(barHeight);
  }, [bar, barHeight]);
  const top = useTransform([scrollY, bar], ([y, h]: number[]) =>
    Math.max(0, h - y),
  );

  const yOffset = useMotionValue(0);
  const prevY = useRef(0);

  const smoothY = useSpring(yOffset, {
    stiffness: 300,
    damping: 30,
    mass: 1,
  });

  // White text while the header is over a dark hero (a section marked
  // `data-header-tone="dark"`, e.g. SolutionHero), black everywhere else.
  const pathname = usePathname();
  const [overDark, setOverDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const checkTone = useCallback(() => {
    setScrolled(window.scrollY > 0);
    const line = 40;
    setOverDark(
      Array.from(document.querySelectorAll('[data-header-tone="dark"]')).some(
        (element) => {
          const { top, bottom } = element.getBoundingClientRect();
          return top <= line && bottom >= line;
        },
      ),
    );
  }, []);
  useEffect(() => {
    checkTone();
    const frame = requestAnimationFrame(checkTone);
    window.addEventListener("resize", checkTone);
    window.addEventListener("scroll", checkTone, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", checkTone);
      window.removeEventListener("scroll", checkTone);
    };
  }, [checkTone, pathname]);
  const dark = overDark && !isMobileMenuOpen;

  useMotionValueEvent(scrollY, "change", (latest) => {
    const dy = latest - prevY.current;
    prevY.current = latest;

    if (isMenuOpen) {
      yOffset.set(0);
      return;
    }

    if (latest <= 0) {
      yOffset.set(0);
      return;
    }

    const scrollSpeedMultiplier = 0.4;

    let newOffset = yOffset.get() - dy * scrollSpeedMultiplier;

    newOffset = Math.max(-100, Math.min(0, newOffset));

    yOffset.set(newOffset);
  });

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  const router = useRouter();

  return (
    <motion.header
      style={{ y: isMobile || isMenuOpen ? 0 : smoothY, top }}
      data-tone={dark ? "dark" : "light"}
      className="group/header page-width fixed top-0 right-0 left-0 z-50 flex items-center justify-between py-4"
    >
      {/* Phones keep the header on screen, so once scrolled it gets a
          backing (no blur filter) to keep the page from showing through. */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 transition-[opacity,background-color] duration-200 md:hidden",
          scrolled ? "opacity-100" : "opacity-0",
          dark ? "bg-[#060a1c]/70" : "bg-white/90",
        )}
      />
      <Link
        href="/"
        className="z-20 flex cursor-pointer items-center gap-2 rounded-lg bg-[#262262] px-2 py-1.5 font-roboto text-2xl font-medium tracking-tighter no-underline"
      >
        <Image
          src="/images/logos/logo.svg"
          alt={t("logoAlt", { name: clientEnv.NEXT_PUBLIC_PROJECT_NAME })}
          width={24}
          height={24}
        />
      </Link>

      <DesktopNav
        featuredPost={featuredPost}
        hiring={hiring}
        onOpenChange={setIsDesktopMenuOpen}
      />

      {/* Smaller buttons below md, set in CSS so they are right on first
          paint; nowrap keeps "Sign Up" on one line at 320px. */}
      <div className="flex items-center gap-2 sm:gap-4">
        <LoginButton
          className={cn(
            "shrink-0 whitespace-nowrap max-md:px-3.5 max-md:py-2 max-md:text-[13px]",
            // Over a dark hero, no backdrop blur: its photo keeps moving.
            dark && "bg-[#060a1c]/35 backdrop-blur-none",
          )}
          colors={dark ? { text: "#ffffff", background: "#1447e6" } : undefined}
          text={t("login")}
          url={`${clientEnv.NEXT_PUBLIC_APP_URL}/login`}
        />
        <SignupButton
          label={t("signUp")}
          className="shrink-0 whitespace-nowrap max-md:px-4 max-md:py-2.5 max-md:text-sm"
          onClick={() => router.push(`${clientEnv.NEXT_PUBLIC_APP_URL}/signup`)}
        />
        <MobileMenuBtn
          isOpen={isMobileMenuOpen}
          onToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        />
      </div>

      <MobileMenu
        featuredPost={featuredPost}
        hiring={hiring}
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </motion.header>
  );
}
