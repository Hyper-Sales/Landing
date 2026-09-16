"use client";

import { Phone } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { type ReactNode, useEffect, useMemo, useRef, useState } from "react";

import { clientEnv } from "@/lib/env";

const BOUNCE_VARIANTS = {
  idle: 0.5,
  "ring-idle": 0.5,
  "idle-ring": 0.5,
  "ring-activeCall": 0.5,
  "activeCall-ring": 0.5,
  "activeCall-idle": 0.5,
  "idle-activeCall": 0.5,
} as const;

const DEFAULT_BOUNCE = 0.5;

type ExitAnimationVariant = {
  scale?: number;
  scaleX?: number;
  y?: number;
};

const ANIMATION_VARIANTS: Record<string, ExitAnimationVariant> = {
  "ring-idle": {
    scale: 0.9,
    scaleX: 0.9,
  },
  "ring-activeCall": {
    scale: 1,
  },
  "activeCall-ring": {
    scale: 1,
  },
  "activeCall-idle": {
    scale: 0.9,
    scaleX: 0.9,
  },
};

const EXIT_VARIANTS = {
  exit: (transition: ExitAnimationVariant = {}) => ({
    ...transition,
    opacity: [1, 0],
    // filter: "blur(5px)",
  }),
};

const SpeakerIcon = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 84 75"
    className={className}
    aria-hidden="true"
    focusable="false"
  >
    <path
      d="M39.389,13.769 L22.235,28.606 L11.412,28.606 L11.412,47.699 L21.989,47.699 L39.389,62.75 L39.389,13.769z"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth={5}
      strokeLinejoin="round"
    />
    <path
      d="M49.9,27.6a19.5,19.5 0 0 1 0,21.4M60.4,20.5a30,30 0 0 1 0,35.6M70.9,14a38.8,38.8 0 0 1 0,48.6"
      fill="none"
      stroke="currentColor"
      strokeWidth={4}
      strokeLinecap="round"
    />
  </svg>
);

// Idle Component with Weather
const DefaultIdle = () => {
  return (
    <motion.div className="flex h-6 items-center p-2.5" layout></motion.div>
  );
};

// Ring Component matching the image
const Ring = () => (
  <div className="flex w-full flex-row items-center justify-between p-2.5">
    {/* Left side: Logo and Caller Info */}
    <div className="flex flex-row items-center gap-2">
      {/* Logo Wrapper */}
      <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#262262] p-1.5">
        <Image
          src="/images/logos/logo.svg"
          alt={`${clientEnv.NEXT_PUBLIC_PROJECT_NAME} Logo`}
          width={32}
          height={32}
          className="h-full w-auto object-contain"
        />
      </div>

      {/* Text Info */}
      <div className="flex flex-col justify-center text-left">
        <p className="pointer-events-none mb-0.5 text-[10px] leading-tight font-medium text-[#666666]">
          Incoming call
        </p>
        <p className="pointer-events-none text-xs leading-tight font-medium tracking-tight text-white">
          {clientEnv.NEXT_PUBLIC_PROJECT_NAME}
        </p>
      </div>
    </div>

    {/* Right side: Action Buttons */}
    <div className="flex flex-row items-center gap-2">
      {/* Decline Button (Red) */}
      <button
        type="button"
        className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-[#FF3B30] transition-opacity hover:opacity-80"
        aria-label="Decline Call"
      >
        <Phone className="size-4 rotate-135 fill-white text-white" />
      </button>

      {/* Accept Button (Green) */}
      <button
        type="button"
        className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-[#34C759] transition-opacity hover:opacity-80"
        aria-label="Accept Call"
      >
        <Phone className="size-4 fill-white text-white" />
      </button>
    </div>
  </div>
);

// Active Call Component
const CallTimer = ({ isPaused = false }: { isPaused?: boolean }) => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (isPaused) {
      return;
    }

    const interval = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const formatTime = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${minutes}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <p className="pointer-events-none mb-0.5 text-[10px] leading-tight font-normal text-green-500 tabular-nums">
      {formatTime(seconds)}
    </p>
  );
};

