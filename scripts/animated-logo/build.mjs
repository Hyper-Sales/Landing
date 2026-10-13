// Builds the animated Hyper logo from the owner's SVGs: the door opens and
// the light comes out. The H never changes. The door swings open on its
// hinge, and the light grows out of the doorway (the gap beside the door,
// the floor under it and the spill outside), following the owner's
// GeoGebra lamp model, until the last frame is the logo itself.
//
//   npm run logo:build                       data for the React components
//   npm run logo:build -- --preview <dir>    also standalone SVGs + strips
//
// Writes components/AnimatedLogo/frames-color.ts and frames-monochrome.ts
// (the shapes at SAMPLES moments of the opening, which <AnimatedLogo> and
// <AnimatedLogoMonochrome> blend between) and checks that each last frame
// matches its logo file pixel for pixel. With --preview it also writes
// hyper-logo-animated(-monochrome).svg (SMIL, no JavaScript) and an
// 8-moment frame strip of each for review.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "../..");
const sharp = createRequire(path.join(REPO, "package.json"))("sharp");

// The owner's logo files, with the unused 940 KB color profile stripped.
const SOURCE = path.join(HERE, "source", "logo.svg");
const SOURCE_MONO = path.join(HERE, "source", "logo-monochrome.svg");

// Timing, in seconds: closed, then opening, then resting on the logo.
const HOLD = 0.4;
const OPEN = 2.4;
const TOTAL = 3.0;
const STEPS = 36; // keyframes across the opening (the SMIL previews)
const SAMPLES = 41; // moments of the opening the React components blend between
const LIGHT_FADE = 0.35; // share of the opening over which the light fades in
const ROUND_IN = 0.15; // share of the opening over which the door's bottom-left corner rounds in
// Monochrome only: the outlines of the door and the H meet in sharp points
// at the hinge's foot, which poke out below the door while it moves. Both
// corners there are rounded this much while the door moves: sharp while it
// is closed, rounding as it starts to move, and sharp again over the same
// finish as the black light covers it. (The owner tried rounding later,
// from a third open, and preferred this.)
const HINGE_ROUND = 3;

// ---------------------------------------------------------------- source

// The 940 KB color profile is never referenced by a fill; drop it.
const source = fs
  .readFileSync(SOURCE, "utf8")
  .replace(/<color-profile[\s\S]*?\/>/, "");

const [GX, GY] = source
  .match(/id="layer-MC1"\s+transform="translate\(([^)]*)\)"/)[1]
  .split(",")
  .map(Number);

