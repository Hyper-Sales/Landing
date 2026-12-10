"use client";

import { useEffect, useRef, type CSSProperties } from "react";

import { InkDots as Dots, type Activity } from "../ink";

export type InkDotsProps = {
  /** What the agent is doing. Changing it moves the drops over. */
  activity?: Activity;
  /** Width and height in px. 12 to 24 reads well beside text. */
  size?: number;
  /** The ink. Default: the text colour around it. */
  color?: string;
  /** Read aloud; without it the drops are decoration. */
  title?: string;
  className?: string;
  style?: CSSProperties;
};

/**
 * The ink drops that show what the agent is doing, for a React screen:
 *
 *   <InkDots activity="thinking" /> Thinking
 */
export function InkDots({
  activity = "thinking",
  size = 16,
  color,
  title,
  className,
  style,
}: InkDotsProps) {
  const host = useRef<HTMLSpanElement>(null);
  const dots = useRef<Dots | null>(null);
  // The activity the drops start in; later changes go through `set`.
  const first = useRef(activity);

  useEffect(() => {
    if (!host.current) return;
    const made = new Dots(host.current, {
      activity: first.current,
      size,
      color,
      title,
    });
    dots.current = made;
    return () => {
      made.destroy();
      dots.current = null;
    };
  }, [size, color, title]);

  useEffect(() => {
    first.current = activity;
    dots.current?.set(activity);
  }, [activity]);

  return (
    <span
      ref={host}
      className={className}
      // The box is held before the drops arrive, so nothing shifts.
      style={{
        display: "inline-block",
        width: size,
        height: size,
        flex: "none",
        verticalAlign: "middle",
        ...style,
      }}
    />
  );
}
