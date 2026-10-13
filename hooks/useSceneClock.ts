"use client";

import { useEffect, useState } from "react";

const TICK_MS = 100;

/**
 * Playback time for one phone's scene, in ms, looping every `length`. It
 * only runs while `playing` (the front phone, on screen) and holds where it
 * is otherwise. It starts at `startAt`, so the first render, on the server
 * too, already shows that moment.
 */
export function useSceneClock(
  playing: boolean,
  startAt: number,
  length: number,
) {
  const [elapsed, setElapsed] = useState(startAt % length);

  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const step = now - last;
      last = now;
      setElapsed((ms) => (ms + step) % length);
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [playing, length]);

  return elapsed;
}