function attrs(tag) {
  return Object.fromEntries(
    [...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]),
  );
}
const PATHS = Object.fromEntries(
  [...source.matchAll(/<path\s[\s\S]*?\/>/g)]
    .map((m) => attrs(m[0]))
    .map((a) => [a.id, a]),
);
const H = PATHS.path7; // the H, drawn last and never changed
const LIGHT = PATHS.path3;
const DOOR = PATHS.path4;
const KNOB = PATHS.path5;
const fill = (p) => p.style.match(/fill:(#[0-9a-f]{6})/i)[1];

// ---------------------------------------------------------------- geometry

const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const mul = (a, k) => [a[0] * k, a[1] * k];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
const len = (a) => Math.hypot(a[0], a[1]);
const lerp = (a, b, k) => add(a, mul(sub(b, a), k));

function intersect(p1, p2, p3, p4) {
  const d1 = sub(p2, p1);
  const d2 = sub(p4, p3);
  const den = d1[0] * d2[1] - d1[1] * d2[0];
  const k = ((p3[0] - p1[0]) * d2[1] - (p3[1] - p1[1]) * d2[0]) / den;
  return add(p1, mul(d1, k));
}

/** Path data to absolute lines, arcs and curves, in the path's own space. */
function parse(d) {
  const tokens = d.match(
    /[MmLlHhVvAaCcZz]|[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/g,
  );
  const out = [];
  let i = 0;
  let cmd;
  let cur = [0, 0];
  let start = [0, 0];
  const num = () => parseFloat(tokens[i++]);
  const pair = (rel) => {
    const p = [num(), num()];
    return rel ? add(cur, p) : p;
  };
  while (i < tokens.length) {
    if (/[A-Za-z]/.test(tokens[i])) cmd = tokens[i++];
    const rel = cmd === cmd.toLowerCase();
    switch (cmd.toUpperCase()) {
      case "M":
        cur = start = pair(rel);
        cmd = rel ? "l" : "L";
        break;
      case "L": {
        const b = pair(rel);
        out.push({ t: "L", a: cur, b });
        cur = b;
        break;
      }
      case "H": {
        const b = [rel ? cur[0] + num() : num(), cur[1]];
        out.push({ t: "L", a: cur, b });
        cur = b;
        break;
      }
      case "V": {
        const b = [cur[0], rel ? cur[1] + num() : num()];
        out.push({ t: "L", a: cur, b });
        cur = b;
        break;
      }
      case "A": {
        const r = num();
        num(); // ry: every arc in the logo is circular
        num(); // rotation: irrelevant for a circle
        num(); // large-arc flag: every corner is under 180°
        const sweep = num();
        const b = pair(rel);
        out.push({ t: "A", a: cur, b, r, sweep });
        cur = b;
        break;
      }
      case "C": {
        const c1 = pair(rel);
        const c2 = pair(rel);
        const b = pair(rel);
        out.push({ t: "C", a: cur, c1, c2, b });
        cur = b;
        break;
      }
      case "Z":
        if (len(sub(cur, start)) > 1e-9) out.push({ t: "L", a: cur, b: start });
        cur = start;
        break;
    }
  }
  return out;
}

/** The path's own transform, then the layer's, into viewBox units. */
function toView(p) {
  const [a, b, c, d, e, f] = p.transform
    .match(/matrix\(([^)]*)\)/)[1]
    .split(",")
    .map(Number);
  const scale = Math.sqrt(Math.abs(a * d - b * c));
  const flip = a * d - b * c < 0;
  const pt = ([x, y]) => [a * x + c * y + e + GX, b * x + d * y + f + GY];
  return parse(p.d).map((s) => ({
    ...s,
    a: pt(s.a),
    b: pt(s.b),
    ...(s.c1 && { c1: pt(s.c1), c2: pt(s.c2) }),
    ...(s.t === "A" && { r: s.r * scale, sweep: flip ? 1 - s.sweep : s.sweep }),
  }));
}

/**
 * A closed outline of straight edges and rounded corners, as its corner
 * points: each arc becomes the corner where its two edges would meet.
 */
function cornersOf(segments) {
  const n = segments.length;
  const corners = [];
  segments.forEach((s, k) => {
    const prev = segments[(k - 1 + n) % n];
    const next = segments[(k + 1) % n];
    if (s.t === "A") {
      corners.push({
        v: intersect(prev.a, prev.b, next.a, next.b),
        r: s.r,
        sweep: s.sweep,
      });
    } else if (next.t === "L") {
      corners.push({ v: s.b, r: 0 });
    }
  });
  return corners;
}

/**
 * The outline again, with each rounded corner fitted to its edges. The
 * commands are the same for every frame, so the browser can blend them.
 */
function outline(corners, ref) {
  const n = corners.length;
  let d = "";
  corners.forEach((c, i) => {
    const V = c.v;
    const P = corners[(i - 1 + n) % n].v;
    const N = corners[(i + 1) % n].v;
    const move = i ? "L" : "M";
    if (!ref[i].r) {
      d += move + pt(V);
      return;
    }
    // Directions along the two edges; where an edge has shrunk to nothing,
    // keep the direction it has on the logo.
    const toP = sub(P, V);
    const toN = sub(N, V);
    const u1 = len(toP) > 1e-6 ? mul(toP, 1 / len(toP)) : ref[i].u1;
    const u2 = len(toN) > 1e-6 ? mul(toN, 1 / len(toN)) : ref[i].u2;
    const phi = Math.acos(Math.max(-1, Math.min(1, dot(u1, u2))));
    let r = c.r ?? ref[i].r;
    let reach = r / Math.tan(phi / 2);
    const room = 0.5 * Math.min(len(toP), len(toN));
    if (!(reach <= room)) {
      reach = room;
      r = reach * Math.tan(phi / 2);
    }
    if (!Number.isFinite(r)) r = 0;
    const T1 = add(V, mul(u1, reach));
    const T2 = add(V, mul(u2, reach));
    d += `${move}${pt(T1)}A${f(r)} ${f(r)} 0 0 ${ref[i].sweep} ${pt(T2)}`;
  });
  return d + "Z";
}

const f = (x) => {
  const s = (Math.round(x * 1000) / 1000).toFixed(3).replace(/\.?0+$/, "");
  return s === "-0" ? "0" : s;
};
const pt = ([x, y]) => `${f(x)} ${f(y)}`;

/** Each corner's edge directions on the logo, for degenerate frames. */
function withRef(corners) {
  const n = corners.length;
  const unit = (v) => (len(v) > 1e-9 ? mul(v, 1 / len(v)) : [0, 0]);
  return corners.map((c, i) => ({
    ...c,
    u1: unit(sub(corners[(i - 1 + n) % n].v, c.v)),
    u2: unit(sub(corners[(i + 1) % n].v, c.v)),
  }));
}

/** 3×3 projective map taking quad `from` onto quad `to` (4 points each). */
function homography(from, to) {
  const A = [];
  const B = [];
  from.forEach(([x, y], k) => {
    const [u, v] = to[k];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]);
    B.push(u);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y]);
    B.push(v);
  });
  // Gaussian elimination.
  for (let c = 0; c < 8; c++) {
    let p = c;
    for (let r = c + 1; r < 8; r++)
      if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    [A[c], A[p]] = [A[p], A[c]];
    [B[c], B[p]] = [B[p], B[c]];
    for (let r = 0; r < 8; r++) {
      if (r === c) continue;
      const k = A[r][c] / A[c][c];
      for (let j = c; j < 8; j++) A[r][j] -= k * A[c][j];
      B[r] -= k * B[c];
    }
  }
  const h = B.map((b, k) => b / A[k][k]);
  return ([x, y]) => {
    const w = h[6] * x + h[7] * y + 1;
    return [(h[0] * x + h[1] * y + h[2]) / w, (h[3] * x + h[4] * y + h[5]) / w];
  };
}

