"use client";

import { type RefObject, useEffect, useMemo, useRef, useState } from "react";

interface IntersectionObserverOptions {
  root?: Element | null;
  rootMargin?: string;
  threshold?: number | number[];
}

export function useIntersectionObserver(
  options: IntersectionObserverOptions = {},
): [RefObject<HTMLElement | SVGSVGElement | null>, boolean] {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(() =>
    typeof document !== "undefined"
      ? document.visibilityState === "visible"
      : true,
  );
  const targetRef = useRef<HTMLElement | SVGSVGElement | null>(null);

  const stableOptions = useMemo(
    () => ({
      root: options.root,
      rootMargin: options.rootMargin,
      threshold: options.threshold,
    }),
    [options.root, options.rootMargin, options.threshold],
  );

  useEffect(() => {
    const currentTarget = targetRef.current;
    if (!currentTarget) {
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting);
    }, stableOptions);

    observer.observe(currentTarget);

    return () => {
      observer.disconnect();
    };
  }, [stableOptions]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsPageVisible(document.visibilityState === "visible");
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return [targetRef, isIntersecting && isPageVisible];
}
