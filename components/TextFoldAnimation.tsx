"use client";

import { motion } from "motion/react";

import { cn } from "@/lib/utils";

interface AnimatedTextLineProps {
  text: string;
  delay?: number;
  isActive?: boolean;
  textClassName?: string;
  duration?: number;
}

function AnimatedTextLine({
  text,
  delay = 0,
  isActive = false,
  textClassName = "",
  duration = 0.9,
}: AnimatedTextLineProps) {
  return (
    <span className={cn("block overflow-hidden")}>
      <motion.span
        className={cn("inline-block leading-[-0.05em]", textClassName)}
        initial={{ y: 100, opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
        animate={{
          y: isActive ? 0 : 100,
          opacity: isActive ? 1 : 0,
          clipPath: isActive ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 100% 0%)",
        }}
        transition={{
          ease: [0.215, 0.61, 0.355, 1],
          duration: isActive ? duration : 0,
          delay: isActive ? delay : 0,
        }}
      >
        {text}
      </motion.span>
    </span>
  );
}

interface AnimatedTextHeadingProps {
  textLines: string[];
  className?: string;
  textClassName?: string;
  isActive?: boolean;
  duration?: number;
  delay?: number;
  stagger?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
}

export function AnimatedTextHeading({
  textLines,
  className = "",
  delay = 0,
  stagger = 0.15,
  duration = 0.9,
  textClassName = "",
  isActive = false,
  as = "h1",
}: AnimatedTextHeadingProps) {
  const Component = motion[as];

  return (
    <Component
      className={cn(
        "transition-delay-0 relative text-start leading-[1.1] font-medium",
        className,
      )}
    >
      {textLines.map((text, index) => (
        <AnimatedTextLine
          key={index}
          text={text}
          delay={delay + index * stagger}
          isActive={isActive}
          duration={duration}
          textClassName={textClassName}
        />
      ))}
    </Component>
  );
}