// ---------------------------------------------------------------- the logo

// Door corners, in path order: free bottom, free top, hinge top, hinge bottom.
const door1 = withRef(cornersOf(toView(DOOR)));
const [Fb1, Ft1, Ht, Hb] = door1.map((c) => c.v);

// Light corners, in path order: beside the door at the top and at the
// bottom, the hinge, the spill's far right and far bottom, then the doorway
// frame at the bottom and the top.
const light1 = cornersOf(toView(LIGHT));
const [Et1, Eb1, Hl1, R1, B1, Jb, Jt] = light1.map((c) => c.v);

// The light's right edge on the logo is (all but) one straight line from
// the door's bottom-left corner out to the spill's far corner, passing the
// light's corners beside the door and at the hinge. Where they sit along it:
const along = (v, a, b) =>
  dot(sub(v, a), sub(b, a)) / dot(sub(b, a), sub(b, a));
// Where that line meets the door's free edge: the door's bottom-left
// corner, give or take the 0.2 units the logo's light sits off it.
const C1 = intersect(Eb1, Hl1, Fb1, Ft1);
const kHl = along(Hl1, C1, R1);
// The light's hidden corner beside the door sits on the door's bottom
// edge, and keeps its rounding: a turning point a little past it lets the
// outline run back to the door's corner without touching that rounding.
const sEb = along(Eb1, Fb1, Hb);
const K1 = add(Eb1, mul(sub(Hl1, Eb1), 9 / len(sub(Hl1, Eb1))));
const sK = along(K1, Fb1, Hb);

