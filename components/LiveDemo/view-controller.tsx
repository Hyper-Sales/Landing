"use client";

import { useSessionContext } from "@livekit/components-react";
import { AnimatePresence, motion, type MotionProps } from "motion/react";

import SessionView from "./session-view";
import WelcomeView from "./welcome-view";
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

/**
 * "full": the homepage layout, sized to the window.
 * "inline": the same two boxes sized to the space they are placed in, side
 * by side from tablet width up.
 */
export type LiveDemoLayout = "full" | "inline";

export default function ViewController({
  widgetId,
  color,
  colorShift,
  agentLabel,
  layout = "full",
  className,
}: {
  widgetId: string;
  color?: `#${string}`;
  colorShift?: number;
  agentLabel?: string;
  layout?: LiveDemoLayout;
  className?: string;
}) {
  const { isConnected } = useSessionContext();

  const showWelcome = !isConnected;
  const sessionVariant = showWelcome ? "split" : "full";
  const inline = layout === "inline";

  return (
    <div
      className={cn(
        inline
          ? // A grid on phones: a stacked flex column leaves the session's
            // height unresolved (the boxes' animated flex: 1), so its call
            // view would collapse.
            "grid w-full gap-2.5 lg:flex lg:h-[36rem] lg:flex-row"
          : [
              "flex flex-col items-center justify-center gap-2.5 min-[1160px]:flex-row",
              // max-w-full: 1160px can exceed the page next to a scrollbar.
              "w-full max-w-full p-[5dvw] min-[1160px]:h-[75dvh] min-[1160px]:w-[max(1160px,70dvw)]",
            ],
        className,
      )}
    >
      {/* Inline demos appear in place, with no slide-in on load. */}
      <AnimatePresence mode="sync" initial={!inline}>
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
              "h-auto min-w-0 shrink basis-0 bg-accent",
              inline ? "w-full lg:h-full" : "min-[600px]:aspect-square",
              "shadow-[inset_0_0_48px_accent]",
            )}
            widgetId={widgetId}
            agentLabel={agentLabel}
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
          className={cn(
            "h-auto min-w-0 shrink basis-0 border",
            // A set height on phones, which the call view inside fills.
            inline ? "h-100 w-full lg:h-full" : "aspect-square",
          )}
          color={color}
          colorShift={colorShift}
        />
      </AnimatePresence>
    </div>
  );
}
