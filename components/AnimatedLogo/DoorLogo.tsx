"use client";

import {
  type CSSProperties,
  type Ref,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  EASINGS,
  type EasingName,
  frameAt,
  isMoving,
  type LogoAnimationData,
} from "./engine";
import { createPlayer, type Player, type PlayerOptions } from "./player";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export type LogoColors = {
  /** The light from the doorway. */
  light: string;
  door: string;
  knob: string;
  /** The H. */
  h: string;
  /** The monochrome logo's outlines. */
  outline: string;
};

/** Control the animation from a parent: `const logo = useRef<AnimatedLogoHandle>(null)`. */
export type AnimatedLogoHandle = {
  /** Close the door and open it again from the start. */
  replay: () => void;
  /** Stop where it is. */
  pause: () => void;
  /** Carry on from where it was paused. */
  resume: () => void;
  /** Jump to a moment of the opening (0 closed, 1 the logo) and stop there. */
  seek: (progress: number) => void;
};

export type AnimatedLogoProps = {
  /**
   * When the door opens on its own: as soon as the page loads ("mount"),
   * when the logo scrolls into view ("visible", the default), or only when
   * asked through the handle ("manual", which shows the logo until then).
   */
  play?: "mount" | "visible" | "manual";
  /** Seconds to wait before starting. Default 0. */
  delay?: number;
  /** Seconds the door stays closed before it moves. Default 0.4. */
  hold?: number;
  /** Seconds the door takes to open. Default 2.4. */
  duration?: number;
  /**
   * How the door speeds up and slows down. "sine" is the approved one; a
   * function of time (0 to 1) to progress (0 to 1) works from client code.
   */
  easing?: EasingName | ((t: number) => number);
  /** Play again after it ends: true for ever, or a number of extra times. */
  loop?: boolean | number;
  /** Seconds to rest on the logo between loops. Default 1.5. */
  loopDelay?: number;
  /** Close and open again when the pointer moves onto the logo. */
  replayOnHover?: boolean;
  /**
   * Show one moment of the opening, 0 (closed) to 1 (the logo), instead of
   * playing: for scroll- or hover-driven effects, or a still.
   */
  progress?: number;
  /**
   * Drive the door yourself: true opens it from wherever it is, false closes
   * it along the same path backwards, at `duration`'s pace and with no hold.
   * Changing it mid-way turns the door around. For hover or click effects;
   * the logo then doesn't play on its own. Starts as given (closed if false).
   */
  open?: boolean;
  /** Recolor any part; each defaults to the logo's own color. */
  colors?: Partial<LogoColors>;
  /** Accessible name. Default "Hyper". */
  title?: string;
  className?: string;
  style?: CSSProperties;
  /** Called each time the door finishes opening (client code only). */
  onComplete?: () => void;
  ref?: Ref<AnimatedLogoHandle>;
};

/**
 * The Hyper logo with its door opening: the H stays still, the door swings
 * open and the light comes out of the doorway until it is the logo. Use
 * <AnimatedLogo> or <AnimatedLogoMonochrome>, which bring their own data.
 *
 * Never hides the logo: people who turn off motion get the logo itself,
 * and before it plays the closed door is still the H. Each frame is drawn
 * straight into the paths, so playing never re-renders React.
 */
