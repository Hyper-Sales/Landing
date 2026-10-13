/**
 * The animated Hyper logo's engine, shared by <AnimatedLogo> and
 * <AnimatedLogoMonochrome>. scripts/animated-logo/build.mjs computes each
 * moving shape at evenly spaced moments of the opening (frames-*.ts); any
 * moment in between is a blend of the two nearest, which works because
 * every frame of a shape is drawn with the same path commands.
 *
 * A moment is the door's progress: 0 is closed, 1 is the logo as drawn.
 */

/** A shape whose outline changes as the door opens. */
export type MovingShape = {
  fill: string;
  stroke?: string;
  strokeWidth?: number;
  /** The path at evenly spaced moments of the opening, closed to open. */
  frames: string[];
};

/** A shape that never moves (the color logo's H). */
export type StillShape = {
  fill: string;
  stroke?: string;
  strokeWidth?: number;
  d: string;
  transform: string;
};

export type LogoAnimationData = {
  viewBox: number[];
  /** Offset of the moving shapes (the monochrome logo's outline margin). */
  shift: number[];
  /** The approved timing, in seconds: closed, then opening. */
  timing: { hold: number; duration: number };
  /** Share of the opening over which the light fades in. */
  lightFade: number;
  light: MovingShape;
  door: MovingShape;
  knob: MovingShape;
  h: MovingShape | StillShape;
};

export const isMoving = (
  shape: MovingShape | StillShape,
): shape is MovingShape => "frames" in shape;

export type EasingName = "sine" | "linear" | "cubic" | "quart" | "expo";

/** How the door's progress follows time; "sine" is the approved one. */
export const EASINGS: Record<EasingName, (t: number) => number> = {
  sine: (t) => (1 - Math.cos(Math.PI * t)) / 2,
  linear: (t) => t,
  cubic: (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2),
  quart: (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2),
  expo: (t) =>
    t <= 0
      ? 0
      : t >= 1
        ? 1
        : t < 0.5
          ? 2 ** (20 * t - 10) / 2
          : (2 - 2 ** (-20 * t + 10)) / 2,
};

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const NUMBER = /-?\d*\.?\d+(?:e[-+]?\d+)?/gi;

type Compiled = { parts: string[]; values: number[][] };
const compiled = new WeakMap<string[], Compiled>();

/** A shape's frames split once into fixed commands and the numbers that move. */
function compile(frames: string[]): Compiled {
  let c = compiled.get(frames);
  if (!c) {
    c = {
      parts: frames[0].split(NUMBER),
      values: frames.map((d) => (d.match(NUMBER) ?? []).map(Number)),
    };
    compiled.set(frames, c);
  }
  return c;
}

/** A moving shape's path at progress p, blended from its two nearest frames. */
export function pathAt(frames: string[], p: number): string {
  const last = frames.length - 1;
  const x = clamp01(p) * last;
  const i = Math.floor(x);
  const t = x - i;
  if (i >= last) return frames[last];
  if (t === 0) return frames[i];
  const { parts, values } = compile(frames);
  const a = values[i];
  const b = values[i + 1];
  let d = parts[0];
  for (let k = 0; k < a.length; k++)
    d += Math.round((a[k] + (b[k] - a[k]) * t) * 1000) / 1000 + parts[k + 1];
  return d;
}

/**
 * How far the light has come in at progress p, 0 to 1: its opacity, and the
 * share of its outline it has (monochrome), so it never shows as a line at
 * first. As approved, it fades in over the first share of the opening's time.
 */
export function lightAt(p: number, lightFade: number): number {
  const time = Math.acos(1 - 2 * clamp01(p)) / Math.PI; // inverse of "sine"
  return EASINGS.sine(Math.min(1, time / lightFade));
}

export type LogoFrame = {
  light: string;
  door: string;
  knob: string;
  /** The H's path, when it moves (monochrome); null when it never does. */
  h: string | null;
  lightIn: number;
};

/** Every moving shape at progress p (0 closed, 1 the logo). */
export function frameAt(data: LogoAnimationData, p: number): LogoFrame {
  return {
    light: pathAt(data.light.frames, p),
    door: pathAt(data.door.frames, p),
    knob: pathAt(data.knob.frames, p),
    h: isMoving(data.h) ? pathAt(data.h.frames, p) : null,
    lightIn: lightAt(p, data.lightFade),
  };
}