export const ActiveCall = ({ isPaused = false }: { isPaused?: boolean }) => (
  <div className="flex w-full flex-row items-center justify-between p-2.5">
    {/* Left side: Avatar and Call Info */}
    <div className="flex flex-row items-center gap-2">
      {/* Avatar Wrapper */}
      <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#262262] p-1.5">
        <Image
          src="/images/logos/logo.svg"
          alt={`${clientEnv.NEXT_PUBLIC_PROJECT_NAME} Logo`}
          width={32}
          height={32}
          className="h-full w-auto object-contain"
        />
      </div>

      {/* Text Info */}
      <div className="flex flex-col justify-center text-left">
        {/* Call Timer */}
        <CallTimer isPaused={isPaused} />
        {/* Caller Name */}
        <p className="pointer-events-none text-xs leading-tight font-normal text-white">
          {clientEnv.NEXT_PUBLIC_PROJECT_NAME}
        </p>
      </div>
    </div>

    <div className="flex flex-row items-center gap-2">
      <button
        type="button"
        className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-[#4b4b4b] transition-opacity hover:opacity-80"
        aria-label="Toggle Speaker"
      >
        <SpeakerIcon className="size-6 text-[#9f9f9f]" />
      </button>

      {/* End Call Button (Red) */}
      <button
        type="button"
        className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-[#d94c3e] transition-opacity hover:opacity-80"
        aria-label="End Call"
      >
        <Phone className="size-4 rotate-135 fill-white text-white" />
      </button>
    </div>
  </div>
);

type View = "idle" | "ring" | "activeCall";

export interface DynamicIslandProps {
  view?: View;
  onViewChange?: (view: View) => void;
  idleContent?: ReactNode;
  ringContent?: ReactNode;
  activeCallContent?: ReactNode;
  isPaused?: boolean;
  timerResetKey?: number;
  className?: string;
}

export default function DynamicIsland({
  view: controlledView,
  idleContent,
  ringContent,
  activeCallContent,
  isPaused = false,
  timerResetKey,
  className = "",
}: DynamicIslandProps) {
  const [variantKey, setVariantKey] = useState<string>("idle");
  const shouldReduceMotion = useReducedMotion();
  const view = controlledView ?? "idle";
  const previousViewRef = useRef<View>(view);

  useEffect(() => {
    if (previousViewRef.current === view) {
      return;
    }
    setVariantKey(`${previousViewRef.current}-${view}`);
    previousViewRef.current = view;
  }, [view]);

  const content = useMemo(() => {
    switch (view) {
      case "ring":
        return ringContent ?? <Ring />;
      case "activeCall":
        return (
          activeCallContent ?? (
            <ActiveCall key={timerResetKey} isPaused={isPaused} />
          )
        );
      default:
        return idleContent ?? <DefaultIdle />;
    }
  }, [
    view,
    idleContent,
    ringContent,
    activeCallContent,
    isPaused,
    timerResetKey,
  ]);

  return (
    <div className={`h-fit w-full ${className}`}>
      <div className="relative flex h-full w-full flex-col justify-center p-2.5">
        <motion.div
          className={`mx-auto overflow-hidden rounded-full bg-black ${
            view === "ring" || view === "activeCall"
              ? "w-full max-w-90"
              : "w-fit min-w-20"
          }`}
          layout
          style={{ borderRadius: 32 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : {
                  type: "spring",
                  bounce:
                    BOUNCE_VARIANTS[
                      variantKey as keyof typeof BOUNCE_VARIANTS
                    ] ?? DEFAULT_BOUNCE,
                  stiffness: 240,
                  damping: 28,
                }
          }
        >
          <AnimatePresence
            initial={false}
            mode="popLayout"
            custom={ANIMATION_VARIANTS[variantKey]}
          >
            <motion.div
              suppressHydrationWarning
              key={view}
              variants={EXIT_VARIANTS}
              custom={ANIMATION_VARIANTS[variantKey]}
              initial={
                shouldReduceMotion
                  ? { scale: 1, opacity: 0, filter: "blur(0px)" }
                  : {
                      scale: 0.9,
                      opacity: 0,
                      // filter: "blur(5px)",
                      originX: 0.5,
                      originY: 0.5,
                    }
              }
              animate={
                shouldReduceMotion
                  ? { scale: 1, opacity: 1, filter: "blur(0px)" }
                  : {
                      scale: 1,
                      opacity: 1,
                      filter: "blur(0px)",
                      originX: 0.5,
                      originY: 0.5,
                      transition: { delay: 0.08 },
                    }
              }
              exit={shouldReduceMotion ? { opacity: 0 } : "exit"}
              transition={{
                type: "spring",
                bounce:
                  BOUNCE_VARIANTS[variantKey as keyof typeof BOUNCE_VARIANTS] ??
                  DEFAULT_BOUNCE,
                stiffness: 240,
                damping: 30,
              }}
            >
              {content}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Action Toggle Commented Out for Cleanliness */}
        {/* <div className="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 justify-center gap-1 rounded-full border bg-background p-1"> ... </div> */}
      </div>
    </div>
  );
}
