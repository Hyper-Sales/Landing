import { useEffect, useMemo, useState } from "react";

export function useTypewriter(
  text: string,
  speed: number = 50,
  resetKey?: unknown,
  isPaused: boolean = false,
) {
  const [progress, setProgress] = useState(() => ({
    index: 0,
    text,
    resetKey,
  }));

  const hasNewRun = progress.text !== text || progress.resetKey !== resetKey;
  const index = hasNewRun ? 0 : progress.index;

  useEffect(() => {
    if (isPaused) {
      return;
    }

    if (index >= text.length) {
      return;
    }

    const step = text.length > 120 ? 2 : 1;
    const timeout = setTimeout(() => {
      setProgress((prev) => {
        if (prev.text !== text || prev.resetKey !== resetKey) {
          return {
            index: Math.min(step, text.length),
            text,
            resetKey,
          };
        }

        return {
          ...prev,
          index: Math.min(prev.index + step, text.length),
        };
      });
    }, speed);

    return () => clearTimeout(timeout);
  }, [index, text, speed, resetKey, isPaused]);

  return useMemo(() => text.slice(0, index), [text, index]);
}
