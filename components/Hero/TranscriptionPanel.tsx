import {
  CalendarDays,
  type LucideIcon,
  Mail,
  MessageCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { memo, useCallback, useEffect, useRef, useState } from "react";

import { useTypewriter } from "@/hooks/useTypewriter";
import { clientEnv } from "@/lib/env";

type ToolLineType = `tool-${string}`;

type TranscriptTextLine = {
  type: "text";
  speaker: "AI Agent" | "Lead";
  text: string;
};

type TranscriptToolLine = {
  type: ToolLineType;
  speaker: "AI Agent" | "Lead";
  preText: string;
  highlighted: string;
  postText: string;
};

type TranscriptLine = TranscriptTextLine | TranscriptToolLine;

const TOOL_LINE_COMPLETE_DELAY_MS = 260;

type ToolVisuals = {
  Icon: LucideIcon;
  iconWrapperClassName: string;
};

function getToolVisuals(type: ToolLineType): ToolVisuals {
  switch (type) {
    case "tool-send-email":
      return { Icon: Mail, iconWrapperClassName: " text-red-300" };
    case "tool-send-whatsapp":
      return { Icon: MessageCircle, iconWrapperClassName: " text-green-300" };
    case "tool-calendar":
    case "tool-book-meeting":
    default:
      return { Icon: CalendarDays, iconWrapperClassName: " text-blue-300" };
  }
}

const DEMO_TRANSCRIPT: TranscriptLine[] = [
  {
    type: "text",
    speaker: "AI Agent",
    text: `Hi Sarah, this is Ava from ${clientEnv.NEXT_PUBLIC_PROJECT_NAME}. I'm calling to help you schedule a demo with our team.`,
  },
  {
    type: "text",
    speaker: "Lead",
    text: "Hey! Yeah, I filled out the form earlier. I'd love to see how the voice agents work.",
  },
  {
    type: "text",
    speaker: "AI Agent",
    text: "Great! I can book that for you right now. Do you have a preferred date and time?",
  },
  {
    type: "text",
    speaker: "Lead",
    text: "How about Thursday at 2 PM?",
  },
  {
    type: "text",
    speaker: "AI Agent",
    text: "Let me check that for you.",
  },
  {
    type: "tool-calendar",
    speaker: "AI Agent",
    preText: "Searching in the ",
    highlighted: "Calendar",
    postText: " for availability…",
  },
  {
    type: "text",
    speaker: "AI Agent",
    text: "Unfortunately Thursday at 2 is already taken. I do have 3:30 PM or Friday at 10 AM open. Would either work for you?",
  },
  {
    type: "text",
    speaker: "Lead",
    text: "Thursday at 3:30 works perfectly.",
  },
  {
    type: "tool-book-meeting",
    speaker: "AI Agent",
    preText: "Booked a ",
    highlighted: "meeting",
    postText: " on Thursday",
  },
  {
    type: "text",
    speaker: "AI Agent",
    text: "You're all set! Thursday at 3:30 PM. You should see it on your calendar already.",
  },
  {
    type: "tool-send-email",
    speaker: "AI Agent",
    preText: "Sent a confirmation ",
    highlighted: "Email",
    postText: ".",
  },
  {
    type: "tool-send-whatsapp",
    speaker: "AI Agent",
    preText: "Sent a ",
    highlighted: "WhatsApp",
    postText: " reminder.",
  },
  {
    type: "text",
    speaker: "AI Agent",
    text: "All done! I've sent you a confirmation email and a WhatsApp reminder so you don't forget.",
  },
  {
    type: "text",
    speaker: "Lead",
    text: "Oh wow, already? That was so quick. Thanks Ava!",
  },
  {
    type: "text",
    speaker: "AI Agent",
    text: "Of course! If anything changes just give us a call. See you Thursday, Sarah!",
  },
  {
    type: "text",
    speaker: "Lead",
    text: "Will do. Have a good one, bye!",
  },
  {
    type: "text",
    speaker: "AI Agent",
    text: "Bye bye!",
  },
];

const TypedTranscriptLine = memo(function TypedTranscriptLine({
  line,
  isActive,
  onComplete,
  onContentProgress,
  resetKey,
  isPaused,
}: {
  line: TranscriptLine;
  isActive: boolean;
  onComplete: () => void;
  onContentProgress: () => void;
  resetKey: number;
  isPaused: boolean;
}) {
  const isTextLine = line.type === "text";
  const isToolLine = line.type.startsWith("tool");
  const textLineText = isTextLine ? line.text : "";

  const typedText = useTypewriter(
    isActive ? textLineText : "",
    line.speaker === "AI Agent" ? 30 : 40,
    resetKey,
    isPaused,
  );
  const hasCalledCompleteRef = useRef(false);

  useEffect(() => {
    hasCalledCompleteRef.current = false;
  }, [resetKey]);

  useEffect(() => {
    if (!isTextLine) {
      return;
    }

    if (isActive) {
      onContentProgress();
    }

    if (
      isActive &&
      !isPaused &&
      !hasCalledCompleteRef.current &&
      typedText.length === textLineText.length
    ) {
      hasCalledCompleteRef.current = true;
      onComplete();
    }
  }, [
    isActive,
    typedText,
    textLineText.length,
    onComplete,
    onContentProgress,
    isPaused,
    isTextLine,
  ]);

  useEffect(() => {
    if (!isToolLine || !isActive || isPaused || hasCalledCompleteRef.current) {
      return;
    }

    const timeout = setTimeout(() => {
      if (!hasCalledCompleteRef.current) {
        hasCalledCompleteRef.current = true;
        onComplete();
      }
    }, TOOL_LINE_COMPLETE_DELAY_MS);

    return () => clearTimeout(timeout);
  }, [isToolLine, isActive, isPaused, onComplete, resetKey]);

  if (!isActive) return null;

  const bubbleClassName = isToolLine
    ? `relative max-w-[85%] rounded-xl whitespace-nowrap px-1 py-0 text-zinc-800 ${
        line.speaker === "Lead" ? "ml-auto" : "mr-auto"
      }`
    : `relative max-w-[85%] rounded-2xl px-3 py-2 text-[15px] lg:text-sm leading-snug ${
        line.speaker === "Lead"
          ? "ml-auto bg-blue-700 text-white rounded-br-sm"
          : "mr-auto bg-[#262626] text-white rounded-bl-sm"
      }`;

  const renderContent = () => {
    if (line.type === "text") {
      return (
        <p>
          {typedText}
          {typedText.length < line.text.length ? (
            <span className="ml-0.5 inline-block h-3 w-[1.5px] animate-pulse bg-current align-middle opacity-60" />
          ) : null}
        </p>
      );
    }

    const toolVisuals = getToolVisuals(line.type);
    const Icon = toolVisuals.Icon;

    return (
      <div className="flex items-center gap-1 text-stone-200">
        <span
          className={`inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-zinc-800/70 ${toolVisuals.iconWrapperClassName}`}
          aria-hidden
        >
          <Icon className="size-3.5" />
        </span>
        <p className="text-[13px] leading-tight font-normal lg:text-xs">
          {line.preText}
          <span className="font-medium text-white">{line.highlighted}</span>
          {line.postText}
        </p>
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className={bubbleClassName}
    >
      {renderContent()}
    </motion.div>
  );
});

const WAVE_BAR_COUNT = 5;
const WAVE_DURATIONS = [0.4, 0.55, 0.35, 0.5, 0.45].map((d) => d * 2);

function AudioWave({ isPaused }: { isPaused: boolean }) {
  return (
    <div className="absolute right-0 bottom-6 left-0 flex items-center justify-center gap-0.75">
      {Array.from({ length: WAVE_BAR_COUNT }, (_, i) => (
        <motion.span
          key={i}
          className="w-0.75 rounded-full bg-white/60"
          animate={
            isPaused
              ? { height: 4 }
              : {
                  height: [4, 16, 4],
                }
          }
          transition={
            isPaused
              ? { duration: 0.2 }
              : {
                  duration: WAVE_DURATIONS[i],
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        />
      ))}
    </div>
  );
}

export function TranscriptionPanel({
  radiusH,
  radiusV,
  isVisible,
  cycleKey,
  isPaused,
}: {
  radiusH: number;
  radiusV: number;
  isVisible: boolean;
  cycleKey: number;
  isPaused: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState(-1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const nextLineTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearNextLineTimeout = useCallback(() => {
    if (nextLineTimeoutRef.current) {
      clearTimeout(nextLineTimeoutRef.current);
      nextLineTimeoutRef.current = null;
    }
  }, []);

  const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "auto",
      });
    }
  }, []);

  useEffect(() => {
    clearNextLineTimeout();

    if (isVisible) {
      // Wait 500ms after panel starts opening before showing first message
      const timer = setTimeout(() => setActiveIndex(0), 500);
      return () => clearTimeout(timer);
    } else {
      // Reset after exit animation
      const timer = setTimeout(() => setActiveIndex(-1), 800);
      return () => clearTimeout(timer);
    }
  }, [isVisible, cycleKey, clearNextLineTimeout]);

  useEffect(() => {
    scrollToBottom();
  }, [activeIndex, scrollToBottom]);

  useEffect(() => {
    return () => clearNextLineTimeout();
  }, [clearNextLineTimeout]);

  useEffect(() => {
    if (isPaused) {
      clearNextLineTimeout();
    }
  }, [isPaused, clearNextLineTimeout]);

  const handleLineComplete = useCallback(
    (index: number) => {
      if (isPaused) {
        return;
      }
      if (index < DEMO_TRANSCRIPT.length - 1 && index === activeIndex) {
        clearNextLineTimeout();
        nextLineTimeoutRef.current = setTimeout(() => {
          setActiveIndex(index + 1);
          nextLineTimeoutRef.current = null;
        }, 450);
      }
    },
    [activeIndex, clearNextLineTimeout, isPaused],
  );

  const activeLine = activeIndex >= 0 ? DEMO_TRANSCRIPT[activeIndex] : null;

  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{ y: isVisible ? "0%" : "100%" }}
      transition={{
        duration: 0.8,
        ease: [0.32, 0.72, 0, 1],
      }}
      className="absolute left-[50%] z-20 w-[101%] translate-x-[-50%] overflow-hidden bg-black"
      style={{
        bottom: 0,
        height: "70%",
        borderRadius: `${radiusH}% / ${radiusV}%`,
        willChange: "transform",
        backfaceVisibility: "hidden",
      }}
    >
      <div className="flex h-full flex-col px-4 pt-4 pb-20">
        <div
          ref={scrollRef}
          className="no-scrollbar flex-1 space-y-3 overflow-y-auto pt-1.5 pb-10 transition-transform duration-300"
          style={{
            borderRadius: `${radiusH}% / ${radiusV}%`,
          }}
        >
          {DEMO_TRANSCRIPT.map((line, index) => {
            if (index > activeIndex) {
              return null;
            }

            return (
              <TypedTranscriptLine
                key={`${line.speaker}-${index}`}
                line={line}
                isActive={index <= activeIndex}
                resetKey={cycleKey}
                isPaused={isPaused}
                onContentProgress={scrollToBottom}
                onComplete={() => handleLineComplete(index)}
              />
            );
          })}
        </div>
      </div>
      <AudioWave
        isPaused={
          // Play only when someone is speaking
          !(activeLine?.type === "text") || isPaused
        }
      />
    </motion.div>
  );
}
