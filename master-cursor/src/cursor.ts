import {
  fieldCaretOffset,
  fontSizeOf,
  isField,
  setFieldValue,
  textCaret,
  type Point,
} from "./caret";
import { QUILL_TIP } from "./geometry";
import { InkDots, type Activity } from "./ink";
import { quillSvg } from "./quill-svg";
import { swingStep, swingTarget } from "./swing";

/**
 * Where the pen should go: an element, a CSS selector, a point in viewport
 * pixels (as `clientX` / `clientY`), or a function that returns one.
 */
export type Target = Element | string | Point | (() => Point);

export type MasterCursorOptions = {
  /**
   * The pen stays inside this element. Default: the whole window. A
   * container that is not positioned gets `position: relative`.
   */
  container?: HTMLElement;
  /** The name on the pen's tag. */
  label?: string;
  /** The pen's box in px. Below 40 the feather gets vague. */
  size?: number;
  /** The ink, the tag and the click's blot. */
  color?: string;
  zIndex?: number;
  /** How far the feather swings as the pen moves: 1 is the default, 0 none. */
  lean?: number;
  /** How fast the pen travels: 1 is the default, 2 twice as fast. */
  pace?: number;
  /** The ink line the nib leaves while it writes. */
  trail?: boolean;
};

export type MoveOptions = {
  /** The spot inside the element, as shares of its box. Default: its middle. */
  anchor?: [number, number];
  /** How long the move takes, in ms. Default: by distance. */
  duration?: number;
};

export type ClickOptions = MoveOptions & {
  /** Also click the element for real. Default: the pen only shows it. */
  perform?: boolean;
};

export type WriteOptions = {
  /** Characters a second. */
  speed?: number;
  /**
   * Put the text in the element as the pen writes it. Turn it off when the
   * app fills the element itself and the pen should only show it.
   */
  fill?: boolean;
  /** Start from empty. Off: the pen adds to what is there. */
  clear?: boolean;
  /** Called with the text so far, in place of filling the element. */
  onText?: (text: string) => void;
};

/** Strokes a second while writing. */
const STROKES = 7.5;
/** How long the ink line stays wet, in ms. */
const INK_LIFE = 700;

const now = () => performance.now();
const sleep = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));
const clamp = (v: number, lo: number, hi: number) =>
  Math.max(lo, Math.min(hi, v));
/** A steady 0–1 number from a whole number. */
const hash = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

let count = 0;

type Move = {
  from: Point;
  to: () => Point;
  start: number;
  duration: number;
  bow: number;
  done: () => void;
};

type InkPoint = { x: number; y: number; t: number; gap: boolean };

/**
 * The Master agent's pen, shown at work on a page: it glides to a spot with
 * its feather trailing the move, writes with real strokes and an ink line,
 * and clicks with a blot of ink. Actions run one after another:
 *
 *   const pen = createMasterCursor();
 *   await pen.write("#name", "Dana, front desk");
 *   await pen.click("#publish");
 *   await pen.hide();
 */
export class MasterCursor {
  private readonly layer: HTMLDivElement;
  private readonly canvas: HTMLCanvasElement;
  private readonly root: HTMLDivElement;
  private readonly pen: HTMLDivElement;
  private readonly tag: HTMLSpanElement;
  private readonly tagName: HTMLElement;
  private readonly tagInk: HTMLSpanElement;
  private readonly tagStatus: HTMLSpanElement;
  private tagDots: InkDots | null = null;
  private readonly size: number;
  private readonly color: string;
  private readonly trail: boolean;
  private readonly still: MediaQueryList;
  private readonly observer: ResizeObserver;
  private lean: number;
  private pace: number;

  // The nib, in the layer's pixels: where it rests, and where it is drawn
  // (the two differ by the stroke it is making).
  private bx = 0;
  private by = 0;
  private x = 0;
  private y = 0;
  private vx = 0;
  private vy = 0;
  private angle = 0;
  private spin = 0;
  private placed = false;
  private visible = false;

  private move: Move | null = null;
  private follow: (() => Point) | null = null;
  private writing = false;
  private writeAmount = 0;
  private strokePhase = 0;
  private strokeHeight = 6;
  private penUp = false;
  private dipStart = -1;
  private ink: InkPoint[] = [];