export function DoorLogo({
  data,
  play = "visible",
  delay = 0,
  hold = data.timing.hold,
  duration = data.timing.duration,
  easing = "sine",
  loop = false,
  loopDelay = 1.5,
  replayOnHover = false,
  progress,
  open,
  colors,
  title = "Hyper",
  className,
  style,
  onComplete,
  ref,
}: AnimatedLogoProps & { data: LogoAnimationData }) {
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const controlled = progress !== undefined;
  const driven = open !== undefined;
  // React draws the door where `open` starts; after that the clock moves it,
  // and React must not redraw it on every toggle.
  const [openAtFirst] = useState(open);
  // The moment React draws: closed while the logo is waiting to play, the
  // logo when it won't play on its own, or the moment asked for.
  const resting = controlled
    ? progress
    : reducedMotion || play === "manual"
      ? 1
      : driven
        ? Number(Boolean(openAtFirst))
        : 0;
  const still = useMemo(() => frameAt(data, resting), [data, resting]);

  const svgRef = useRef<SVGSVGElement>(null);
  const lightRef = useRef<SVGPathElement>(null);
  const doorRef = useRef<SVGPathElement>(null);
  const knobRef = useRef<SVGPathElement>(null);
  const hRef = useRef<SVGPathElement>(null);

  // Latest timing for the running animation, without restarting it.
  const options = useRef<PlayerOptions>(null!);
  useEffect(() => {
    options.current = {
      delay,
      hold,
      duration,
      easing: typeof easing === "function" ? easing : EASINGS[easing],
      loop,
      loopDelay,
      onComplete,
    };
  });

  /** Draw one moment straight into the paths. */
  const draw = useCallback(
    (p: number) => {
      const frame = frameAt(data, p);
      lightRef.current?.setAttribute("d", frame.light);
      lightRef.current?.setAttribute("opacity", String(frame.lightIn));
      if (data.light.strokeWidth)
        lightRef.current?.setAttribute(
          "stroke-width",
          String(data.light.strokeWidth * frame.lightIn),
        );
      doorRef.current?.setAttribute("d", frame.door);
      knobRef.current?.setAttribute("d", frame.knob);
      if (frame.h) hRef.current?.setAttribute("d", frame.h);
    },
    [data],
  );

  // The clock, made once the paths are on the page.
  const player = useRef<Player | null>(null);
  useEffect(() => {
    const p = createPlayer(draw, () => options.current);
    player.current = p;
    // Start the clock where React drew the door.
    p.seek(resting);
    return p.stop;
    // `resting` only matters when the clock is made.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draw]);

  // Driven by `open`: move the door toward open or closed.
  useEffect(() => {
    if (!driven || controlled || reducedMotion) return;
    player.current?.moveTo(open ? 1 : 0);
  }, [driven, open, controlled, reducedMotion]);

  useImperativeHandle(
    ref,
    () => ({
      replay: () => player.current?.play(),
      pause: () => player.current?.pause(),
      resume: () => player.current?.resume(),
      seek: (p: number) => player.current?.seek(p),
    }),
    [],
  );

  // Play on its own: on load, or once the logo is in view.
  useEffect(() => {
    if (controlled || driven || reducedMotion || play === "manual") return;
    const p = player.current;
    if (!p) return;
    if (play === "mount") {
      p.play();
      return p.stop;
    }
    const svg = svgRef.current;
    if (!svg) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        p.play();
      },
      { threshold: 0.35 },
    );
    observer.observe(svg);
    return () => {
      observer.disconnect();
      p.stop();
    };
  }, [controlled, driven, reducedMotion, play, draw]);

  const paint = (
    shape: { fill: string; stroke?: string; strokeWidth?: number },
    color: string | undefined,
  ) => ({
    fill: color ?? shape.fill,
    ...(shape.stroke && {
      stroke: colors?.outline ?? shape.stroke,
      strokeWidth: shape.strokeWidth,
    }),
  });

  const h = data.h;
  return (
    <svg
      ref={svgRef}
      viewBox={data.viewBox.join(" ")}
      role="img"
      aria-label={title}
      className={className}
      style={style}
      onPointerEnter={
        replayOnHover && !controlled && !driven && !reducedMotion
          ? () => {
              if (!player.current?.playing) player.current?.play();
            }
          : undefined
      }
    >
      <g transform={`translate(${data.shift.join(" ")})`}>
        <path
          ref={lightRef}
          {...paint(data.light, colors?.light)}
          {...(data.light.strokeWidth && {
            strokeWidth: data.light.strokeWidth * still.lightIn,
          })}
          opacity={still.lightIn}
          d={still.light}
        />
        <path
          ref={doorRef}
          {...paint(data.door, colors?.door)}
          d={still.door}
        />
        <path
          ref={knobRef}
          {...paint(data.knob, colors?.knob)}
          d={still.knob}
        />
        {isMoving(h) && still.h && (
          <path ref={hRef} {...paint(h, colors?.h)} d={still.h} />
        )}
      </g>
      {!isMoving(h) && (
        <path {...paint(h, colors?.h)} transform={h.transform} d={h.d} />
      )}
    </svg>
  );
}
