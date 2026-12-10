// The Master agent's ink: four drops that show what the agent is doing.
// Each activity moves them its own way, and a change of activity carries
// the same four drops from one pattern to the next. A drop stretches along
// its path as it speeds up, the way wet ink does. No dependencies, and no
// blur filters: the drops are plain SVG rectangles with round ends.

export const ACTIVITIES = [
  "idle",
  "thinking",
  "reading",
  "searching",
  "writing",
  "running",
  "speaking",
  "waiting",
  "done",
] as const;

/** What the agent is doing. Each one has its own movement. */
export type Activity = (typeof ACTIVITIES)[number];

/**
 * One drop in a 24-unit box: its middle, its radius, how dark it is (0–1),
 * and how many times taller than wide (above 1 it is an upright bar).
 */
type Drop = { x: number; y: number; r: number; a: number; tall: number };

const TAU = Math.PI * 2;
const FOUR = [0, 1, 2, 3];
/** How long the drops take to get from one activity's pattern to the next, in seconds. */
const MORPH = 0.45;
/** The speed, in units a second, that stretches a drop to almost twice its length. */
const STRETCH_SPEED = 55;

const fract = (v: number) => v - Math.floor(v);
/** 0 to 1, slow at both ends. */
const smooth = (k: number) => {
  const c = Math.max(0, Math.min(1, k));
  return c * c * (3 - 2 * c);
};
const drop = (x: number, y: number, r: number, a = 1, tall = 1): Drop => ({
  x,
  y,
  r,
  a,
  tall,
});

/** Where a written line's drops sit: a baseline that wavers like a hand. */
const letter = (i: number): [number, number] => [
  4.2 + i * 5.2,
  12.6 + (i % 2 ? -2.3 : 1.7),
];

const POSES: Record<Activity, (t: number) => Drop[]> = {
  // At rest: a small diamond.
  idle: () => [
    drop(12, 6.8, 1.9, 0.5),
    drop(17.2, 12, 1.9, 0.5),
    drop(12, 17.2, 1.9, 0.5),
    drop(6.8, 12, 1.9, 0.5),
  ],

  // Stirring the ink: the drops chase each other round, gathering into
  // one as they slow and stringing out as they speed up.
  thinking: (t) => {
    const u = t / 1.5;
    const turn = TAU * (u + 0.12 * Math.sin(TAU * u)) - Math.PI / 2;
    const gap = 0.62 * (1 + 0.75 * Math.cos(TAU * u));
    return FOUR.map((i) => {
      const angle = turn - i * gap;
      return drop(
        12 + 7 * Math.cos(angle),
        12 + 7 * Math.sin(angle),
        2.9 - i * 0.5,
        1 - i * 0.2,
      );
    });
  },

  // A line of text read from its start to its end, then on to the next
  // line: the row slides up and a new one rises in its place.
  reading: (t) => {
    const u = fract(t / 1.5);
    const head = (u / 0.72) * 4.4 - 0.7;
    const turn = smooth((u - 0.72) / 0.28);
    const leaving = turn < 0.5;
    const half = smooth(leaving ? turn * 2 : turn * 2 - 1);
    const lift = leaving ? -4 * half : 4 * (1 - half);
    const fade = leaving ? 1 - half : half;
    return FOUR.map((i) => {
      const read = smooth(1 - Math.abs(head - i) / 1.1);
      return drop(
        3.9 + i * 5.4,
        12 - 1.1 * read + lift,
        1.8 + read,
        (0.42 + 0.58 * read) * fade,
      );
    });
  },

  // Looking around: a lens of three drops that turns as it roams, and the
  // drop that is its handle.
  searching: (t) => {
    const roam = (TAU * t) / 2.8;
    const cx = 10.2 + 1.4 * Math.sin(roam);
    const cy = 10.2 + Math.sin(2 * roam);
    const turn = (TAU * t) / 1.7;
    return [
      ...[0, 1, 2].map((i) => {
        const angle = turn + (i * TAU) / 3;
        return drop(cx + 5 * Math.cos(angle), cy + 5 * Math.sin(angle), 2);
      }),
      drop(cx + 7.6, cy + 7.6, 2.4),
    ];
  },

  // Writing: each drop is drawn out of the one before it, a stroke at a
  // time, then the line dries and the hand starts again.
  writing: (t) => {
    const s = t % 1.9;
    const dry = smooth((s - 1.3) / 0.4);
    return FOUR.map((i) => {
      const drawn = smooth((s - 0.08 - i * 0.24) / 0.2);
      const [x1, y1] = letter(i);
      const [x0, y0] = i ? letter(i - 1) : [x1 - 2.4, y1 + 2];
      return drop(
        x0 + (x1 - x0) * drawn,
        y0 + (y1 - y0) * drawn,
        2.3,
        Math.min(1, drawn * 4) * (1 - dry),
      );
    });
  },

  // Running a step: drops stream across, in at one side and out at the
  // other.
  running: (t) =>
    FOUR.map((i) => {
      const along = fract(t / 1.5 + i / 4);
      const body = Math.sin(Math.PI * along);
      return drop(
        1.5 + 21 * along,
        12,
        0.6 + 1.3 * body,
        Math.min(1, body * 1.6),
      );
    }),

  // Speaking: four bars that rise and fall like a voice.
  speaking: (t) =>
    FOUR.map((i) => {
      const loud =
        Math.abs(Math.sin(TAU * (t * 1.35 + i * 0.21))) *
        (0.55 + 0.45 * Math.sin(TAU * (t * 0.47 + i * 0.37)));
      return drop(4.5 + i * 5, 12, 1.8, 1, 1 + 2.9 * loud);
    }),

  // Waiting for a person: three drops breathing slowly, almost together.
  waiting: (t) => [
    ...[0, 1, 2].map((i) => {
      const breath = smooth(0.5 - 0.5 * Math.cos(TAU * (t / 2.4 - i * 0.07)));
      return drop(5.5 + i * 6.5, 12, 1.9 + 0.5 * breath, 0.4 + 0.6 * breath);
    }),
    drop(12, 12, 0.4, 0),
  ],

  // Done: the drops settle into a tick.
  done: () => [
    drop(5, 12.8, 2.3),
    drop(9.4, 17, 2.3),
    drop(14.2, 11.7, 2.3),
    drop(19, 6.4, 2.3),
  ],
};

