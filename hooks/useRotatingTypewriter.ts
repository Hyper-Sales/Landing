import { useEffect, useState } from "react";

type Options = {
  typeMs?: number;
  deleteMs?: number;
  /** How long a finished phrase stays on screen before it is erased. */
  holdMs?: number;
  paused?: boolean;
};

function sharedPrefixLength(a: string, b: string) {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return i;
}

/**
 * Types each phrase, holds it, then erases only the part that differs from
 * the next phrase ("Build your sales agent" → "Build your " → "Build your
 * customer support agent"), looping forever. `phrases` must be stable.
 *
 * It starts with the first phrase already written out, so the still text
 * shown before it starts is its first frame: the phrase holds, then erases
 * into the next one, instead of vanishing and being typed again from the
 * first letter.
 */
export function useRotatingTypewriter(
  phrases: readonly string[],
  { typeMs = 55, deleteMs = 28, holdMs = 1800, paused = false }: Options = {},
) {
  const [state, setState] = useState({
    phrase: 0,
    length: phrases[0]?.length ?? 0,
    deleting: false,
  });

  useEffect(() => {
    if (paused || phrases.length === 0) return;

    const current = phrases[state.phrase];
    const nextIndex = (state.phrase + 1) % phrases.length;

    let delay: number;
    let next: typeof state;
    if (!state.deleting) {
      if (state.length < current.length) {
        delay = typeMs;
        next = { ...state, length: state.length + 1 };
      } else {
        delay = holdMs;
        next = { ...state, deleting: true };
      }
    } else if (state.length > sharedPrefixLength(current, phrases[nextIndex])) {
      delay = deleteMs;
      next = { ...state, length: state.length - 1 };
    } else {
      delay = typeMs;
      next = { phrase: nextIndex, length: state.length, deleting: false };
    }

    const timeout = setTimeout(() => setState(next), delay);
    return () => clearTimeout(timeout);
  }, [state, paused, phrases, typeMs, deleteMs, holdMs]);

  return phrases[state.phrase]?.slice(0, state.length) ?? "";
}
