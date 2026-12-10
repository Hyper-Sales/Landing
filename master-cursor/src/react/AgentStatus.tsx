"use client";

import { useEffect, useRef, type CSSProperties } from "react";

import { AgentStatus as Status, type AgentStatusOptions } from "../status";

export type AgentStatusProps = AgentStatusOptions & {
  className?: string;
  style?: CSSProperties;
};

/**
 * The Master agent in one small pill, for a React screen: its pen, the
 * drops that show what it is doing, and the words for it.
 *
 *   <AgentStatus activity="reading" label="Reading the page" />
 */
export function AgentStatus({
  activity = "thinking",
  label = "",
  pen = true,
  tone = "light",
  size = "md",
  className,
  style,
}: AgentStatusProps) {
  const host = useRef<HTMLSpanElement>(null);
  const status = useRef<Status | null>(null);
  // What the pill starts with; later changes go through `set`.
  const first = useRef({ activity, label });

  useEffect(() => {
    if (!host.current) return;
    const made = new Status(host.current, {
      ...first.current,
      pen,
      tone,
      size,
    });
    status.current = made;
    return () => {
      made.destroy();
      status.current = null;
    };
  }, [pen, tone, size]);

  useEffect(() => {
    first.current = { activity, label };
    status.current?.set(activity, label);
  }, [activity, label]);

  return (
    <span
      ref={host}
      className={className}
      // The pill's height is held before it arrives, so nothing shifts.
      style={{
        display: "inline-flex",
        minHeight: size === "md" ? 36 : 28,
        maxWidth: "100%",
        verticalAlign: "middle",
        ...style,
      }}
    />
  );
}
