"use client";

import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Send,
  Volume2,
  VolumeX,
  X,
  Zap,
} from "lucide-react";
import { useMessages, useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { PRIMARY_BUTTON } from "@/components/section-styles";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { buildAgentHref, solutionCatalog } from "@/lib/solutions";
import { cn } from "@/lib/utils";

import { jsxText } from "@/i18n/jsx-text";

import type { CSSProperties, PointerEvent } from "react";
import type { ExampleAgent } from "@/lib/agents";

/**
 * The example agents on /product/agents, after the guides on
 * fruitful.com/guidance: a row of overlapping portrait cards that rise into
 * place when the row scrolls in. Hovering one grows it and tilts it to a new
 * random angle each time, plays its silent loop, and a "More about …" pill
 * follows the pointer on a spring; leaving settles it at a new small tilt.
 * Clicking opens a pop-up with the whole clip (with sound and captions), the
 * agent's bio, style and setup. Below lg the cards swipe sideways.
 *
 * Until an agent has clips, its photo stands in everywhere.
 */

// Fruitful's "guides-bounce" curve (a GSAP CustomEase, "M0,0 C0.084,0.61
// 0.202,0.898 0.327,0.977 0.555,1.121 0.661,0.92 1,1") sampled into a CSS
// easing: a fast rise that overshoots by 3%, dips just under and settles.
const BOUNCE =
  "linear(0 0%, 0.214 3.3%, 0.399 6.9%, 0.507 9.4%, 0.603 12.1%, 0.688 14.8%, 0.761 17.6%, 0.824 20.5%, 0.877 23.5%, 0.92 26.5%, 0.953 29.6%, 0.977 32.7%, 0.993 35.5%, 1.006 38.2%, 1.016 40.7%, 1.023 43.2%, 1.03 48.1%, 1.03 50.4%, 1.026 55.1%, 1.018 59.8%, 1.007 64.7%, 1.001 67.2%, 0.996 69.8%, 0.99 72.6%, 0.986 75.4%, 0.983 78.4%, 0.981 81.5%, 0.981 84.8%, 0.982 88.3%, 0.985 92%, 0.991 95.9%, 1 100%)";

// Each card's tilt, in degrees, until the row has played or been hovered:
// random tilts would differ between the server and the browser.
const TILTS = [-2, 1.5, -1, 2, -1.5];

// The pill sits this far right of the pointer, its top level with the tip,
// so the pointer stays in view.
const PILL_OFFSET = 20;

/**
 * The row's entrance (lg and up, motion allowed, and only if the row starts
 * below the fold, so nothing on screen jumps): cards wait below their place,
 * rise one after another, and sink back if the row scrolls away below.
 */
type Phase = "rest" | "waiting" | "rising" | "sinking";

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const randomTilt = (max: number) => `${(Math.random() * 2 - 1) * max}deg`;

function cardStyle(index: number, tilt: number, phase: Phase) {
  const below = phase === "waiting" || phase === "sinking";
  const delay = `${index * 75}ms`;
  const transition = {
    rest: `rotate 600ms ${BOUNCE}, scale 600ms ${BOUNCE}`,
    waiting: "none",
    rising: `translate 1s ${BOUNCE} ${delay}, rotate 1s ${BOUNCE} ${delay}`,
    sinking: "translate 600ms ease-in, rotate 600ms ease-in",
  }[phase];
  return {
    "--rot": `${tilt}deg`,
    translate: below ? `0 ${50 + 10 * index}%` : "0 0",
    rotate: below ? `${2 * (index + 2)}deg` : "var(--rot)",
    scale: "var(--scale, 1)",
    transition,
  } as CSSProperties;
}

/**
 * The "More about …" pill. It springs after the pointer and swings with its
 * vertical speed, like Fruitful's cursor, and is moved by writing its
 * transform directly, so following the pointer never re-renders.
 */
function usePointerPill() {
  const t = useTranslations("AgentGallery");
  const pill = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const state = useRef({
    x: 0,
    y: 0,
    px: 0,
    py: 0,
    vx: 0,
    vy: 0,
    angle: 0,
    lastY: 0,
    frame: 0,
    hiding: 0,
  });

  const draw = () => {
    const s = state.current;
    if (!pill.current) return;
    pill.current.style.transform = `translate(${s.px + PILL_OFFSET}px, ${s.py}px) rotate(${s.angle}deg)`;
  };

  const step = () => {
    const s = state.current;
    s.vx = (s.vx + (s.x - s.px) * 0.1) * 0.55;
    s.vy = (s.vy + (s.y - s.py) * 0.1) * 0.55;
    s.px += s.vx;
    s.py += s.vy;
    const dy = s.y - s.lastY;
    s.angle =
      Math.abs(dy) > 0.2
        ? Math.max(-90, Math.min(90, s.angle - dy * 0.1))
        : s.angle * 0.94;
    s.lastY = s.y;
    draw();
    s.frame = requestAnimationFrame(step);
  };

  const show = (name: string, event: PointerEvent) => {
    const s = state.current;
    cancelAnimationFrame(s.hiding);
    s.x = event.clientX;
    s.y = event.clientY;
    if (label.current) label.current.textContent = t("moreAbout", { name });
    if (s.frame) return;
    // Appears at the pointer rather than flying in from the last spot.
    Object.assign(s, { px: s.x, py: s.y, vx: 0, vy: 0, angle: 0, lastY: s.y });
    draw();
    if (pill.current) pill.current.dataset.visible = "";
    if (prefersReducedMotion()) return;
    s.frame = requestAnimationFrame(step);
  };

  const move = (event: PointerEvent) => {
    const s = state.current;
    s.x = event.clientX;
    s.y = event.clientY;
    if (prefersReducedMotion()) {
      Object.assign(s, { px: s.x, py: s.y });
      draw();
    }
  };

  const hide = () => {
    const s = state.current;
    cancelAnimationFrame(s.frame);
    s.frame = 0;
    if (pill.current) delete pill.current.dataset.visible;
  };

  // Between overlapping cards the pointer leaves one and enters the next in
  // the same frame; waiting a frame keeps the pill and its swing.
  const hideSoon = () => {
    state.current.hiding = requestAnimationFrame(hide);
  };

  useEffect(
    () => () => {
      cancelAnimationFrame(state.current.frame);
      cancelAnimationFrame(state.current.hiding);
    },
    [],
  );

  const element = (
    <div
      ref={pill}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-30 hidden will-change-transform data-[visible]:block"
    >
      <span
        ref={label}
        className="block rounded-full bg-white px-4 py-3 text-base leading-[22px] font-medium tracking-tight whitespace-nowrap text-black shadow-[0_2px_10px_rgba(15,23,42,0.12)]"
      />
    </div>
  );

  return { element, show, move, hide, hideSoon };
}

function AgentCard({
  agent,
  index,
  phase,
  pill,
  onOpen,
  ref,
}: {
  agent: ExampleAgent;
  index: number;
  phase: Phase;
  pill: ReturnType<typeof usePointerPill>;
  onOpen: () => void;
  ref: (element: HTMLButtonElement | null) => void;
}) {
  const t = useTranslations("AgentGallery");
  const video = useRef<HTMLVideoElement>(null);
  const stopping = useRef<ReturnType<typeof setTimeout>>(undefined);

  const enter = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== "mouse") return;
    pill.show(agent.name, event);
    if (prefersReducedMotion()) return;
    const card = event.currentTarget;
    card.style.setProperty("--rot", randomTilt(8));
    card.style.setProperty("--scale", "1.15");
    clearTimeout(stopping.current);
    video.current?.play().catch(() => {});
  };

  const leave = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== "mouse") return;
    pill.hideSoon();
    const card = event.currentTarget;
    if (!prefersReducedMotion()) card.style.setProperty("--rot", randomTilt(3));
    card.style.removeProperty("--scale");
    const clip = video.current;
    if (!clip) return;
    // Fade the loop out, then rewind it for next time.
    delete clip.dataset.playing;
    stopping.current = setTimeout(() => {
      clip.pause();
      clip.currentTime = 0;
    }, 200);
  };

  useEffect(() => () => clearTimeout(stopping.current), []);

  return (
    <button
      ref={ref}
      type="button"
      aria-label={t("moreAbout", { name: agent.name })}
      aria-haspopup="dialog"
      onClick={() => {
        pill.hide();
        onOpen();
      }}
      onPointerEnter={enter}
      onPointerMove={(event) => {
        if (event.pointerType === "mouse") pill.move(event);
      }}
      onPointerLeave={leave}
      style={cardStyle(index, TILTS[index % TILTS.length], phase)}
      className={cn(
        "group relative block aspect-[3/4] w-full cursor-pointer rounded-[10px] text-start shadow-[0_25px_16px_rgba(0,0,0,0.05),0_10px_10px_rgba(0,0,0,0.1),0_3px_6px_rgba(0,0,0,0.1)] outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-4 focus-visible:[--scale:1.08] motion-reduce:transition-none!",
        phase === "rising" && "pointer-events-none",
      )}
    >
      <span className="absolute inset-0 overflow-hidden rounded-[10px] bg-stone-200">
        <Image
          src={agent.photo}
          alt=""
          fill
          // The originals (600×800, ~20 KB): the pop-up shows the same file,
          // already loaded, instead of fetching a resized one on open.
          unoptimized
          className="object-cover"
        />
        {agent.preview && (
          <video
            ref={video}
            src={agent.preview}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden
            onPlaying={(event) => {
              event.currentTarget.dataset.playing = "";
            }}
            className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-200 data-[playing]:opacity-100"
          />
        )}
      </span>
      {/* For keyboard focus only; the mouse gets the pill that follows it. */}
      <span
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white px-4 py-3 text-base leading-[22px] font-medium tracking-tight whitespace-nowrap text-black opacity-0 shadow-[0_2px_10px_rgba(15,23,42,0.12)] group-focus-visible:opacity-100"
      >
        {jsxText((v) => t.rich("moreAbout", v), { name: agent.name })}
      </span>
    </button>
  );
}