  private frame = 0;
  private last = 0;
  private width = 0;
  private height = 0;
  private tagWidth = 0;
  private tagHeight = 0;
  private queue: Promise<unknown> = Promise.resolve();
  private run = 0;
  private gone = false;

  constructor(options: MasterCursorOptions = {}) {
    const host = options.container ?? document.body;
    const whole = host === document.body;
    this.size = options.size ?? 56;
    this.color = options.color ?? "#1447e6";
    this.lean = options.lean ?? 1;
    this.pace = options.pace ?? 1;
    this.trail = options.trail ?? true;
    this.still = matchMedia("(prefers-reduced-motion: reduce)");
    if (!whole && getComputedStyle(host).position === "static") {
      host.style.position = "relative";
    }

    const layer = document.createElement("div");
    layer.setAttribute("aria-hidden", "true");
    // Pixels from the left in every language.
    layer.dir = "ltr";
    Object.assign(layer.style, {
      position: whole ? "fixed" : "absolute",
      inset: "0",
      overflow: "hidden",
      pointerEvents: "none",
      zIndex: String(options.zIndex ?? 2147483000),
    });

    const canvas = document.createElement("canvas");
    Object.assign(canvas.style, {
      position: "absolute",
      inset: "0",
      width: "100%",
      height: "100%",
    });

    const root = document.createElement("div");
    Object.assign(root.style, {
      position: "absolute",
      left: "0",
      top: "0",
      width: `${this.size}px`,
      height: `${this.size}px`,
      opacity: "0",
      transition: "opacity 220ms ease",
      willChange: "transform",
    });

    const pen = document.createElement("div");
    Object.assign(pen.style, {
      width: "100%",
      height: "100%",
      transformOrigin: `${QUILL_TIP.x * 100}% ${QUILL_TIP.y * 100}%`,
      willChange: "transform",
    });
    pen.innerHTML = quillSvg({
      detail: "cursor",
      ink: this.color,
      id: `mc${++count}`,
    });

    const tag = document.createElement("span");
    Object.assign(tag.style, {
      position: "absolute",
      display: "inline-flex",
      alignItems: "center",
      gap: "6px",
      padding: "3px 9px 4px",
      background: this.color,
      color: "#fff",
      font: "600 12px/1.3 ui-sans-serif, system-ui, sans-serif",
      letterSpacing: "0.01em",
      whiteSpace: "nowrap",
      boxShadow: "0 2px 6px rgba(13,42,120,.25)",
    });
    const tagName = document.createElement("b");
    tagName.style.fontWeight = "600";
    tagName.textContent = options.label ?? "Master agent";
    // The drops that show what it is doing, between its name and the words.
    const tagInk = document.createElement("span");
    tagInk.style.display = "none";
    const tagStatus = document.createElement("span");
    Object.assign(tagStatus.style, { fontWeight: "400", opacity: "0.9" });
    tag.append(tagName, tagInk, tagStatus);

    root.append(pen, tag);
    layer.append(canvas, root);
    host.appendChild(layer);

    this.layer = layer;
    this.canvas = canvas;
    this.root = root;
    this.pen = pen;
    this.tag = tag;
    this.tagName = tagName;
    this.tagInk = tagInk;
    this.tagStatus = tagStatus;
    this.observer = new ResizeObserver(() => this.measure());
    this.observer.observe(layer);
    this.measure();
  }

  // --- What the app calls. Each waits for the one before it. ---

  /** Bring the pen in, at a target or where it last was. */
  show(target?: Target, options?: MoveOptions) {
    return this.enqueue(async () => {
      if (target !== undefined) this.place(this.point(target, options)());
      else if (!this.placed) {
        this.place({ x: this.width / 2, y: this.height / 2 });
      }
      this.setVisible(true);
      await sleep(220);
    });
  }

  hide() {
    return this.enqueue(async () => {
      this.setVisible(false);
      await sleep(240);
    });
  }

