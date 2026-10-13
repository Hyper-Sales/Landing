"use client";

import { useRef, useState } from "react";

import { AnimatedLogo } from "@/components/AnimatedLogo/AnimatedLogo";
import { AnimatedLogoMonochrome } from "@/components/AnimatedLogo/AnimatedLogoMonochrome";
import { EASINGS, type EasingName } from "@/components/AnimatedLogo/engine";

import type { AnimatedLogoHandle } from "@/components/AnimatedLogo/DoorLogo";

const BACKGROUNDS = {
  color: ["#0D3897", "#262262", "#0b0b0f"],
  monochrome: ["#ffffff", "#f4f4f5", "#0D3897"],
};

const DEFAULTS = {
  hold: 0.4,
  duration: 2.4,
  delay: 0,
  loopDelay: 1.5,
  easing: "sine" as EasingName,
};

const LABEL = "flex flex-col gap-1.5 text-sm text-stone-600";
const FIELD =
  "rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900";

/** Props that differ from the defaults, as JSX attributes. */
function propsCode(props: Record<string, unknown>) {
  return Object.entries(props)
    .filter(([, v]) => v !== undefined)
    .map(([k, v]) =>
      typeof v === "string"
        ? `${k}="${v}"`
        : v === true
          ? k
          : `${k}={${JSON.stringify(v)}}`,
    )
    .join(" ");
}