// The light's corners while the door turns: beside the door at the top
// and at the bottom, along the door's bottom edge (hidden behind it) and
// back to the door's bottom-left corner, where the visible edge starts,
// then out along that edge past the hinge. On the logo the extra corners
// sit on the light's own edge, so the outline encloses exactly what it
// did. The hinge corner's 431-unit radius only bends the edge by 1.2°, so
// it stays sharp (a 0.02-unit change on the logo).
const light1x = withRef([
  light1[0],
  light1[1],
  { v: K1, r: 0 },
  { v: C1, r: 0 },
  { ...light1[2], r: 0 },
  ...light1.slice(3),
]);

// The knob, as drawn. It stays round: it rides on the door, and as the
// door swings it away from us it gets smaller, by as much as the door
// itself shrinks at that spot. On the logo it is exactly as drawn.
const knobSegments = toView(KNOB);
const knobPoints = knobSegments.flatMap((s) => [s.a, s.c1, s.c2, s.b]);
const knobCenter = [0, 1].map(
  (axis) =>
    (Math.min(...knobPoints.map((v) => v[axis])) +
      Math.max(...knobPoints.map((v) => v[axis]))) /
    2,
);
function knobAt(warp) {
  const center = warp(knobCenter);
  // The door's height around the knob, now against on the logo.
  const span = (w) =>
    len(sub(w(add(knobCenter, [0, 5])), w(add(knobCenter, [0, -5]))));
  const scale = span(warp) / span((v) => v);
  return knobPath((v) => add(center, mul(sub(v, knobCenter), scale)));
}
function knobPath(map = (v) => v) {
  let d = `M${pt(map(knobSegments[0].a))}`;
  for (const s of knobSegments)
    d += `C${pt(map(s.c1))} ${pt(map(s.c2))} ${pt(map(s.b))}`;
  return d + "Z";
}

const doorRounded = door1.map((c, i) =>
  i === 3 ? { ...c, r: HINGE_ROUND, sweep: door1[0].sweep } : c,
);

// The H as corners, for the monochrome version only: its own sharp corner
// at the hinge's foot gets the same small rounding while the door moves.
// The turn there decides the arc's direction, as for the logo's arcs.
const hCorners = cornersOf(toView(H));
const hFoot = hCorners.reduce(
  (best, c, i) =>
    len(sub(c.v, Hb)) < len(sub(hCorners[best].v, Hb)) ? i : best,
  0,
);
const turn = (P, V, N) => {
  const a = sub(V, P);
  const b = sub(N, V);
  return a[0] * b[1] - a[1] * b[0] > 0 ? 1 : 0;
};
{
  // Check the rule against a rounded corner of the logo's own.
  const n = hCorners.length;
  const i = hCorners.findIndex((c) => c.r > 0);
  const own = turn(
    hCorners[(i - 1 + n) % n].v,
    hCorners[i].v,
    hCorners[(i + 1) % n].v,
  );
  if (own !== hCorners[i].sweep)
    throw new Error("arc direction rule does not match the logo");
}
const hRounded = withRef(
  hCorners.map((c, i, all) =>
    i === hFoot
      ? {
          ...c,
          r: HINGE_ROUND,
          sweep: turn(
            all[(i - 1 + all.length) % all.length].v,
            c.v,
            all[(i + 1) % all.length].v,
          ),
        }
      : c,
  ),
);

// ---------------------------------------------------------------- the lamp
//
// The light on the floor follows the owner's GeoGebra model
// (Desktop/HyperAnimated.ggb). It has a doorway 1 wide and 2.2 tall in the
// wall y = 0, and a door hinged at x = 1 whose free edge swings into the
// room, F0(θ) = (1 − cos θ, sin θ). A lamp inside the room lights the
// floor outside through the gap. The lit area is a wedge: from the
// doorway's corner A0 out to A1s (the doorway's top corner, cast on the
// floor), and from the door's free edge F0 out to F1s (its top, cast on
// the floor). Everything past the door's edge is in its shadow.

const DOOR_HEIGHT = 2.2;
const OWNER_LAMP = { x: 0.5, y: 2, z: 3.5 };

/** A point at the door's height, cast from the lamp onto the floor. */
function cast(lamp, [x, y]) {
  const k = lamp.z / (lamp.z - DOOR_HEIGHT);
  return [lamp.x + k * (x - lamp.x), lamp.y + k * (y - lamp.y)];
}
const freeEdge = (t) => [1 - Math.cos(t), Math.sin(t)];

