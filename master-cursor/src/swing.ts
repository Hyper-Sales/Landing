import { QUILL_AXIS } from "./geometry";

// The feather's swing. The pen is held at its nib, so the feather trails
// what the nib does: air pushes it back in proportion to speed, and its own
// weight makes it lag a start and swing past a stop. Every version of the
// cursor that leans uses these numbers.
export const SWING = {
  /** The furthest it leans, in radians (34°). */
  max: 0.6,
  /** The speed, px/s across the feather, that leans it most of the way. */
  speed: 1100,
  /** The same for acceleration, px/s². */
  acceleration: 26000,
  /** How fast it swings back, rad/s, and how soon the swing dies (0–1). */
  stiffness: 21,
  damping: 0.36,
};

/**
 * The lean the nib's motion asks for, in radians: speed and acceleration
 * across the feather push it back, away from where the nib is heading.
 */
export function swingTarget(vx: number, vy: number, ax: number, ay: number) {
  const push =
    (QUILL_AXIS.y * vx - QUILL_AXIS.x * vy) / SWING.speed +
    (QUILL_AXIS.y * ax - QUILL_AXIS.x * ay) / SWING.acceleration;
  return SWING.max * Math.tanh(push);
}

/**
 * One frame of the spring that brings the feather to the lean it is asked
 * for, and lets it swing past once when the pen stops. Returns the new
 * angle and how fast it is turning.
 */
export function swingStep(
  angle: number,
  spin: number,
  wanted: number,
  dt: number,
): [angle: number, spin: number] {
  const next =
    spin +
    (SWING.stiffness * SWING.stiffness * (wanted - angle) -
      2 * SWING.damping * SWING.stiffness * spin) *
      dt;
  return [angle + next * dt, next];
}
