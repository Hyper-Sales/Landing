"use client";

import { Phone, User } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils";

/**
 * The phone's Dynamic Island: idle, ringing with an incoming call, or a
 * call in progress. The springs are SmoothUI's dynamic-island's (stiffness
 * 240, damping 28, bounce .5, content in after 80 ms; components/smoothui),
 * but the island sizes itself with width and height rather than `layout`:
 * layout animations measure the screen, and these phones are scaled by
 * their cards, so they would land at the wrong size.
 *
 * Sizes in px at the phone's full size: the 2026 Pro Max's island is
 * smaller than before (Face ID partly moved under the screen); about
 * 14 mm, 84 × 37.
 */

export type IslandView = "idle" | "ring" | "call";

const SIZES: Record<IslandView, { width: number; height: number }> = {
  idle: { width: 84, height: 37 },
  ring: { width: 410, height: 84 },
  call: { width: 176, height: 37 },
};

const SPRING = {
  type: "spring",
  stiffness: 240,
  damping: 28,
  bounce: 0.5,
} as const;

/** Bars that move with the call, drawn from its clock (same on the server). */
export function CallBars({
  elapsed,
  className,
  color = "#30d158",
}: {
  elapsed: number;
  className?: string;
  color?: string;
}) {
  return (
    <span className={cn("flex items-center gap-[3px]", className)}>
      {[0, 1, 2, 3, 4].map((i) => (
        <span
          key={i}
          className="w-[3px] rounded-full transition-[height] duration-100 ease-linear"
          style={{
            background: color,
            height: 5 + 11 * Math.abs(Math.sin(elapsed / 150 + i * 0.9)),
          }}
        />
      ))}
    </span>
  );
}

const time = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

export function Island({
  view,
  number,
  /** Ms since the call connected, for its timer. */
  callMs = 0,
  elapsed = 0,
  /** Avi presses Accept. */
  tapping = false,
  reduced = false,
}: {
  view: IslandView;
  number: string;
  callMs?: number;
  elapsed?: number;
  tapping?: boolean;
  reduced?: boolean;
}) {
  const t = useTranslations("PhoneDeck.ui");
  const size = SIZES[view];
  return (
    <motion.div
      className="absolute top-[11px] left-1/2 z-40 overflow-hidden bg-black"
      style={{ x: "-50%" }}
      initial={false}
      animate={{
        width: size.width,
        height: size.height,
        borderRadius: size.height / 2,
      }}
      transition={reduced ? { duration: 0 } : SPRING}
    >
      <AnimatePresence initial={false} mode="popLayout">
        {view === "ring" && (
          <motion.div
            key="ring"
            className="flex h-full w-full items-center justify-between px-[14px]"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1, transition: { delay: 0.08 } }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={reduced ? { duration: 0 } : SPRING}
          >
            <span className="flex items-center gap-[12px]">
              <span className="flex size-[54px] items-center justify-center rounded-full bg-gradient-to-b from-[#a6a6ad] to-[#6e6e75]">
                <User className="size-[30px] fill-white text-white" />
              </span>
              <span className="text-start">
                <span className="block text-[14px] leading-tight text-[#9b9ba1]">
                  {t("incomingCall")}
                </span>
                <span className="block text-[19px] leading-tight font-semibold text-white">
                  {number}
                </span>
              </span>
            </span>
            <span className="flex items-center gap-[12px]">
              <span className="flex size-[50px] items-center justify-center rounded-full bg-[#ff3b30]">
                <Phone className="size-[22px] rotate-[135deg] fill-white text-white" />
              </span>
              <span className="relative flex size-[50px] items-center justify-center rounded-full bg-[#30d158]">
                {/* Accept pulses, then Avi presses it. */}
                {!reduced && (
                  <span className="absolute inset-0 animate-ping rounded-full bg-[#30d158]/50" />
                )}
                {tapping && (
                  <motion.span
                    className="absolute inset-[-6px] rounded-full bg-white"
                    initial={{ opacity: 0.55, scale: 0.3 }}
                    animate={{ opacity: 0, scale: 1.25 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                  />
                )}
                <Phone className="relative size-[22px] fill-white text-white" />
              </span>
            </span>
          </motion.div>
        )}
        {view === "call" && (
          <motion.div
            key="call"
            className="flex h-full w-full items-center justify-between px-[13px]"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1, transition: { delay: 0.08 } }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={reduced ? { duration: 0 } : SPRING}
          >
            <span className="flex items-center gap-[6px] text-[15px] font-semibold text-[#30d158] tabular-nums">
              <Phone className="size-[14px] fill-[#30d158] text-[#30d158]" />
              {time(callMs)}
            </span>
            <CallBars elapsed={elapsed} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
