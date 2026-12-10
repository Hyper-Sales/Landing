// The Master agent's feather pen, as shapes computed from a few numbers.
// Everything is measured along the pen's spine, from the nib's tip (0) to
// the feather's tip, in the units of a 256 × 256 drawing. Change the look
// here; `Quill.tsx` only paints what this file returns.

type Pt = readonly [number, number];

export const VIEW = 256;
/** Where the nib touches, in the drawing's units and as a share of its box. */
export const TIP: Pt = [22, 234];
export const QUILL_TIP = { x: TIP[0] / VIEW, y: TIP[1] / VIEW };

const FEATHER_TIP: Pt = [237, 25];

const r = (n: number) => Math.round(n * 100) / 100;
const fmt = (p: Pt) => `${r(p[0])} ${r(p[1])}`;

// --- The spine: a gentle bow that droops a little at the feather's tip. ---

const axisLength = Math.hypot(FEATHER_TIP[0] - TIP[0], FEATHER_TIP[1] - TIP[1]);
const AX: Pt = [
  (FEATHER_TIP[0] - TIP[0]) / axisLength,
  (FEATHER_TIP[1] - TIP[1]) / axisLength,
];
/** The way the pen points on screen, from its nib up to its feather. */
export const QUILL_AXIS = { x: AX[0], y: AX[1] };
/** Across the pen, towards its wide (upper left) side. */
const AY: Pt = [AX[1], -AX[0]];
const onAxis = (u: number, v: number): Pt => [
  TIP[0] + AX[0] * u + AY[0] * v,
  TIP[1] + AX[1] * u + AY[1] * v,
];

const C0 = TIP;
const C1 = onAxis(axisLength * 0.3, -3);
const C2 = onAxis(axisLength * 0.66, 26);
const C3 = FEATHER_TIP;

function bezier(t: number): Pt {
  const m = 1 - t;
  const a = m * m * m;
  const b = 3 * m * m * t;
  const c = 3 * m * t * t;
  const d = t * t * t;
  return [
    a * C0[0] + b * C1[0] + c * C2[0] + d * C3[0],
    a * C0[1] + b * C1[1] + c * C2[1] + d * C3[1],
  ];
}

function bezierTangent(t: number): Pt {
  const m = 1 - t;
  const x =
    3 * m * m * (C1[0] - C0[0]) +
    6 * m * t * (C2[0] - C1[0]) +
    3 * t * t * (C3[0] - C2[0]);
  const y =
    3 * m * m * (C1[1] - C0[1]) +
    6 * m * t * (C2[1] - C1[1]) +
    3 * t * t * (C3[1] - C2[1]);
  const l = Math.hypot(x, y) || 1;
  return [x / l, y / l];
}

// Distance along the spine → the curve's own parameter.
const SAMPLES = 480;
const lengths: number[] = [0];
{
  let previous = bezier(0);
  for (let i = 1; i <= SAMPLES; i++) {
    const p = bezier(i / SAMPLES);
    lengths.push(
      lengths[i - 1] + Math.hypot(p[0] - previous[0], p[1] - previous[1]),
    );
    previous = p;
  }
}
export const LENGTH = lengths[SAMPLES];

function paramAt(len: number) {
  const target = Math.max(0, Math.min(LENGTH, len));
  let lo = 0;
  let hi = SAMPLES;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (lengths[mid] < target) lo = mid;
    else hi = mid;
  }
  const span = lengths[hi] - lengths[lo] || 1;
  return (lo + (target - lengths[lo]) / span) / SAMPLES;
}

/**
 * A point `len` along the spine, `across` to its side (positive is the wide
 * side) and `forward` along it.
 */
function at(len: number, across = 0, forward = 0): Pt {
  const t = paramAt(len);
  const p = bezier(t);
  const tan = bezierTangent(t);
  return [
    p[0] + tan[1] * across + tan[0] * forward,
    p[1] - tan[0] * across + tan[1] * forward,
  ];
}

// --- Paths ---

/** A smooth line through points (Catmull-Rom, as cubic Béziers). */
function smooth(points: Pt[], move = true) {
  if (points.length < 2) return "";
  let d = move ? `M${fmt(points[0])}` : `L${fmt(points[0])}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${fmt(c1)} ${fmt(c2)} ${fmt(p2)}`;
  }
  return d;
}

/** A closed shape `half(len)` wide on each side of the spine. */
function along(
  from: number,
  to: number,
  half: (len: number) => number,
  steps: number,
) {
  const one: Pt[] = [];
  const other: Pt[] = [];
  for (let i = 0; i <= steps; i++) {
    const len = from + ((to - from) * i) / steps;
    one.push(at(len, half(len)));
    other.push(at(len, -half(len)));
  }
  return `${smooth(one)}${smooth(other.reverse(), false)}Z`;
}

/** Straight between the given (length, value) pairs. */
function ramp(stops: [number, number][]) {
  return (len: number) => {
    if (len <= stops[0][0]) return stops[0][1];
    for (let i = 1; i < stops.length; i++) {
      if (len <= stops[i][0]) {
        const [l0, v0] = stops[i - 1];
        const [l1, v1] = stops[i];
        return v0 + ((v1 - v0) * (len - l0)) / (l1 - l0);
      }
    }
    return stops[stops.length - 1][1];
  };
}

