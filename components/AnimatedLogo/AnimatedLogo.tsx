"use client";

import { type AnimatedLogoProps, DoorLogo } from "./DoorLogo";
import { colorLogo } from "./frames-color";

/**
 * The full-color Hyper logo with its door opening, for dark backgrounds.
 * Size it with `className` (it fills its width). All props are optional;
 * see AnimatedLogoProps.
 *
 *   <AnimatedLogo className="w-80" play="mount" />
 */
export function AnimatedLogo(props: AnimatedLogoProps) {
  return <DoorLogo {...props} data={colorLogo} />;
}
