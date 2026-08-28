"use client";

import { useSessionContext } from "@livekit/components-react";
import { AnimatePresence, motion, type MotionProps } from "motion/react";

import SessionView from "./session-view";
import WelcomeView from "./welcome-view";
import { LiveDemoProvider } from "@/components/LiveDemo/contexts/LiveDemo";
import { cn } from "@/lib/utils";

const MotionWelcomeView = motion.create(WelcomeView);
const MotionSessionView = motion.create(SessionView);

const WELCOME_VARIANTS: MotionProps["variants"] = {
  visible: { opacity: 1, flex: 1 },
  hidden: { opacity: 0, flex: 0 },
};

// "split"  — welcome panel is also showing, session shares space
// "full"   — only session is visible, it owns all the space
// "hidden" — initial state before the session starts
const SESSION_VARIANTS: MotionProps["variants"] = {
  split: { opacity: 1, flex: 1, borderColor: "var(--border)" },
  full: { opacity: 1, flex: 1, borderColor: "rgba(0,0,0,0)" },
  hidden: { opacity: 0, flex: 0 },
};

const TRANSITION: MotionProps["transition"] = {
  duration: 0.3,
  ease: "easeOut",
};

export default function ViewController({ widgetId }: { widgetId: string }) {
  const { isConnected } = useSessionContext();

  const showWelcome = !isConnected;
  const sessionVariant = showWelcome ? "split" : "full";

  return (
    <LiveDemoProvider>
      <div
        className={cn(
          "flex flex-col items-center justify-center gap-2.5 min-[1160px]:flex-row",
          "w-full p-[5dvw] min-[1160px]:h-[75dvh] min-[1160px]:w-[max(1160px,70dvw)]",
        )}
      >
        <AnimatePresence mode="sync">
          {/* Welcome view */}
          {showWelcome && (
            <MotionWelcomeView
              key="welcome"
              variants={WELCOME_VARIANTS}
              initial="hidden"
              animate="visible"
              exit="hidden"
              transition={TRANSITION}
              className={cn(
                "h-auto min-w-0 shrink basis-0 bg-accent min-[600px]:aspect-square",
                "shadow-[inset_0_0_48px_accent]",
              )}
              widgetId={widgetId}
            />
          )}
          {/* Session view */}
          <MotionSessionView
            key="session-view"
            variants={SESSION_VARIANTS}
            initial="hidden"
            animate={sessionVariant}
            exit="hidden"
            transition={TRANSITION}
            className="aspect-square h-auto min-w-0 shrink basis-0 border"
          />
        </AnimatePresence>
      </div>
    </LiveDemoProvider>
  );
}