/**
 * The clip in the pop-up. Starts with sound, since a click opened it; if
 * the browser still refuses, it plays muted and the sound button turns it
 * on. Captions come from the .vtt track, drawn as a chip rather than the
 * browser's own captions.
 */
function PopupVideo({ agent }: { agent: ExampleAgent }) {
  const t = useTranslations("AgentGallery");
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(false);
  const [caption, setCaption] = useState("");

  useEffect(() => {
    const clip = video.current;
    if (!clip) return;
    clip.muted = false;
    clip.play().catch(() => {
      clip.muted = true;
      setMuted(true);
      clip.play().catch(() => {});
    });

    const track = clip.textTracks[0];
    if (!track) return;
    track.mode = "hidden";
    const showCue = () => {
      const cue = track.activeCues?.[0] as VTTCue | undefined;
      setCaption(cue?.text ?? "");
    };
    track.addEventListener("cuechange", showCue);
    return () => track.removeEventListener("cuechange", showCue);
  }, []);

  const toggleSound = () => {
    const clip = video.current;
    if (!clip) return;
    clip.muted = !clip.muted;
    setMuted(clip.muted);
    if (clip.paused) clip.play().catch(() => {});
  };

  return (
    <>
      <video
        ref={video}
        src={agent.video}
        poster={agent.photo}
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 size-full object-cover"
      >
        {agent.captions && (
          <track kind="captions" src={agent.captions} srcLang="en" />
        )}
      </video>
      <button
        type="button"
        onClick={toggleSound}
        aria-label={muted ? t("soundOn") : t("soundOff")}
        className="absolute start-3 top-3 flex size-10 items-center justify-center rounded-full bg-white/90 text-stone-900 shadow-sm transition-colors hover:bg-white"
      >
        {muted ? (
          <VolumeX aria-hidden className="size-5" />
        ) : (
          <Volume2 aria-hidden className="size-5" />
        )}
      </button>
      {caption && (
        <p className="absolute inset-x-3 bottom-4 flex justify-center">
          <span className="rounded-md bg-white px-3 py-1 text-center text-[15px] font-medium text-blue-800 shadow-sm">
            {caption}
          </span>
        </p>
      )}
    </>
  );
}