export function Playground() {
  const logo = useRef<AnimatedLogoHandle>(null);
  const [variant, setVariant] = useState<"color" | "monochrome">("color");
  const [background, setBackground] = useState(BACKGROUNDS.color[0]);
  const [hold, setHold] = useState(DEFAULTS.hold);
  const [duration, setDuration] = useState(DEFAULTS.duration);
  const [delay, setDelay] = useState(DEFAULTS.delay);
  const [easing, setEasing] = useState<EasingName>(DEFAULTS.easing);
  const [loop, setLoop] = useState(false);
  const [loopDelay, setLoopDelay] = useState(DEFAULTS.loopDelay);
  const [replayOnHover, setReplayOnHover] = useState(false);
  const [play, setPlay] = useState<"mount" | "visible" | "manual">("mount");
  const [scrub, setScrub] = useState(false);
  const [hoverDrive, setHoverDrive] = useState(false);
  const [doorOpen, setDoorOpen] = useState(false);
  const [progress, setProgress] = useState(1);
  // Changing a timing replays it, so the change can be seen.
  const [run, setRun] = useState(0);

  const props = {
    play: scrub || hoverDrive || play === "visible" ? undefined : play,
    delay: delay !== DEFAULTS.delay ? delay : undefined,
    hold: hold !== DEFAULTS.hold ? hold : undefined,
    duration: duration !== DEFAULTS.duration ? duration : undefined,
    easing: easing !== DEFAULTS.easing ? easing : undefined,
    loop: loop || undefined,
    loopDelay: loop && loopDelay !== DEFAULTS.loopDelay ? loopDelay : undefined,
    replayOnHover: replayOnHover || undefined,
    progress: scrub ? progress : undefined,
    open: hoverDrive && !scrub ? doorOpen : undefined,
  };
  const Logo = variant === "color" ? AnimatedLogo : AnimatedLogoMonochrome;
  const name = variant === "color" ? "AnimatedLogo" : "AnimatedLogoMonochrome";
  // The open prop is the page's own state: show it by name.
  const code = `<${name} className="w-80" ${[propsCode({ ...props, open: undefined }), props.open !== undefined ? "open={doorOpen}" : ""].filter(Boolean).join(" ")} />`;

  const number = (
    label: string,
    value: number,
    set: (v: number) => void,
    max: number,
  ) => (
    <label className={LABEL}>
      <span>
        {label}: <b className="text-stone-900">{value.toFixed(1)} s</b>
      </span>
      <input
        type="range"
        min={0}
        max={max}
        step={0.1}
        value={value}
        onChange={(e) => {
          set(Number(e.target.value));
          setRun((r) => r + 1);
        }}
      />
    </label>
  );

  return (
    <main className="page-width grid gap-8 pt-32 pb-20 font-sans lg:grid-cols-[1fr_22rem]">
      <section
        className="flex min-h-[28rem] items-center justify-center rounded-3xl p-10"
        style={{ background }}
        onPointerEnter={() => setDoorOpen(true)}
        onPointerLeave={() => setDoorOpen(false)}
      >
        <Logo
          key={`${variant}-${run}-${scrub}-${play}-${hoverDrive}`}
          ref={logo}
          className="w-full max-w-sm"
          {...props}
        />
      </section>

      <aside className="flex flex-col gap-5">
        <h1 className="text-2xl font-medium tracking-tight">Animated logo</h1>

        <div className="flex gap-2">
          {(["color", "monochrome"] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={variant === v}
              onClick={() => {
                setVariant(v);
                setBackground(BACKGROUNDS[v][0]);
              }}
              className="rounded-full border border-stone-200 px-4 py-2 text-sm capitalize aria-pressed:border-stone-900 aria-pressed:bg-stone-900 aria-pressed:text-white"
            >
              {v}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          {BACKGROUNDS[variant].map((b) => (
            <button
              key={b}
              type="button"
              aria-label={`Background ${b}`}
              aria-pressed={background === b}
              onClick={() => setBackground(b)}
              className="size-9 rounded-full border border-stone-300 aria-pressed:ring-2 aria-pressed:ring-stone-900 aria-pressed:ring-offset-2"
              style={{ background: b }}
            />
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => logo.current?.replay()}
            className="rounded-full bg-blue-700 px-4 py-2 text-sm text-white"
          >
            Replay
          </button>
          <button
            type="button"
            onClick={() => logo.current?.pause()}
            className="rounded-full border border-stone-200 px-4 py-2 text-sm"
          >
            Pause
          </button>
          <button
            type="button"
            onClick={() => logo.current?.resume()}
            className="rounded-full border border-stone-200 px-4 py-2 text-sm"
          >
            Resume
          </button>
        </div>

        <label className={LABEL}>
          play
          <select
            className={FIELD}
            value={play}
            onChange={(e) => {
              setPlay(e.target.value as typeof play);
              setRun((r) => r + 1);
            }}
          >
            <option value="mount">mount: as soon as the page loads</option>
            <option value="visible">visible: when scrolled into view</option>
            <option value="manual">manual: only through the handle</option>
          </select>
        </label>

        <label className="flex items-center gap-2 text-sm text-stone-600">
          <input
            type="checkbox"
            checked={hoverDrive}
            onChange={(e) => setHoverDrive(e.target.checked)}
          />
          Open on hover (open), as on Contact Us
        </label>

        <label className="flex items-center gap-2 text-sm text-stone-600">
          <input
            type="checkbox"
            checked={scrub}
            onChange={(e) => setScrub(e.target.checked)}
          />
          Scrub by hand (progress)
        </label>
        {scrub && (
          <label className={LABEL}>
            <span>
              progress: <b className="text-stone-900">{progress.toFixed(2)}</b>
            </span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.005}
              value={progress}
              onChange={(e) => setProgress(Number(e.target.value))}
            />
          </label>
        )}

        {number("hold", hold, setHold, 3)}
        {number("duration", duration, setDuration, 8)}
        {number("delay", delay, setDelay, 3)}

        <label className={LABEL}>
          easing
          <select
            className={FIELD}
            value={easing}
            onChange={(e) => {
              setEasing(e.target.value as EasingName);
              setRun((r) => r + 1);
            }}
          >
            {Object.keys(EASINGS).map((e) => (
              <option key={e}>{e}</option>
            ))}
          </select>
        </label>

        <label className="flex items-center gap-2 text-sm text-stone-600">
          <input
            type="checkbox"
            checked={loop}
            onChange={(e) => {
              setLoop(e.target.checked);
              setRun((r) => r + 1);
            }}
          />
          loop
        </label>
        {loop && number("loopDelay", loopDelay, setLoopDelay, 5)}

        <label className="flex items-center gap-2 text-sm text-stone-600">
          <input
            type="checkbox"
            checked={replayOnHover}
            onChange={(e) => setReplayOnHover(e.target.checked)}
          />
          replayOnHover
        </label>

        <div className="rounded-xl bg-stone-900 p-4 font-mono text-[13px] leading-relaxed break-all text-stone-100">
          {code}
        </div>
        <button
          type="button"
          onClick={() => navigator.clipboard?.writeText(code)}
          className="self-start rounded-full border border-stone-200 px-4 py-2 text-sm"
        >
          Copy code
        </button>
      </aside>
    </main>
  );
}