/** Activities that hold still once the drops arrive, so their loop can rest. */
const HOLDS: ReadonlySet<Activity> = new Set<Activity>(["idle", "done"]);

/** The moment of each movement shown to people who ask for less motion. */
const STILL: Record<Activity, number> = {
  idle: 0,
  thinking: 0,
  reading: 0.52,
  searching: 0,
  writing: 1.2,
  running: 0.19,
  speaking: 0.3,
  waiting: 1.2,
  done: 0,
};

export type InkDotsOptions = {
  activity?: Activity;
  /** Width and height in px. 12 to 24 reads well beside text. */
  size?: number;
  /** The ink. Default: the text colour around it (`currentColor`). */
  color?: string;
  /** Read aloud; without it the drops are decoration. */
  title?: string;
};

// One frame loop moves every set of drops on the page.
const live = new Set<InkDots>();
let frame = 0;
function beat(ms: number) {
  frame = 0;
  for (const dots of live) dots.draw(ms / 1000);
  wake();
}
function wake() {
  if (!frame && live.size) frame = requestAnimationFrame(beat);
}

/**
 * The drops, drawn into an element:
 *
 *   const dots = createInkDots(el, { activity: "thinking" });
 *   dots.set("writing");
 *
 * They rest while off screen, and stand still for people who ask their
 * system for less motion.
 */
export class InkDots {
  private readonly svg: SVGSVGElement;
  private readonly marks: SVGRectElement[];
  private readonly still: MediaQueryList;
  private readonly watcher: IntersectionObserver | null;
  private activity: Activity;
  /** The drops as last drawn. */
  private shown: Drop[];
  /** Where each drop was a frame ago, and how stretched it is. */
  private wet: { x: number; y: number; len: number; angle: number }[];
  /** A change of activity: the drops it started from, and when. */
  private from: Drop[] | null = null;
  private changed = 0;
  private last = 0;
  private seen = true;