  /** Glide to a target and rest there. The pen stays with it if it moves. */
  moveTo(target: Target, options?: MoveOptions) {
    return this.enqueue(() =>
      this.glide(this.point(target, options), options?.duration),
    );
  }

  /** Glide to a target and tap it: the nib dips and leaves a blot of ink. */
  click(target: Target, options?: ClickOptions) {
    return this.enqueue(async (alive) => {
      await this.glide(this.point(target, options), options?.duration);
      if (!alive()) return;
      this.dipStart = now();
      await sleep(120);
      if (!alive()) return;
      this.blot();
      const el = this.element(target);
      if (options?.perform && el instanceof HTMLElement) el.click();
      await sleep(300);
    });
  }

  /**
   * Write text into a field or any element. The pen goes to where the text
   * starts and follows it as it grows, stroke by stroke.
   */
  write(target: Target, text: string, options: WriteOptions = {}) {
    return this.enqueue(async (alive) => {
      const el = this.element(target);
      if (!el) throw new Error("MasterCursor.write needs an element.");
      const field = isField(el);
      const fill = options.fill ?? true;
      const shown = fill || Boolean(options.onText);
      const speed = options.speed ?? 20;
      const before =
        (options.clear ?? true)
          ? ""
          : field
            ? el.value
            : (el.textContent ?? "");
      const put = (value: string) => {
        if (options.onText) options.onText(value);
        else if (fill && field) {
          setFieldValue(el, value);
          if (el instanceof HTMLInputElement) el.scrollLeft = el.scrollWidth;
        } else if (fill) el.textContent = value;
      };
      /** Where the nib rests once `soFar` is written. */
      const end = (soFar: string, share: number) => {
        if (field) {
          const offset = fieldCaretOffset(el, soFar);
          return () => {
            const box = el.getBoundingClientRect();
            return this.local({
              x: box.left + offset.x,
              y: box.top + offset.y,
            });
          };
        }
        if (shown) return () => this.local(textCaret(el));
        // Nothing is put in the element: the pen sweeps along it.
        const rtl = getComputedStyle(el).direction === "rtl";
        return () => {
          const box = el.getBoundingClientRect();
          const along = 8 + (box.width - 16) * (rtl ? 1 - share : share);
          return this.local({
            x: box.left + along,
            y: box.top + box.height * 0.62,
          });
        };
      };

      if (options.clear ?? true) put("");
      await this.glide(end(before, 0));
      if (!alive()) return;
      this.strokeHeight = clamp(fontSizeOf(el) * 0.42, 4, 11);
      this.writing = true;
      for (let i = 1; i <= text.length && alive(); i++) {
        const soFar = before + text.slice(0, i);
        const char = text[i - 1];
        put(soFar);
        this.follow = end(soFar, i / text.length);
        this.penUp = char === " " || char === "\n";
        const pause = /[.,;:!?\n]/.test(char) ? 4 : char === " " ? 1.4 : 1;
        await sleep((1000 / speed) * pause * (0.75 + Math.random() * 0.5));
      }
      this.writing = false;
      this.penUp = false;
      await sleep(280);
    });
  }

  /**
   * What the pen is doing, shown on its tag beside its name: the words,
   * and with an `activity` the ink drops that move for it.
   */
  say(status = "", activity?: Activity) {
    return this.enqueue(async () => {
      this.tagStatus.textContent = status;
      this.tagInk.style.display = activity ? "" : "none";
      if (activity) {
        if (this.tagDots) this.tagDots.set(activity);
        else this.tagDots = new InkDots(this.tagInk, { activity, size: 12 });
      }
      this.measure();
    });
  }

  /** Change the feather's swing or the travel speed; it applies at once. */
  tune(options: Pick<MasterCursorOptions, "lean" | "pace">) {
    if (options.lean !== undefined) this.lean = options.lean;
    if (options.pace !== undefined) this.pace = options.pace;
  }

  /** A pause between actions, in ms. */
  wait(ms: number) {
    return this.enqueue(() => sleep(ms));
  }

  /** Drop everything queued and stay where the pen is. */
  stop() {
    this.run++;
    this.move?.done();
    this.move = null;
    this.writing = false;
    this.penUp = false;
    this.queue = Promise.resolve();
  }

