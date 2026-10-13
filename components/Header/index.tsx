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
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { LoginButton, SignupButton } from "../AuthActionButtons";
import { DesktopNav } from "./DesktopNav";
import { MobileMenu } from "./MobileMenu";
import { useAnnouncementHeight } from "@/components/AnnouncementBar";
import { useIsMobile } from "@/hooks/useMediaQuery";
import { Link } from "@/i18n/navigation";
import { clientEnv } from "@/lib/env";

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
      className="page-width fixed top-0 right-0 left-0 z-50 flex items-center justify-between py-4"
    >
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
          className="shrink-0 whitespace-nowrap max-md:px-3.5 max-md:py-2 max-md:text-[13px]"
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