  constructor(host: HTMLElement, options: InkDotsOptions = {}) {
    const size = options.size ?? 16;
    this.activity = options.activity ?? "thinking";
    this.still = matchMedia("(prefers-reduced-motion: reduce)");

    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", String(size));
    svg.setAttribute("height", String(size));
    svg.setAttribute("fill", "currentColor");
    // A drawing, not text: it never mirrors in right-to-left pages.
    svg.setAttribute("direction", "ltr");
    if (options.title) {
      svg.setAttribute("role", "img");
      svg.setAttribute("aria-label", options.title);
    } else svg.setAttribute("aria-hidden", "true");
    Object.assign(svg.style, {
      display: "block",
      flex: "none",
      overflow: "visible",
      color: options.color ?? "",
    });
    this.marks = FOUR.map(() =>
      svg.appendChild(document.createElementNS(ns, "rect")),
    );
    host.appendChild(svg);
    this.svg = svg;

    this.shown = POSES[this.activity](this.time());
    this.wet = this.shown.map(({ x, y }) => ({ x, y, len: 1, angle: 0 }));
    this.paint(this.shown);

    this.watcher =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver((entries) => {
            // Several changes can arrive at once (made off the page, then
            // put on it): the last one is where things stand.
            this.seen = entries[entries.length - 1].isIntersecting;
            if (this.seen) this.start();
            else live.delete(this);
          });
    this.watcher?.observe(svg);
    this.start();
  }

  /** Change what the agent is doing; the drops move over to the new pattern. */
  set(activity: Activity) {
    if (activity === this.activity) return;
    this.activity = activity;
    this.from = this.shown.map((d) => ({ ...d }));
    this.changed = this.time();
    if (this.still.matches) this.draw(this.time());
    else this.start();
  }

  destroy() {
    live.delete(this);
    this.watcher?.disconnect();
    this.svg.remove();
  }

  /** One frame. `t` is the page's clock, in seconds. */
  draw(t: number) {
    if (!this.svg.isConnected) {
      live.delete(this);
      return;
    }
    if (this.still.matches) {
      // No movement: the pattern's clearest moment, held.
      this.from = null;
      this.shown = POSES[this.activity](STILL[this.activity]);
      for (const w of this.wet) w.len = 1;
      this.paint(this.shown);
      live.delete(this);
      return;
    }
    const dt = Math.max(0.001, Math.min(0.05, t - this.last));
    this.last = t;
    const to = POSES[this.activity](t);
    const k = this.from ? smooth((t - this.changed) / MORPH) : 1;
    const from = this.from;
    this.shown =
      from && k < 1
        ? to.map((d, i) => ({
            x: from[i].x + (d.x - from[i].x) * k,
            y: from[i].y + (d.y - from[i].y) * k,
            r: from[i].r + (d.r - from[i].r) * k,
            a: from[i].a + (d.a - from[i].a) * k,
            tall: from[i].tall + (d.tall - from[i].tall) * k,
          }))
        : to;
    if (k >= 1) this.from = null;

    // Wet ink: a drop stretches along its path by how fast it is going.
    this.shown.forEach((d, i) => {
      const w = this.wet[i];
      const dx = d.x - w.x;
      const dy = d.y - w.y;
      const moved = Math.hypot(dx, dy);
      // A drop that wraps round to the other side has jumped, not sped.
      const speed = moved < 7 ? moved / dt : 0;
      const stretch = 1 + Math.min(0.9, speed / STRETCH_SPEED);
      w.len += (stretch - w.len) * (1 - Math.exp(-dt / 0.05));
      if (speed > 3) w.angle = Math.atan2(dy, dx);
      w.x = d.x;
      w.y = d.y;
    });
    this.paint(this.shown);

    if (!this.from && HOLDS.has(this.activity)) live.delete(this);
  }

  private time() {
    return performance.now() / 1000;
  }

  private start() {
    if (!this.seen && !this.still.matches) return;
    this.last = this.time();
    live.add(this);
    wake();
  }

  private paint(drops: Drop[]) {
    drops.forEach((d, i) => {
      const mark = this.marks[i];
      const bar = d.tall > 1.02;
      const len = bar ? d.tall : this.wet[i].len;
      // A stretched drop thins a little; a bar keeps its width.
      const half = bar ? d.r : d.r / (1 + 0.3 * (len - 1));
      const long = d.r * len * 2;
      const turn = bar ? 90 : (this.wet[i].angle * 180) / Math.PI;
      mark.setAttribute("x", (-long / 2).toFixed(2));
      mark.setAttribute("y", (-half).toFixed(2));
      mark.setAttribute("width", long.toFixed(2));
      mark.setAttribute("height", (half * 2).toFixed(2));
      mark.setAttribute("rx", half.toFixed(2));
      mark.setAttribute(
        "transform",
        `translate(${d.x.toFixed(2)} ${d.y.toFixed(2)}) rotate(${turn.toFixed(1)})`,
      );
      mark.setAttribute("opacity", Math.max(0, Math.min(1, d.a)).toFixed(3));
    });
  }
}

export function createInkDots(host: HTMLElement, options?: InkDotsOptions) {
  return new InkDots(host, options);
}