  /** Remove the pen from the page. */
  destroy() {
    this.stop();
    this.gone = true;
    cancelAnimationFrame(this.frame);
    this.observer.disconnect();
    this.tagDots?.destroy();
    this.layer.remove();
  }

  // --- How it works. ---

  /**
   * Run an action after the ones before it. It gets `alive`, which turns
   * false once the pen is stopped or removed.
   */
  private enqueue<T>(action: (alive: () => boolean) => Promise<T>) {
    const run = this.run;
    const alive = () => !this.gone && run === this.run;
    const next = this.queue.then(() => (alive() ? action(alive) : undefined));
    this.queue = next.catch(() => undefined);
    return next;
  }

  private element(target: Target) {
    if (typeof target === "string") return document.querySelector(target);
    return target instanceof Element ? target : null;
  }

  /** Viewport pixels → the layer's own. */
  private local(p: Point): Point {
    const box = this.layer.getBoundingClientRect();
    return { x: p.x - box.left, y: p.y - box.top };
  }

  /** A target as a function, so the pen follows an element that moves. */
  private point(target: Target, options?: MoveOptions): () => Point {
    if (typeof target === "function") return () => this.local(target());
    const el = this.element(target);
    if (el) {
      const [ax, ay] = options?.anchor ?? [0.5, 0.5];
      return () => {
        const box = el.getBoundingClientRect();
        return this.local({
          x: box.left + box.width * ax,
          y: box.top + box.height * ay,
        });
      };
    }
    if (typeof target === "string") {
      throw new Error(`MasterCursor: nothing matches "${target}".`);
    }
    const fixed = target as Point;
    return () => this.local(fixed);
  }

  private place(p: Point) {
    this.bx = this.x = p.x;
    this.by = this.y = p.y;
    this.vx = this.vy = 0;
    this.placed = true;
    this.paint();
  }

  private setVisible(visible: boolean) {
    this.visible = visible;
    this.root.style.opacity = visible ? "1" : "0";
    if (visible && !this.frame) {
      this.last = now();
      this.frame = requestAnimationFrame(this.tick);
    }
  }

  private glide(to: () => Point, duration?: number) {
    const end = to();
    if (!this.visible) {
      // First seen a little way off, so it arrives rather than appears.
      this.place(
        this.placed
          ? { x: this.bx, y: this.by }
          : {
              x: clamp(end.x + 110, 0, this.width),
              y: clamp(end.y + 80, 0, this.height),
            },
      );
      this.setVisible(true);
    }
    const distance = Math.hypot(end.x - this.bx, end.y - this.by);
    if (distance < 2 || this.still.matches) {
      this.move = null;
      this.follow = to;
      if (this.still.matches) this.place(end);
      return sleep(this.still.matches ? 120 : 0);
    }
    return new Promise<void>((done) => {
      this.move?.done();
      this.follow = null;
      this.move = {
        from: { x: this.bx, y: this.by },
        to,
        start: now(),
        duration:
          duration ?? clamp(260 + distance * 0.85, 320, 1050) / this.pace,
        // A hand moves in an arc, not a ruled line.
        bow: Math.min(48, distance * 0.12),
        done,
      };
    });
  }