function Detail({ label, children }: { label: string; children: string }) {
  return (
    <div>
      <dt className="text-xs text-stone-500">{label}</dt>
      <dd className="text-sm text-stone-900">{children}</dd>
    </div>
  );
}

export function AgentGallery({ agents }: { agents: ExampleAgent[] }) {
  const t = useTranslations("AgentGallery");
  const [open, setOpen] = useState(false);
  // Kept while the pop-up closes, so it doesn't swap agents on the way out.
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("rest");
  const list = useRef<HTMLUListElement>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const pill = usePointerPill();

  useEffect(() => {
    const row = list.current;
    if (!row || typeof IntersectionObserver === "undefined") return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    if (prefersReducedMotion()) return;
    // Rises once its top passes 85% of the screen, as on Fruitful.
    if (row.getBoundingClientRect().top < window.innerHeight * 0.85) return;

    let settle: ReturnType<typeof setTimeout>;
    setPhase("waiting");
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(settle);
        if (entry.isIntersecting) {
          // Each card settles at a new small tilt.
          for (const card of cards.current) {
            card?.style.setProperty("--rot", randomTilt(3));
          }
          setPhase("rising");
          settle = setTimeout(
            () => setPhase("rest"),
            1000 + 75 * (agents.length - 1),
          );
        } else if (entry.boundingClientRect.top > 0) {
          setPhase((current) => (current === "waiting" ? current : "sinking"));
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    observer.observe(row);
    return () => {
      observer.disconnect();
      clearTimeout(settle);
    };
  }, [agents.length]);

  const agent = agents[index];
  const useCase = solutionCatalog(useMessages().Solutions).USE_CASES.find(
    (entry) => entry.slug === agent.useCase,
  );
  const previous = agents[(index - 1 + agents.length) % agents.length];
  const next = agents[(index + 1) % agents.length];
  const ModeIcon = agent.mode === "realtime" ? Zap : Send;

  return (
    <>
      <ul
        ref={list}
        className="no-scrollbar flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pt-4 pb-8 sm:scroll-px-[6%] sm:px-[6%] lg:mx-auto lg:max-w-7xl lg:snap-none lg:justify-center lg:gap-0 lg:overflow-visible lg:px-8 lg:pt-8 lg:pb-12"
      >
        {agents.map((item, i) => (
          <li
            key={item.name}
            className="relative w-[200px] shrink-0 snap-start sm:w-[220px] lg:w-auto lg:max-w-60 lg:flex-1 lg:not-first:-ms-4 lg:hover:z-10 lg:has-[:focus-visible]:z-10"
          >
            <AgentCard
              agent={item}
              index={i}
              phase={phase}
              pill={pill}
              ref={(element) => {
                cards.current[i] = element;
              }}
              onOpen={() => {
                setIndex(i);
                setOpen(true);
              }}
            />
          </li>
        ))}
      </ul>
      {pill.element}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          showCloseButton={false}
          // Back to the card of the agent last shown, which may not be the
          // one that opened the pop-up.
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            cards.current[index]?.focus();
          }}
          className="flex max-h-[calc(100dvh-1.5rem)] max-w-[calc(100%-1.5rem)] flex-col gap-0 overflow-hidden rounded-3xl border-0 bg-white p-0 shadow-[0_32px_80px_-24px_rgba(15,23,42,0.45)] sm:max-w-4xl"
        >
          <div
            key={agent.name}
            className="grid min-h-0 flex-1 animate-[fade-in_250ms_ease-out] overflow-y-auto motion-reduce:animate-none md:grid-cols-[1fr_1.05fr]"
          >
            <div className="p-3 md:pe-0">
              <div className="relative mx-auto aspect-[3/4] w-[min(100%,32dvh)] overflow-hidden rounded-2xl bg-stone-100 md:w-full">
                {agent.video ? (
                  <PopupVideo agent={agent} />
                ) : (
                  <Image
                    src={agent.photo}
                    alt=""
                    fill
                    unoptimized
                    className="object-cover"
                  />
                )}
              </div>
            </div>
            <div className="px-6 pt-3 pb-6 md:px-8 md:pt-10">
              <DialogTitle className="pe-10 text-3xl font-medium tracking-tight text-black md:text-4xl">
                {agent.name}
              </DialogTitle>
              <DialogDescription className="mt-1 text-sm text-stone-500">
                {useCase?.title} · {agent.languageName}
              </DialogDescription>
              <p className="mt-4 text-[15px] leading-relaxed text-stone-700">
                {agent.bio}
              </p>
              <p className="mt-6 text-sm text-stone-500">
                {t("style", { name: agent.name })}
              </p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {agent.style.map((word) => (
                  <li
                    key={word}
                    className="rounded-full bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-900"
                  >
                    {word}
                  </li>
                ))}
              </ul>
              <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-stone-200 pt-5">
                <div>
                  <dt className="text-xs text-stone-500">{t("mode")}</dt>
                  <dd
                    className={cn(
                      "mt-1 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
                      agent.mode === "realtime"
                        ? "bg-blue-50 text-blue-800"
                        : "bg-violet-50 text-violet-800",
                    )}
                  >
                    <ModeIcon aria-hidden className="size-3.5" />
                    {agent.modeName}
                  </dd>
                </div>
                <Detail label={t("model")}>{agent.model}</Detail>
                {agent.voiceModel && (
                  <Detail label={t("voiceModel")}>{agent.voiceModel}</Detail>
                )}
                <Detail label={t("voice")}>{agent.voiceName}</Detail>
              </dl>
            </div>
          </div>

          <div className="grid shrink-0 grid-cols-2 items-center gap-x-2 gap-y-1 border-t border-stone-100 px-3 py-3 md:flex md:justify-between md:px-5 md:py-4">
            <a
              href={buildAgentHref(useCase?.prompt)}
              className={cn(
                PRIMARY_BUTTON,
                "col-span-2 md:order-2 md:max-w-md md:flex-1",
              )}
            >
              {t("createLike", { name: agent.name })}
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-1"
              />
            </a>
            <button
              type="button"
              onClick={() =>
                setIndex((i) => (i - 1 + agents.length) % agents.length)
              }
              className="inline-flex items-center gap-1 justify-self-start rounded-full px-3 py-2.5 text-[15px] font-medium text-blue-800 transition-colors hover:bg-blue-50 md:order-1"
            >
              <ChevronLeft aria-hidden className="size-4" />
              {t("meet", { name: previous.name })}
            </button>
            <button
              type="button"
              onClick={() => setIndex((i) => (i + 1) % agents.length)}
              className="inline-flex items-center gap-1 justify-self-end rounded-full px-3 py-2.5 text-[15px] font-medium text-blue-800 transition-colors hover:bg-blue-50 md:order-3"
            >
              {t("meet", { name: next.name })}
              <ChevronRight aria-hidden className="size-4" />
            </button>
          </div>

          <DialogClose className="absolute end-5 top-5 flex size-10 items-center justify-center rounded-full bg-stone-100 text-stone-700 transition-colors hover:bg-stone-200 md:end-4 md:top-4">
            <X aria-hidden className="size-4" />
            <span className="sr-only">{t("close")}</span>
          </DialogClose>
        </DialogContent>
      </Dialog>
    </>
  );
}
