/**
 * The animated logo's clock: plays the opening once (or in a loop) and
 * hands each moment, 0 (closed) to 1 (the logo), to `draw`. Plain
 * JavaScript, so the component can drive it without re-rendering.
 */

export type PlayerOptions = {
  /** Seconds before starting. */
  delay: number;
  /** Seconds the door stays closed. */
  hold: number;
  /** Seconds the door takes to open. */
  duration: number;
  /** Time (0 to 1) to the door's progress (0 to 1). */
  easing: (t: number) => number;
  /** Play again after it ends: true for ever, or a number of extra times. */
  loop: boolean | number;
  /** Seconds to rest on the logo between loops. */
  loopDelay: number;
  onComplete?: () => void;
};

export type Player = {
  readonly playing: boolean;
  /** Close the door and open it from the start. */
  play: () => void;
  stop: () => void;
  /** Stop where it is. */
  pause: () => void;
  /** Carry on from where it was paused. */
  resume: () => void;
  /** Show one moment and stop there. */
  seek: (progress: number) => void;
  /**
   * Open (1) or close (0) from wherever the door is, at `duration`'s pace
   * and with no hold: closing runs the opening exactly backwards. Calling
   * it again mid-way turns the door around.
   */
  moveTo: (target: 0 | 1) => void;
};

/** `options` is read on every frame, so its timing can change while it runs. */
export function createPlayer(
  draw: (progress: number) => void,
  options: () => PlayerOptions,
): Player {
  let raf = 0;
  let timer = 0;
  let start = 0;
  let pausedAt = -1;
  let plays = 0;
  // Where the door is in time (0 to 1), and where moveTo is taking it.
  let time = 0;
  let target: 0 | 1 = 0;
  let last = 0;

  const tick = (now: number) => {
    const o = options();
    const t = (now - start) / 1000 - o.delay - o.hold;
    time = Math.min(1, Math.max(0, t / o.duration));
    draw(o.easing(time));
    if (time < 1) {
      raf = requestAnimationFrame(tick);
      return;
    }
    raf = 0;
    plays += 1;
    o.onComplete?.();
    const again =
      o.loop === true || (typeof o.loop === "number" && plays <= o.loop);
    if (again)
      timer = window.setTimeout(() => {
        // Loops skip the delay: they rest on the logo, then close and open.
        start = performance.now() - o.delay * 1000;
        draw(0);
        raf = requestAnimationFrame(tick);
      }, o.loopDelay * 1000);
  };

  const towards = (now: number) => {
    const o = options();
    const step = last ? (now - last) / 1000 / o.duration : 0;
    last = now;
    time = target ? Math.min(1, time + step) : Math.max(0, time - step);
    draw(o.easing(time));
    if (time !== target) {
      raf = requestAnimationFrame(towards);
      return;
    }
    raf = 0;
    if (target === 1) o.onComplete?.();
  };

  const stop = () => {
    cancelAnimationFrame(raf);
    clearTimeout(timer);
    raf = 0;
  };

  return {
    get playing() {
      return raf !== 0;
    },
    play() {
      stop();
      plays = 0;
      pausedAt = -1;
      start = performance.now();
      draw(0);
      raf = requestAnimationFrame(tick);
    },
    stop,
    pause() {
      if (!raf) return;
      stop();
      pausedAt = performance.now();
    },
    resume() {
      if (pausedAt < 0) return;
      start += performance.now() - pausedAt;
      pausedAt = -1;
      raf = requestAnimationFrame(tick);
    },
    seek(progress) {
      stop();
      pausedAt = -1;
      time = progress;
      draw(progress);
    },
    moveTo(to) {
      stop();
      pausedAt = -1;
      target = to;
      last = 0;
      raf = requestAnimationFrame(towards);
    },
  };
}
