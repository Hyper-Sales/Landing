"use client";

import { useEffect, useRef, type RefObject } from "react";

import { MasterCursor, type MasterCursorOptions } from "../cursor";

export type UseMasterCursorOptions = Omit<MasterCursorOptions, "container"> & {
  /** The pen stays inside this element. Default: the whole window. */
  container?: RefObject<HTMLElement | null>;
};

/**
 * The pen for a React screen. It is made when the component mounts and
 * removed when it unmounts; read it from the ref in an effect or handler:
 *
 *   const pen = useMasterCursor();
 *   const publish = () => pen.current?.click("#publish");
 */
export function useMasterCursor(options: UseMasterCursorOptions = {}) {
  const pen = useRef<MasterCursor | null>(null);
  // The options are read once, when the pen is made.
  const first = useRef(options);
  useEffect(() => {
    const { container, ...rest } = first.current;
    const made = new MasterCursor({
      ...rest,
      container: container?.current ?? undefined,
    });
    pen.current = made;
    return () => {
      made.destroy();
      pen.current = null;
    };
  }, []);
  return pen;
}