export type QuillDetail = "full" | "cursor";

type Split = { at: number; depth: number; width: number };

type Shape = {
  /** How much thicker the nib and shaft are drawn. */
  shaft: number;
  wide: number;
  narrow: number;
  barbs: number;
  splitsWide: Split[];
  splitsNarrow: Split[];
  wisps: boolean;
};

const SHAPES: Record<QuillDetail, Shape> = {
  full: {
    shaft: 1,
    wide: 31,
    narrow: 17,
    barbs: 58,
    splitsWide: [
      { at: 0.27, depth: 0.42, width: 0.02 },
      { at: 0.47, depth: 0.5, width: 0.024 },
      { at: 0.66, depth: 0.44, width: 0.02 },
      { at: 0.82, depth: 0.38, width: 0.018 },
    ],
    splitsNarrow: [
      { at: 0.38, depth: 0.45, width: 0.02 },
      { at: 0.63, depth: 0.42, width: 0.02 },
    ],
    wisps: true,
  },
  // Small sizes: a thicker pen and a fuller feather, so both still read.
  cursor: {
    shaft: 2,
    wide: 39,
    narrow: 22,
    barbs: 6,
    splitsWide: [
      { at: 0.3, depth: 0.5, width: 0.06 },
      { at: 0.6, depth: 0.5, width: 0.06 },
    ],
    splitsNarrow: [{ at: 0.46, depth: 0.5, width: 0.06 }],
    wisps: false,
  },
};

/** How far a barb leans towards the feather's tip, per unit of its reach. */
const SWEEP = 1.02;

