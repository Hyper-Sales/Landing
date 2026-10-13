import gsap from "gsap";
import React, { useEffect, useRef } from "react";

export function Magnetic({ children }: { children: React.ReactNode }) {
  const magnetic = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = magnetic.current;
    if (!element) return;

    const xTo = gsap.quickTo(element, "x", {
      duration: 1,
      ease: "elastic.out(1, 0.3)",
    });
    const yTo = gsap.quickTo(element, "y", {
      duration: 1,
      ease: "elastic.out(1, 0.3)",
    });

    const onMouseMove = (event: MouseEvent) => {
      const { clientX, clientY } = event;
      const { height, width, left, top } = element.getBoundingClientRect();
      const x = clientX - (left + width / 2);
      const y = clientY - (top + height / 2);
      xTo(x * 0.35);
      yTo(y * 0.35);
    };
    const onMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    element.addEventListener("mousemove", onMouseMove);
    element.addEventListener("mouseleave", onMouseLeave);
    return () => {
      element.removeEventListener("mousemove", onMouseMove);
      element.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [children]);

  return React.cloneElement(
    children as React.ReactElement<{ ref?: React.Ref<HTMLDivElement> }>,
    {
      ref: magnetic,
    },
  );
}
