"use client";

import gsap from "gsap";
import { Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import { toast } from "sonner";

import { PrimaryButton } from "./PrimaryButton";
import { SectionDescription } from "./SectionDescription";
import { SectionHeading } from "./SectionHeading";
import { DotPattern } from "@/components/ui/dot-pattern";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { useIsMobile } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

function MarqueeItemBlue() {
  return (
    <span className="flex shrink-0 flex-row items-center px-4 sm:px-6 md:px-10">
      <span className="font-sans text-[3rem] leading-none font-medium whitespace-nowrap text-blue-600 sm:text-[5rem] md:text-[6rem] lg:text-[8rem] xl:text-[8.5rem]">
        +972 53-7190123
      </span>

      <Phone className="ms-10 size-12 shrink-0 text-blue-700 sm:size-24 md:size-28 lg:size-32" />
    </span>
  );
}

/**
 * Positions the cursor bubble. Visibility is left to CSS `:hover` — a JS
 * enter/leave pair can desync and leave the bubble stuck open, since scroll or
 * resize can move the container out from under a stationary pointer without
 * firing `mouseleave`.
 *
 * Returns cleanup fn.
 */
function setupCursor(container: HTMLDivElement, cursor: HTMLDivElement) {
  // quickTo caches the tween internally — no new tween created per mousemove
  const quickX = gsap.quickTo(cursor, "x", {
    duration: 0.35,
    ease: "power2.out",
  });
  const quickY = gsap.quickTo(cursor, "y", {
    duration: 0.35,
    ease: "power2.out",
  });

  // Cache rect; only invalidate on resize/scroll, not on every mousemove
  let rect = container.getBoundingClientRect();
  const refreshRect = () => {
    rect = container.getBoundingClientRect();
  };

  // Snap on the first move of a hover so the bubble doesn't fly in from
  // wherever the previous hover left it.
  let snapNext = true;
  const onEnter = () => {
    refreshRect();
    snapNext = true;
  };

  const onMove = (e: MouseEvent) => {
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (snapNext) {
      snapNext = false;
      gsap.set(cursor, { x, y });
      return;
    }

    quickX(x);
    quickY(y);
  };

  container.addEventListener("mouseenter", onEnter);
  container.addEventListener("mousemove", onMove);
  window.addEventListener("resize", refreshRect, { passive: true });
  window.addEventListener("scroll", refreshRect, { passive: true });

  return () => {
    container.removeEventListener("mouseenter", onEnter);
    container.removeEventListener("mousemove", onMove);
    window.removeEventListener("resize", refreshRect);
    window.removeEventListener("scroll", refreshRect);
  };
}

export function FinalCTADot() {
  const t = useTranslations("Home.finalCta");
  const isMobile = useIsMobile();
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const [sectionRef, isIntersecting] = useIntersectionObserver({
    threshold: 0.1,
  });

  const animationState = isIntersecting ? "running" : "paused";

  useEffect(() => {
    const container = containerRef.current;
    const cursor = cursorRef.current;
    if (!container || !cursor) return;
    return setupCursor(container, cursor);
  }, []);

  async function makeCall() {
    if (isMobile) {
      window.open("tel:+972537190123", "_self");
    }
    await navigator.clipboard.writeText("+972537190123");
    toast.success(t("copied"));
  }

  return (
    <div
      ref={sectionRef as React.RefObject<HTMLDivElement>}
      className="flex w-full flex-col gap-8 px-4 py-36 md:px-13"
      id="final-cta"
    >
      <div className="mb-12 flex w-full flex-col items-center">
        <SectionHeading className="mb-6">
          {t.rich("title", {
            blue: (chunks) => <span className="text-blue-700">{chunks}</span>,
          })}
        </SectionHeading>
        <SectionDescription className="mb-12 max-w-2xl leading-relaxed">
          {t("description")}
        </SectionDescription>
        <PrimaryButton
          text={t("callMe")}
          onClick={makeCall}
          className="px-5 py-3 text-lg shadow-none"
        />
      </div>

      <div
        ref={containerRef}
        className="group relative flex h-[200px] w-full cursor-pointer items-center overflow-hidden rounded-3xl bg-neutral-100 sm:h-[350px] md:h-[400px] lg:h-[500px]"
        onClick={makeCall}
        // The number strip runs the same way in every language.
        dir="ltr"
      >
        <DotPattern
          width={28}
          height={28}
          cr={1.5}
          className="z-0 text-blue-400/30"
        />

        {/* Cursor bubble. Outer div is GSAP's alone — it parses the computed
            transform matrix on first write and re-emits it wholesale, so any
            rotate/scale here would get baked in and frozen. */}
        <div
          ref={cursorRef}
          className="pointer-events-none absolute top-0 left-0 z-20"
          style={{ transform: "translate(-50%, -50%)" }}
        >
          <div
            className={cn(
              "flex items-center justify-center text-center",
              "scale-0 -rotate-6 rounded-2xl px-6 py-3",
              "bg-blue-600 opacity-0 shadow-xl",
              "transition-[scale,opacity] delay-150 duration-300 ease-[cubic-bezier(0.34,1.6,0.64,1)]",
              "group-hover:scale-100 group-hover:opacity-100 group-hover:delay-0",
            )}
          >
            <span className="font-sans text-sm leading-tight font-semibold whitespace-nowrap text-white uppercase">
              {isMobile ? t("callMe") : t("quickDemo")}
            </span>
          </div>
        </div>

        {/* Marquee — same CSS-animation approach */}
        <div
          className={cn("relative z-10 flex flex-row", animationState)}
          style={{
            animation: "marquee 8s linear infinite",
            width: "max-content",
            willChange: "transform",
          }}
        >
          <MarqueeItemBlue />
          <MarqueeItemBlue />
          <MarqueeItemBlue />
        </div>
      </div>
    </div>
  );
}