  private readonly tick = (time: number) => {
    if (this.gone) return;
    const dt = clamp((time - this.last) / 1000, 0.001, 0.034);
    this.last = time;

    // 1. Where the nib rests.
    if (this.move) {
      const { from, to, start, duration, bow } = this.move;
      const k = clamp((time - start) / duration, 0, 1);
      // Slow out, slow in, with no jolt at either end.
      const e = k * k * k * (k * (k * 6 - 15) + 10);
      const end = to();
      const dx = end.x - from.x;
      const dy = end.y - from.y;
      const distance = Math.hypot(dx, dy) || 1;
      // The arc bulges upwards, or to the right on a straight drop.
      let nx = dy / distance;
      let ny = -dx / distance;
      if (ny > 0 || (ny === 0 && nx < 0)) {
        nx = -nx;
        ny = -ny;
      }
      const lift = bow * Math.sin(Math.PI * e);
      this.bx = from.x + dx * e + nx * lift;
      this.by = from.y + dy * e + ny * lift;
      if (k >= 1) {
        const done = this.move.done;
        this.move = null;
        this.follow = to;
        done();
      }
    } else if (this.follow) {
      const p = this.follow();
      // Writing: the nib catches up with the text smoothly. Resting: it
      // stays with its element as the page scrolls.
      const ease = this.writing ? 1 - Math.exp(-dt / 0.07) : 1;
      this.bx += (p.x - this.bx) * ease;
      this.by += (p.y - this.by) * ease;
    }

    // 2. The stroke it is making, on top of where it rests.
    const target = this.writing && !this.still.matches ? 1 : 0;
    this.writeAmount +=
      (target - this.writeAmount) * (1 - Math.exp(-dt / 0.09));
    let ox = 0;
    let oy = 0;
    let inking = false;
    if (this.writeAmount > 0.01) {
      this.strokePhase += dt * STROKES;
      const index = Math.floor(this.strokePhase);
      const u = this.strokePhase - index;
      const kind = hash(index);
      const h = this.strokeHeight * this.writeAmount;
      const first = u < 0.5;
      const hump = Math.sin(Math.PI * (first ? u * 2 : u * 2 - 1));
      if (this.penUp) {
        // Between words the pen lifts off the page.
        oy = -h * 0.9 * Math.sin(Math.PI * u);
      } else {
        // An up-stroke and a smaller one: tall letters reach higher, and
        // some dip under the line.
        const tall = kind > 0.72 ? 1.7 : 1;
        const deep = kind < 0.16;
        oy = first
          ? -h * tall * hump
          : deep
            ? h * 0.75 * hump
            : -h * 0.6 * hump;
        ox = h * 0.34 * Math.sin(2 * Math.PI * u);
        inking = this.writeAmount > 0.4;
      }
    }
    const px = this.bx + ox;
    const py = this.by + oy;

    // 3. How fast the nib is going, smoothed over a few frames.
    const blend = 1 - Math.exp(-dt / 0.04);
    const vx = this.vx + ((px - this.x) / dt - this.vx) * blend;
    const vy = this.vy + ((py - this.y) / dt - this.vy) * blend;
    const ax = (vx - this.vx) / dt;
    const ay = (vy - this.vy) / dt;
    this.vx = vx;
    this.vy = vy;
    this.x = px;
    this.y = py;

    // 4. The feather's swing. Speed and acceleration across the feather
    // push it back, away from where the nib is heading; a spring brings it
    // home, and lets it swing past once when the pen stops.
    const idle = this.move || this.writing ? 0 : 0.018 * Math.sin(time / 620);
    const wanted = this.still.matches
      ? 0
      : swingTarget(vx, vy, ax, ay) * this.lean + idle;
    [this.angle, this.spin] = swingStep(this.angle, this.spin, wanted, dt);

    this.paint(time);
    this.drawInk(time, inking);
    this.frame =
      this.visible || this.ink.length ? requestAnimationFrame(this.tick) : 0;
  };

  private paint(time = now()) {
    const tipX = QUILL_TIP.x * this.size;
    const tipY = QUILL_TIP.y * this.size;
    this.root.style.transform = `translate3d(${(this.x - tipX).toFixed(2)}px,${(
      this.y - tipY
    ).toFixed(2)}px,0)`;

    // A click: the nib presses into the page and lets go.
    let press = 0;
    if (this.dipStart >= 0) {
      const u = (time - this.dipStart) / 320;
      if (u >= 1) this.dipStart = -1;
      else press = Math.sin(Math.PI * Math.min(1, u * 1.6)) * (1 - u);
    }
    this.pen.style.transform = `rotate(${(this.angle - press * 0.16).toFixed(
      4,
    )}rad) scale(${(1 - press * 0.07).toFixed(4)})`;

    // The tag keeps clear of the layer's right and bottom edges.
    const left = this.x + 14 + this.tagWidth > this.width - 6;
    const above = this.y + 12 + this.tagHeight > this.height - 6;
    const t = this.tag.style;
    t.left = left ? "" : `${tipX + 14}px`;
    t.right = left ? `${this.size - tipX + 14}px` : "";
    t.top = above ? "" : `${tipY + 12}px`;
    t.bottom = above ? `${this.size - tipY + 12}px` : "";
    t.borderRadius = above
      ? left
        ? "11px 11px 3px 11px"
        : "11px 11px 11px 3px"
      : left
        ? "11px 3px 11px 11px"
        : "3px 11px 11px 11px";
  }

