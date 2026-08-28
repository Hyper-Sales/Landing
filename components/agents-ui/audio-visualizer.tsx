"use client";

import { useVoiceAssistant } from "@livekit/components-react";
import { motion, type MotionProps } from "motion/react";
import React from "react";

import { cn } from "@/lib/utils";

import { AgentAudioVisualizerAura } from "@/components/agents-ui/agent-audio-visualizer-aura";

const MotionAgentAudioVisualizerAura = motion.create(AgentAudioVisualizerAura);

interface AudioVisualizerProps extends MotionProps {
  themeMode?: "dark" | "light";
  isChatOpen: boolean;
  audioVisualizerColor?: `#${string}`;
  audioVisualizerColorShift?: number;
  className?: string;
}

export function AudioVisualizer({
  themeMode,
  isChatOpen,
  audioVisualizerColor,
  audioVisualizerColorShift = 0.3,
  className,
  ...props
}: AudioVisualizerProps) {
  const { state, audioTrack } = useVoiceAssistant();

  return (
    <MotionAgentAudioVisualizerAura
      state={state}
      audioTrack={audioTrack}
      color={audioVisualizerColor}
      colorShift={audioVisualizerColorShift}
      themeMode={themeMode}
      className={cn("size-75 md:size-112.5", className)}
      {...props}
    />
  );
}
