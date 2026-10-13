"use client";

import { useEffect, useRef } from "react";

/**
 * Scroll reveal.
 *
 * The element ships from the server as data-reveal="" — visible. On
 * mount we hide it only if it is still below the fold, then reveal it
 * when it scrolls in. Anything already on screen goes straight to
 * "shown", so nothing flashes and nothing depends on JS to be readable.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(
  options: { threshold?: number; rootMargin?: string } = {},
) {
  const ref = useRef<T>(null);
  const { threshold = 0.15, rootMargin = "0px 0px -10% 0px" } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const show = () => {
      el.dataset.reveal = "shown";
    };

    if (typeof IntersectionObserver === "undefined") {
      show();
      return;
    }

    const box = el.getBoundingClientRect();
    const alreadyVisible = box.top < window.innerHeight && box.bottom > 0;

    if (alreadyVisible) {
      show();
      return;
    }

    el.dataset.reveal = "hidden";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          show();
          observer.disconnect();
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return ref;
}
