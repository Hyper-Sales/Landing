"use client";

import { createElement } from "react";

import { useReveal } from "@/hooks/useReveal";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Stagger index — each step adds 60ms. */
  index?: number;
  as?: "div" | "section" | "li" | "article";
};

export function Reveal({
  children,
  className,
  index = 0,
  as = "div",
}: RevealProps) {
  const ref = useReveal<HTMLElement>();

  return createElement(
    as,
    {
      ref,
      "data-reveal": "",
      style: { transitionDelay: `${index * 60}ms` },
      className,
    },
    children,
  );
}