  /** The wet ink line: it follows the nib and dries away. */
  private drawInk(time: number, inking: boolean) {
    if (!this.trail) return;
    const last = this.ink[this.ink.length - 1];
    if (inking) this.ink.push({ x: this.x, y: this.y, t: time, gap: false });
    else if (last && !last.gap) last.gap = true;
    while (this.ink.length && time - this.ink[0].t > INK_LIFE) this.ink.shift();

    const ctx = this.canvas.getContext("2d");
    if (!ctx) return;
    const ratio = this.canvas.width / (this.width || 1);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, this.width, this.height);
    ctx.lineCap = "round";
    ctx.strokeStyle = this.color;
    for (let i = 1; i < this.ink.length; i++) {
      const a = this.ink[i - 1];
      const b = this.ink[i];
      if (a.gap) continue;
      const fresh = 1 - (time - b.t) / INK_LIFE;
      ctx.globalAlpha = 0.85 * fresh ** 1.5;
      ctx.lineWidth = 0.7 + 1.2 * fresh;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  /** A click's mark: a drop of ink that spreads and soaks away. */
  private blot() {
    const span = 46;
    // An uneven round: a drop never lands as a perfect circle.
    const d = Array.from({ length: 14 }, (_, i) => {
      const turn = (i / 14) * Math.PI * 2;
      const reach = 8.5 + Math.random() * 3.4;
      return `${i ? "L" : "M"}${(Math.cos(turn) * reach).toFixed(1)} ${(
        Math.sin(turn) * reach
      ).toFixed(1)}`;
    }).join("");
    let drops = "";
    for (let i = 0; i < 4; i++) {
      const turn = Math.random() * Math.PI * 2;
      const reach = 14 + Math.random() * 6;
      drops += `<circle cx="${(Math.cos(turn) * reach).toFixed(1)}" cy="${(
        Math.sin(turn) * reach
      ).toFixed(1)}" r="${(0.9 + Math.random() * 1.2).toFixed(1)}"/>`;
    }
    const mark = document.createElement("div");
    Object.assign(mark.style, {
      position: "absolute",
      left: `${this.x - span / 2}px`,
      top: `${this.y - span / 2}px`,
      width: `${span}px`,
      height: `${span}px`,
    });
    mark.innerHTML = `<svg viewBox="${-span / 2} ${-span / 2} ${span} ${span}" width="100%" height="100%" fill="${this.color}" style="display:block;overflow:visible"><path d="${d}Z" stroke="${this.color}" stroke-width="3" stroke-linejoin="round"/>${drops}</svg>`;
    this.layer.insertBefore(mark, this.root);
    const still = this.still.matches;
    mark
      .animate(
        [
          { transform: `scale(${still ? 1 : 0.15})`, opacity: 0.85 },
          { transform: "scale(1)", opacity: 0.5, offset: 0.35 },
          { transform: `scale(${still ? 1 : 1.12})`, opacity: 0 },
        ],
        { duration: 640, easing: "cubic-bezier(.22,1,.36,1)" },
      )
      .finished.catch(() => undefined)
      .then(() => mark.remove());
  }

  private measure() {
    this.width = this.layer.clientWidth;
    this.height = this.layer.clientHeight;
    const ratio = Math.min(2, devicePixelRatio || 1);
    this.canvas.width = Math.round(this.width * ratio);
    this.canvas.height = Math.round(this.height * ratio);
    // Without words their place closes up, so the name keeps its pill.
    this.tagStatus.style.display = this.tagStatus.textContent ? "" : "none";
    this.tagWidth = this.tag.offsetWidth;
    this.tagHeight = this.tag.offsetHeight;
  }
}

export function createMasterCursor(options?: MasterCursorOptions) {
  return new MasterCursor(options);
}