function build(detail: QuillDetail) {
  const shape = SHAPES[detail];
  const k = shape.shaft;

  const nibEnd = 27 * (detail === "cursor" ? 1.35 : 1);
  const bandStart = nibEnd - 1.5;
  const bandEnd = bandStart + (detail === "cursor" ? 17 : 14);
  const vaneStart = LENGTH * (detail === "cursor" ? 0.3 : 0.27);
  const vaneSpan = LENGTH - vaneStart;

  // The nib: two tines to a point, shoulders, then in under the band.
  const nibHalf = ramp([
    [0, 0.1],
    [nibEnd * 0.2, 1.25 * k],
    [nibEnd * 0.42, 2.7 * k],
    [nibEnd * 0.6, 4.7 * k],
    [nibEnd * 0.8, 4.4 * k],
    [nibEnd, 3.7 * k],
  ]);
  const nib = along(0, nibEnd, nibHalf, 14);
  const inkEnd = nibEnd * 0.3;
  const ink = along(0, inkEnd, nibHalf, 6);
  const slit = `M${fmt(at(nibEnd * 0.06))}L${fmt(at(nibEnd * 0.56))}`;
  const hole = { c: at(nibEnd * 0.6), r: 1.15 * Math.sqrt(k) };
  const nibGlint = smooth(
    [0.12, 0.3, 0.5, 0.62].map((f) =>
      at(nibEnd * f, nibHalf(nibEnd * f) * 0.55),
    ),
  );

  // The band: a silver sleeve with a raised ring at each end.
  const ring = (detail === "cursor" ? 3.4 : 2.6) as number;
  const band = along(bandStart, bandEnd, () => 4.25 * k, 4);
  const rings = [
    along(bandStart, bandStart + ring, () => 5.05 * k, 2),
    along(bandEnd - ring, bandEnd, () => 5.05 * k, 2),
  ];
  const bandLines = [0.38, 0.5, 0.62].map((f) => {
    const len = bandStart + (bandEnd - bandStart) * f;
    return `M${fmt(at(len, 4.25 * k))}L${fmt(at(len, -4.25 * k))}`;
  });

  // The shaft, from under the band to the feather's tip.
  const shaftHalf = ramp([
    [bandEnd - 2, 3.2 * k],
    [vaneStart, 2.5 * k],
    [vaneStart + vaneSpan * 0.5, 1.45 * Math.sqrt(k)],
    [LENGTH - 1, 0.3],
  ]);
  const shaft = along(bandEnd - 2, LENGTH - 1, shaftHalf, 40);
  const shaftGlint = smooth(
    Array.from({ length: 24 }, (_, i) => {
      const len = bandEnd + ((LENGTH * 0.86 - bandEnd) * i) / 23;
      return at(len, shaftHalf(len) * 0.42);
    }),
  );

  // The feather's two sides. `s` runs 0 at the base to 1 at the tip.
  const profile = (rise: number, fall: number) => {
    const peak = rise / (rise + fall);
    const top = peak ** rise * (1 - peak) ** fall;
    return (s: number) =>
      s <= 0 || s >= 1 ? 0 : (s ** rise * (1 - s) ** fall) / top;
  };
  const wideProfile = profile(0.52, 0.62);
  const narrowProfile = profile(0.66, 0.6);
  const reach = (side: 1 | -1, s: number) => {
    const ripple = 1 + 0.035 * Math.sin(s * 23 + side) * Math.sin(s * 7.3);
    return side === 1
      ? shape.wide * wideProfile(s) * ripple
      : shape.narrow * narrowProfile(s) * ripple;
  };
  const edge = (side: 1 | -1, s: number, share = 1): Pt => {
    const w = reach(side, s) * share;
    return at(vaneStart + vaneSpan * s, side * w, SWEEP * w);
  };

  function vane(side: 1 | -1, splits: Split[]) {
    const STEPS = 150;
    let d = `M${fmt(at(vaneStart))}`;
    let run: Pt[] = [at(vaneStart)];
    let s = 0;
    const sorted = [...splits].sort((a, b) => a.at - b.at);
    let next = 0;
    while (s < 1) {
      s = Math.min(1, s + 1 / STEPS);
      const split = sorted[next];
      if (split && s >= split.at) {
        // A split: the edge runs in along a barb, then back out to the lip.
        run.push(edge(side, split.at));
        d += smooth(run, false);
        d += `L${fmt(edge(side, split.at, 1 - split.depth))}`;
        s = split.at + split.width;
        run = [edge(side, s, 0.94), edge(side, s + 1 / STEPS)];
        s += 1 / STEPS;
        next++;
        continue;
      }
      run.push(s >= 1 ? at(LENGTH) : edge(side, s));
    }
    d += smooth(run, false);
    const back: Pt[] = [];
    for (let i = 0; i <= 30; i++) back.push(at(LENGTH - (vaneSpan * i) / 30));
    return `${d}${smooth(back, false)}Z`;
  }

  function barbs(side: 1 | -1, splits: Split[]) {
    const lines: string[] = [];
    for (let i = 1; i <= shape.barbs; i++) {
      const s = 0.03 + (0.955 * i) / (shape.barbs + 1);
      if (splits.some((x) => s > x.at - 0.004 && s < x.at + x.width + 0.004)) {
        continue;
      }
      const len = vaneStart + vaneSpan * s;
      const w = reach(side, s);
      const start = at(len, side * shaftHalf(len) * 0.9);
      const bend = at(len, side * w * 0.5, SWEEP * w * 0.34);
      const end = edge(side, s, 0.955);
      lines.push(`M${fmt(start)}Q${fmt(bend)} ${fmt(end)}`);
    }
    return lines.join("");
  }

  /** A soft band of light along a side, at a share of its reach. */
  function sheen(side: 1 | -1, share: number, from: number, to: number) {
    const pts: Pt[] = [];
    for (let i = 0; i <= 28; i++) {
      pts.push(edge(side, from + ((to - from) * i) / 28, share));
    }
    return smooth(pts);
  }

  // Down at the feather's base: loose wisps on both sides.
  const wisps = shape.wisps
    ? [
        [-1, 0.0, 15, 9],
        [-1, 0.022, 19, 13],
        [-1, 0.05, 17, 16],
        [1, -0.004, 16, 8],
        [1, 0.02, 21, 12],
        [1, 0.046, 20, 17],
        [1, 0.07, 15, 19],
      ].map(([side, s, out, forward]) => {
        const len = vaneStart + vaneSpan * s;
        return `M${fmt(at(len, side * 2))}Q${fmt(
          at(len, side * out * 0.7, forward * 0.2),
        )} ${fmt(at(len, side * out, forward))}`;
      })
    : [];

  const mid = vaneStart + vaneSpan * 0.42;

  return {
    nib,
    ink,
    slit,
    hole: { cx: r(hole.c[0]), cy: r(hole.c[1]), r: r(hole.r) },
    nibGlint,
    band,
    rings,
    bandLines: bandLines.join(""),
    shaft,
    shaftGlint,
    wide: vane(1, shape.splitsWide),
    narrow: vane(-1, shape.splitsNarrow),
    wideBarbs: barbs(1, shape.splitsWide),
    narrowBarbs: barbs(-1, shape.splitsNarrow),
    wideSheen: sheen(1, 0.44, 0.07, 0.93),
    wideShade: sheen(1, 0.74, 0.1, 0.9),
    wideRim: sheen(1, 0.965, 0.04, 0.97),
    narrowSheen: sheen(-1, 0.5, 0.1, 0.92),
    wisps: wisps.join(""),
    // Gradient lines: across the metal, across each side of the feather,
    // and along the whole pen.
    metal: [at(nibEnd * 0.6, 5.4 * k), at(nibEnd * 0.6, -5.4 * k)].map((p) =>
      p.map(r),
    ),
    acrossWide: [at(mid), at(mid, shape.wide * 1.04)].map((p) => p.map(r)),
    acrossNarrow: [at(mid), at(mid, -shape.narrow * 1.04)].map((p) => p.map(r)),
    lengthwise: [at(vaneStart), at(LENGTH)].map((p) => p.map(r)),
    inkLine: [at(0), at(inkEnd)].map((p) => p.map(r)),
  };
}

export type QuillShapes = ReturnType<typeof build>;

export const QUILL_SHAPES: Record<QuillDetail, QuillShapes> = {
  full: build("full"),
  cursor: build("cursor"),
};
