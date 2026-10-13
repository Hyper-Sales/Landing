"use client";

import {
  useAgent,
  useSessionContext,
  useSessionMessages,
} from "@livekit/components-react";
import { AnimatePresence, type MotionProps, motion } from "motion/react";
import { useTranslations } from "next-intl";
import React, { useEffect, useRef, useState } from "react";

import { AgentChatTranscript } from "@/components/agents-ui/agent-chat-transcript";
import {
  AgentControlBar,
  type AgentControlBarControls,
} from "@/components/agents-ui/agent-control-bar";
import { TileLayout } from "@/components/agents-ui/tile-view";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { cn } from "@/lib/utils";

const MotionMessage = motion.create(Shimmer);

const BOTTOM_VIEW_MOTION_PROPS: MotionProps = {
  variants: {
    visible: {
      opacity: 1,
      translateY: "0%",
    },
    hidden: {
      opacity: 0,
      translateY: "100%",
    },
  },
  initial: "hidden",
  animate: "visible",
  exit: "hidden",
  transition: {
    duration: 0.3,
    delay: 0.5,
    ease: "easeOut",
  },
};

const CHAT_MOTION_PROPS: MotionProps = {
  variants: {
    hidden: {
      opacity: 0,
      transition: {
        ease: "easeOut",
        duration: 0.3,
      },
    },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.2,
        ease: "easeOut",
        duration: 0.3,
      },
    },
  },
  initial: "hidden",
  animate: "visible",
  exit: "hidden",
};

const SHIMMER_MOTION_PROPS: MotionProps = {
  variants: {
    visible: {
      opacity: 1,
      transition: {
        ease: "easeIn",
        duration: 0.5,
        delay: 0.8,
      },
    },
    hidden: {
      opacity: 0,
      transition: {
        ease: "easeIn",
        duration: 0.5,
        delay: 0,
      },
    },
  },
  initial: "hidden",
  animate: "visible",
  exit: "hidden",
};

interface FadeProps {
  top?: boolean;
  bottom?: boolean;
  className?: string;
}

export function Fade({ top = false, bottom = false, className }: FadeProps) {
  return (
    <div
      className={cn(
        "pointer-events-none h-4 bg-linear-to-b from-background to-transparent",
        top && "bg-linear-to-b",
        bottom && "bg-linear-to-t",
        className,
      )}
    />
  );
}

export interface AgentSessionViewProps {
  /**
   * Theme mode forwarded to the aura visualizer (`audioVisualizerType="aura"`) so
   * the shader's blend mode adapts to the theme mode.
   * Ignored by other visualizer types.
   */
  themeMode?: "dark" | "light";
  /**
   * Message shown above the controls before the first chat message is sent.
   *
   * @default 'Agent is listening, ask it a question'
   */
  preConnectMessage?: string;
  /**
   * Enables or disables the chat toggle and transcript input controls.
   *
   * @default true
   */
  supportsChatInput?: boolean;
  /**
   * Enables or disables camera controls in the bottom control bar.
   *
   * @default true
   */
  supportsVideoInput?: boolean;
  /**
   * Enables or disables screen sharing controls in the bottom control bar.
   *
   * @default true
   */
  supportsScreenShare?: boolean;
  /**
   * Shows a pre-connect buffer state with a shimmer message before messages appear.
   *
   * @default true
   */
  isPreConnectBufferEnabled?: boolean;

  /** Primary hex color used by supported audio visualizer variants. */
  audioVisualizerColor?: `#${string}`;
  /** Hue shift intensity used by certain visualizers. */
  audioVisualizerColorShift?: number;
  /** Optional class name merged onto the outer `<section>` container. */
  className?: string;
}

export function AgentSessionView({
  preConnectMessage,
  supportsChatInput = true,
  supportsVideoInput = true,
  supportsScreenShare = true,
  isPreConnectBufferEnabled = true,
  audioVisualizerColor,
  audioVisualizerColorShift,
  themeMode,
  ref,
  className,
  ...props
}: React.ComponentProps<"section"> & AgentSessionViewProps) {
  const t = useTranslations("LiveDemo.session");
  const session = useSessionContext();
  const { messages } = useSessionMessages(session);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { state: agentState } = useAgent();

  const controls: AgentControlBarControls = {
    leave: true,
    microphone: true,
    chat: supportsChatInput,
    camera: supportsVideoInput,
    screenShare: supportsScreenShare,
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing UI to external session state
    if (!session.isConnected) setIsChatOpen(false);
  }, [session.isConnected]);

  useEffect(() => {
    const lastMessage = messages.at(-1);
    const lastMessageIsLocal = lastMessage?.from?.isLocal === true;

    if (scrollAreaRef.current && lastMessageIsLocal) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <section
      ref={ref}
      className={cn(
        "relative z-10 h-full w-full overflow-hidden bg-background",
        className,
      )}
      {...props}
    >
      <Fade top className="absolute inset-x-4 top-0 z-10 h-40" />
      {/* transcript */}

      <div className="absolute top-0 bottom-[135px] flex w-full flex-col md:bottom-[170px]">
        <AnimatePresence>
          {isChatOpen && (
            <motion.div
              {...CHAT_MOTION_PROPS}
              className="flex h-full w-full flex-col gap-4 space-y-3 transition-opacity duration-300 ease-out"
            >
              <AgentChatTranscript
                agentState={agentState}
                messages={messages}
                className="mx-auto w-full max-w-2xl [&_.is-user>div]:rounded-[22px] [&>div>div]:px-4 [&>div>div]:pt-40 md:[&>div>div]:px-6"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {/* Tile layout */}
      <TileLayout
        isChatOpen={isChatOpen}
        themeMode={themeMode}
        audioVisualizerColor={audioVisualizerColor}
        audioVisualizerColorShift={audioVisualizerColorShift}
      />
      {/* Bottom */}
      <motion.div
        {...BOTTOM_VIEW_MOTION_PROPS}
        className="absolute inset-x-3 bottom-0 z-50 md:inset-x-12"
      >
        <AnimatePresence>
          {/* Pre-connect message */}
          {messages.length === 0 && (
            <MotionMessage
              key="pre-connect-message"
              duration={2}
              aria-hidden={messages.length > 0}
              {...SHIMMER_MOTION_PROPS}
              className="pointer-events-none mx-auto block w-full max-w-2xl pb-4 text-center text-sm font-semibold"
            >
              {session.isConnected
                ? t("connecting")
                : (preConnectMessage ?? t("waiting"))}
            </MotionMessage>
          )}
        </AnimatePresence>
        {(isPreConnectBufferEnabled || session.isConnected) && (
          <div className="relative mx-auto max-w-2xl bg-background pb-3 md:pb-12">
            <Fade
              bottom
              className="absolute inset-x-0 top-0 h-4 -translate-y-full"
            />
            <AgentControlBar
              variant="livekit"
              controls={controls}
              isChatOpen={isChatOpen}
              isConnected={session.isConnected}
              onDisconnect={session.end}
              onIsChatOpenChange={setIsChatOpen}
            />
          </div>
        )}
      </motion.div>
    </section>
  );
}
