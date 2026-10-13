"use client";

import { type AnimatedLogoProps, DoorLogo } from "./DoorLogo";
import { monochromeLogo } from "./frames-monochrome";

/**
 * The monochrome Hyper logo (outlined, black light) with its door opening,
 * for light backgrounds. Size it with `className` (it fills its width). All
 * props are optional; see AnimatedLogoProps.
 *
 *   <AnimatedLogoMonochrome className="w-80" play="visible" />
 */
export function AnimatedLogoMonochrome(props: AnimatedLogoProps) {
  return <DoorLogo {...props} data={monochromeLogo} />;
}