/** The model's floor onto the logo, through four points they share. */
const floorMap = (theta, lamp) =>
  homography(
    [[0, 0], [1, 0], freeEdge(theta), cast(lamp, [0, 0])],
    [Jb, Hb, C1, B1],
  );

/**
 * The lamp that makes the model's last frame the logo: keep the owner's
 * lamp height, try each opening angle, solve for the rest (Newton), and
 * keep the fit that moves the owner's lamp the least.
 */
function fitLamp() {
  const miss = (theta, x, y) => {
    const lamp = { x, y, z: OWNER_LAMP.z };
    return sub(floorMap(theta, lamp)(cast(lamp, freeEdge(theta))), R1);
  };
  let best = null;
  for (let deg = 20; deg <= 160; deg += 0.25) {
    const theta = (deg * Math.PI) / 180;
    let [x, y] = [OWNER_LAMP.x, OWNER_LAMP.y];
    for (let i = 0; i < 60; i++) {
      const r = miss(theta, x, y);
      if (len(r) < 1e-10) break;
      const e = 1e-6;
      const a = sub(miss(theta, x + e, y), r);
      const b = sub(miss(theta, x, y + e), r);
      const det = (a[0] * b[1] - a[1] * b[0]) / (e * e);
      if (!det) break;
      x -= (b[1] * r[0] - b[0] * r[1]) / e / det;
      y -= (-a[1] * r[0] + a[0] * r[1]) / e / det;
    }
    const exact = len(miss(theta, x, y)) < 1e-6;
    const moved = Math.hypot(x - OWNER_LAMP.x, y - OWNER_LAMP.y);
    if (exact && y > 0 && (!best || moved < best.moved))
      best = { theta, lamp: { x, y, z: OWNER_LAMP.z }, moved };
  }
  return best;
}
const { theta: THETA1, lamp: LAMP } = fitLamp();
const floor1 = floorMap(THETA1, LAMP);
const farCorner = (theta) => floor1(cast(LAMP, freeEdge(theta)));

/** The model's door angle when the door in the logo is a share p open. */
function angleAt(p) {
  let [lo, hi] = [0, THETA1];
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2;
    if (along(floor1(freeEdge(mid)), Jb, C1) < p) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

// ---------------------------------------------------------------- motion

const ease = (x) => (1 - Math.cos(Math.PI * Math.min(1, Math.max(0, x)))) / 2;

/** The door, knob and light at opening progress p (0 closed, 1 the logo). */
function frame(p, { hingeRound = 0 } = {}) {
  // The door's free edge travels from the doorway frame to where it is on
  // the logo; the hinge never moves.
  const Fb = lerp(Jb, Fb1, p);
  const Ft = lerp(Jt, Ft1, p);
  // The door's bottom-left corner is sharp while the door moves, so the
  // light's edge leaves exactly from it; it rounds in over the slow finish
  // (the last 15% of the opening) to end as drawn on the logo.
  const roundIn = ease((p - (1 - ROUND_IN)) / ROUND_IN);
  // The hinge's foot (monochrome): see HINGE_ROUND.
  const hingeR = hingeRound * ease(p / ROUND_IN) * (1 - roundIn);
  const door = door1.map((c, i) => ({
    ...c,
    v: [Fb, Ft, Ht, Hb][i],
    r: i === 0 ? c.r * roundIn : i === 3 ? hingeR : c.r,
  }));

  const warp = homography([Fb1, Ft1, Ht, Hb], [Fb, Ft, Ht, Hb]);

  // Light: the strip beside the door ends just behind the door's edge,
  // along the top of the doorway…
  const behind = Ft[0] + (Et1[0] - Ft1[0]) * p;
  const Et = intersect(Jt, Et1, [behind, 0], [behind, 1]);
  // …its right edge is one straight line from the door's bottom-left
  // corner out across the floor, so the light spreads under the door from
  // that corner. On the floor it follows the lamp: the far end of its left
  // edge never moves (the doorway's top corner, cast), and the far end of
  // its right edge (the door's top corner, cast) swings out as the door
  // opens. Closed, the two edges meet and there is no light at all.
  const C = add(Fb, mul(sub(C1, Fb1), p));
  const R = add(farCorner(angleAt(p)), mul(sub(R1, farCorner(THETA1)), p));
  const B = B1;
  const onDoor = (k, v1) =>
    add(lerp(Fb, Hb, k), mul(sub(v1, lerp(Fb1, Hb, k)), p));
  const Eb = onDoor(sEb, Eb1);
  const K = onDoor(sK, K1);
  const Hl = add(lerp(C, R, kHl), mul(sub(Hl1, lerp(C1, R1, kHl)), p));
  const light = [Et, Eb, K, C, Hl, R, B, Jb, Jt].map((v, i) => ({
    ...light1x[i],
    v,
  }));

  return {
    // With a hinge rounding the hinge's foot is always drawn as an arc
    // (of size 0 on the logo), so every frame has the same commands.
    door: outline(door, hingeRound ? doorRounded : door1),
    light: outline(light, light1x),
    knob: knobAt(warp),
    h: hingeRound
      ? outline(
          hRounded.map((c, i) => (i === hFoot ? { ...c, r: hingeR } : c)),
          hRounded,
        )
      : null,
  };
}

// ---------------------------------------------------------------- output

const args = process.argv.slice(2);
const PREVIEW =
  args.includes("--preview") &&
  path.resolve(args[args.indexOf("--preview") + 1]);
const DATA_DIR = path.join(REPO, "components", "AnimatedLogo");

// SMIL keyframes: closed through the hold, then the opening, then the logo.
const times = [0];
const progress = [0];
for (let k = 0; k <= STEPS; k++) {
  times.push(HOLD + (OPEN * k) / STEPS);
  progress.push(ease(k / STEPS));
}
times.push(TOTAL);
progress.push(1);

const keyTimes = times.map((t) => f(t / TOTAL)).join(";");
// How far the light has come in, 0 to 1: its opacity, and the share of
// its outline (monochrome) it has, so it never shows as a line at first.
const lightIn = times.map((t) => ease((t - HOLD) / (OPEN * LIGHT_FADE)));

const anim = (attr, values) =>
  `<animate attributeName="${attr}" dur="${TOTAL}s" fill="freeze" calcMode="linear" keyTimes="${keyTimes}" values="${values}"/>`;

/** Path data with its numbers taken out: frames that blend must match. */
const commandsOf = (d) => d.replace(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi, "#");

// Both logos share every shape and the motion; they differ in paint, in an
// outline on the H, door and light (monochrome), and in a 2.5-unit margin
// that makes room for it.
const VARIANTS = [
  {
    name: "colorLogo",
    data: "frames-color.ts",
    source: SOURCE,
    shape: {},
    file: "hyper-logo-animated.svg",
    frames: "frames.png",
    background: "#262262",
  },
  {
    name: "monochromeLogo",
    data: "frames-monochrome.ts",
    source: SOURCE_MONO,
    shape: { hingeRound: HINGE_ROUND },
    file: "hyper-logo-animated-monochrome.svg",
    frames: "frames-monochrome.png",
    background: "#ffffff",
  },
];

const written = [];
for (const variant of VARIANTS) {
  const final = frame(1, variant.shape);
  const text = fs
    .readFileSync(variant.source, "utf8")
    .replace(/<color-profile[\s\S]*?\/>/, "");
  const viewBox = text.match(/viewBox="([^"]*)"/)[1];
  const [, , W, Hh] = viewBox.split(" ").map(Number);
  const [gx, gy] = text
    .match(/id="layer-MC1"\s+transform="translate\(([^)]*)\)"/)[1]
    .split(",")
    .map(Number);
  const styles = Object.fromEntries(
    [...text.matchAll(/<path\s[\s\S]*?\/>/g)]
      .map((m) => attrs(m[0]))
      .map((a) => [a.id, a.style]),
  );
  const SCALE = 4 / 3; // the paths' own transform
  /** A path's fill and outline; the moving shapes are scaled like the paths. */
  const styleOf = (id, scale = 1) => {
    const style = styles[id];
    const stroke = style.match(/stroke:(#[0-9a-f]{6})/i)?.[1];
    return {
      fill: style.match(/fill:(#[0-9a-f]{6})/i)[1],
      ...(stroke && {
        stroke,
        strokeWidth: Number(
          f(parseFloat(style.match(/stroke-width:([\d.]+)/)[1]) * scale),
        ),
      }),
    };
  };
  const paint = (id, scale = 1, width) => {
    const s = styleOf(id, scale);
    if (!s.stroke) return `fill="${s.fill}"`;
    return `fill="${s.fill}" stroke="${s.stroke}" stroke-width="${width ?? s.strokeWidth}"`;
  };
  const lightStroke = styleOf("path3", SCALE).strokeWidth;
  const lightWidth = (k) => f(lightStroke * k);
  const hTransform = `translate(${gx},${gy}) ${H.transform}`;
  const hPath = `<path ${paint("path7")} transform="${hTransform}" d="${H.d}"/>`;
  // The shapes were computed for the color logo; shift them onto this one.
  const shift = [f(gx - GX), f(gy - GY)];
  const open =
    shift[0] === "0" && shift[1] === "0"
      ? ""
      : `<g transform="translate(${shift.join(" ")})">\n`;
  const close = open ? "</g>\n" : "";

  // 1. Data for the React components: each shape at SAMPLES moments.
  const samples = Array.from({ length: SAMPLES }, (_, i) =>
    frame(i / (SAMPLES - 1), variant.shape),
  );
  const shape = (key, id) => {
    const frames = samples.map((s) => s[key]);
    if (new Set(frames.map(commandsOf)).size !== 1)
      throw new Error(`${key}: frames must share their commands to blend`);
    return { ...styleOf(id, SCALE), frames };
  };
  const data = {
    viewBox: [0, 0, W, Hh],
    shift: shift.map(Number),
    timing: { hold: HOLD, duration: OPEN },
    lightFade: LIGHT_FADE,
    light: shape("light", "path3"),
    door: shape("door", "path4"),
    knob: shape("knob", "path5"),
    h: final.h
      ? shape("h", "path7")
      : { ...styleOf("path7"), d: H.d, transform: hTransform },
  };
  const out = path.join(DATA_DIR, variant.data);
  fs.writeFileSync(
    out,
    `// Generated by scripts/animated-logo/build.mjs from ${path.relative(REPO, variant.source)}.
// Do not edit by hand: change the script and run \`npm run logo:build\`.

import type { LogoAnimationData } from "./engine";

export const ${variant.name}: LogoAnimationData = ${JSON.stringify(data)};
`,
  );
  written.push(out);

  /** One moment as a still SVG, on the variant's background, for rendering. */
  const still = (p) => {
    const fr = frame(p, variant.shape);
    const k = ease(p / LIGHT_FADE);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${W}" height="${Hh}">
<rect width="100%" height="100%" fill="${variant.background}"/>
${open}<path ${paint("path3", SCALE, lightStroke ? lightWidth(k) : undefined)} opacity="${f(k)}" d="${fr.light}"/>
<path ${paint("path4", SCALE)} d="${fr.door}"/>
<path ${paint("path5", SCALE)} d="${fr.knob}"/>
${fr.h ? `<path ${paint("path7", SCALE)} d="${fr.h}"/>\n` : ""}${close}${fr.h ? "" : hPath}
</svg>`;
  };

  const render = (svg, height) =>
    sharp(Buffer.from(svg), { density: (72 * height) / Hh })
      .resize({ height })
      .removeAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

  // 2. The last frame against the original, at 2000 px tall.
  const original = text.replace(
    /(<g\s+id="layer-MC1")/,
    `<rect width="100%" height="100%" fill="${variant.background}"/>$1`,
  );
  const [mine, theirs] = await Promise.all([
    render(still(1), 2000),
    render(original, 2000),
  ]);
  let worst = 0;
  let over2 = 0;
  for (let i = 0; i < mine.data.length; i++) {
    const diff = Math.abs(mine.data[i] - theirs.data[i]);
    worst = Math.max(worst, diff);
    if (diff > 2) over2++;
  }
  console.log(
    `${variant.data}: last frame vs logo at ${mine.info.width}×${mine.info.height}: ` +
      `largest difference ${worst}/255, ${over2} channel values differ by more than 2`,
  );

  if (!PREVIEW) continue;

  // 3. The standalone animation (SMIL) and eight moments side by side.
  const frames = progress.map((p) => frame(p, variant.shape));
  const lightAnim =
    anim("d", frames.map((fr) => fr.light).join(";")) +
    anim("opacity", lightIn.map(f).join(";")) +
    (lightStroke
      ? anim("stroke-width", lightIn.map(lightWidth).join(";"))
      : "");
  const animated = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" role="img" aria-label="Hyper">
<style>.still{display:none}@media (prefers-reduced-motion:reduce){.moving{display:none}.still{display:inline}}</style>
${open}<g class="moving">
<path ${paint("path3", SCALE)} d="${final.light}">${lightAnim}</path>
<path ${paint("path4", SCALE)} d="${final.door}">${anim("d", frames.map((fr) => fr.door).join(";"))}</path>
<path ${paint("path5", SCALE)} d="${knobPath()}">${anim("d", frames.map((fr) => fr.knob).join(";"))}</path>
${final.h ? `<path ${paint("path7", SCALE)} d="${final.h}">${anim("d", frames.map((fr) => fr.h).join(";"))}</path>\n` : ""}</g>
<g class="still">
<path ${paint("path3", SCALE)} d="${final.light}"/>
<path ${paint("path4", SCALE)} d="${final.door}"/>
<path ${paint("path5", SCALE)} d="${knobPath()}"/>
</g>
${close}${final.h ? `<g class="still">${hPath}</g>` : hPath}
</svg>
`;
  fs.mkdirSync(PREVIEW, { recursive: true });
  fs.writeFileSync(path.join(PREVIEW, variant.file), animated);

  const MOMENTS = [0, 0.1, 0.22, 0.36, 0.5, 0.66, 0.82, 1];
  const TILE = 300;
  const tiles = await Promise.all(
    MOMENTS.map((p) =>
      sharp(Buffer.from(still(p)), { density: (72 * TILE) / Hh })
        .resize({ height: TILE })
        .png()
        .toBuffer(),
    ),
  );
  const tileWidth = Math.round((TILE * W) / Hh);
  const GAP = 12;
  const width = MOMENTS.length * (tileWidth + GAP) - GAP;
  const labels = MOMENTS.map(
    (p, i) =>
      `<text x="${i * (tileWidth + GAP) + tileWidth / 2}" y="${TILE + 26}" font-family="Helvetica" font-size="15" fill="#444" text-anchor="middle">${Math.round(p * 100)}% open</text>`,
  ).join("");
  await sharp({
    create: { width, height: TILE + 40, channels: 3, background: "#e4e4e7" },
  })
    .composite([
      ...tiles.map((input, i) => ({
        input,
        left: i * (tileWidth + GAP),
        top: 0,
      })),
      {
        input: Buffer.from(
          `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${TILE + 40}">${labels}</svg>`,
        ),
        left: 0,
        top: 0,
      },
    ])
    .png()
    .toFile(path.join(PREVIEW, variant.frames));
  console.log(`wrote ${variant.file} and ${variant.frames} to ${PREVIEW}`);
}

// Format the data like the rest of the repo, so `npm run check` passes.
execFileSync(
  path.join(REPO, "node_modules", ".bin", "prettier"),
  ["--write", ...written],
  {
    stdio: "ignore",
  },
);
console.log(
  `wrote ${written.map((w) => path.relative(REPO, w)).join(", ")}; ` +
    `lamp fitted at (${[LAMP.x, LAMP.y, LAMP.z].map((v) => v.toFixed(3)).join(", ")}), ` +
    `door ${((THETA1 * 180) / Math.PI).toFixed(2)}° open on the logo`,
);
