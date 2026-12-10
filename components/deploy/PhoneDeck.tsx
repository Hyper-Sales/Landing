"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLocale, useMessages, useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState } from "react";

import { CallScreen } from "./phones/CallScreen";
import { ChatScreen } from "./phones/ChatScreen";
import { PHONE_H, PHONE_W } from "./phones/PhoneFrame";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useSceneClock } from "@/hooks/useSceneClock";
import { phoneScenes, timeline, type PhoneScene } from "@/lib/phone-deck";
import { cn } from "@/lib/utils";

import type { CSSProperties, RefObject } from "react";

/**
 * The phones under the /product/phone-calls hero, after voiceflow.com's
 * "One agent, every channel" deck, its numbers read from its code
 * (productShot.js, 2026-10-10):
 * - a card is 27% of the deck's width, between 220 and 300 px;
 * - the front card at full size, the next ones .82 card-widths out at 86%,
 *   the outer ones .55 further at 74%, the rest hidden;
 * - transform .6s cubic-bezier(.22,1,.36,1), opacity .45s;
 * - arrows .37 card-widths + 8 px past the outer cards; a click on a card
 *   brings it to the front, and any click stops the autoplay.
 * One change: Voiceflow moves on every 4.9 s; each of our phones stays
 * until its call has made its point (`dwell`).
 *
 * The card's width is CSS (container units), so the server renders the
 * final layout; the phone inside, drawn at full size, is scaled by the
 * ratio of the two widths (tan(atan2()) turns it into a plain number).
 */

const SCALE = [1, 0.86, 0.74];
// Card-widths from the centre: .82 for the next card, + .55 for the outer.
const OFFSET = [0, 0.82, 1.37, 1.87];
const ARROW = 1.37 + 0.37;

/** `side` is 1 when the next phone is to the right, -1 in right-to-left. */
function cardStyle(r: number, side: 1 | -1): CSSProperties {
  const far = Math.min(Math.abs(r), 3);
  const sign = (r < 0 ? -1 : 1) * side;
  return {
    width: "var(--t)",
    height: `calc(var(--t) * ${PHONE_H / PHONE_W})`,
    transform: `translateX(calc(-50% + var(--t) * ${sign * OFFSET[far]})) scale(${SCALE[far] ?? SCALE[2]})`,
    zIndex: far === 0 ? 6 : far === 1 ? 4 : far === 2 ? 2 : 1,
    opacity: far <= 2 ? 1 : 0,
    pointerEvents: far <= 2 ? undefined : "none",
    transition:
      "transform .6s cubic-bezier(.22,1,.36,1), opacity .45s, box-shadow .6s",
    // Voiceflow's drop-shadows, as box-shadows (no filters, CLAUDE.md).
    boxShadow:
      far === 0
        ? "0 2px 6px rgba(23,23,23,.08), 0 22px 44px rgba(23,23,23,.18)"
        : "0 2px 4px rgba(23,23,23,.08), 0 12px 24px rgba(23,23,23,.12)",
    borderRadius: "calc(var(--t) * 0.174)",
  };
}

function DeckPhone({
  scene,
  playing,
  reduced,
}: {
  scene: PhoneScene;
  playing: boolean;
  reduced: boolean;
}) {
  const elapsed = useSceneClock(playing, scene.startAt, timeline(scene).length);
  return (
    <div
      aria-hidden
      className="absolute top-0 left-0 origin-top-left"
      style={{
        width: PHONE_W,
        height: PHONE_H,
        scale: `tan(atan2(var(--t), ${PHONE_W}px))`,
      }}
    >
      {scene.kind === "call" ? (
        <CallScreen scene={scene} elapsed={elapsed} reduced={reduced} />
      ) : (
        <ChatScreen scene={scene} elapsed={elapsed} reduced={reduced} />
      )}
    </div>
  );
}

export function PhoneDeck() {
  const t = useTranslations("PhoneDeck");
  // Hebrew reads right to left, so the deck's next phone is on the left.
  const side = useLocale() === "he" ? -1 : 1;
  const copy = useMessages().PhoneDeck;
  const scenes = useMemo(() => phoneScenes(copy), [copy]);
  const count = scenes.length;
  // As on the server until hydrated, so reduced motion never mismatches.
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [viewRef, inView] = useIntersectionObserver({ threshold: 0.25 });
  const [front, setFront] = useState(0);
  const [auto, setAuto] = useState(true);
  const swipeFrom = useRef<number | null>(null);
  // A swipe that ends on a side phone isn't also a tap on it.
  const swiped = useRef(false);

  const go = (index: number, byHand = true) => {
    if (byHand) setAuto(false);
    setFront(((index % count) + count) % count);
  };

  // Each phone stays in front until its call has made its point.
  useEffect(() => {
    if (!auto || !inView || reduced) return;
    const timer = window.setTimeout(
      () => setFront((i) => (i + 1) % count),
      scenes[front].dwell,
    );
    return () => clearTimeout(timer);
  }, [auto, inView, reduced, front, count, scenes]);

  const scene = scenes[front];

  return (
    <div
      ref={viewRef as RefObject<HTMLDivElement>}
      role="region"
      aria-roledescription="carousel"
      aria-label={t("ariaLabel")}
      className="@container"
    >
      {/* Voiceflow's card size, except on phones, where the front phone
          takes three quarters of the width (up to 270 px) so its words
          stay readable. */}
      <div
        className="relative mx-auto touch-pan-y select-none [--t:clamp(220px,27cqw,300px)] @max-[40rem]:[--t:clamp(220px,75cqw,270px)]"
        style={{ height: `calc(var(--t) * ${PHONE_H / PHONE_W} + 16px)` }}
        onPointerDown={(event) => {
          swipeFrom.current = event.clientX;
          swiped.current = false;
        }}
        onPointerUp={(event) => {
          if (swipeFrom.current === null) return;
          const dx = event.clientX - swipeFrom.current;
          swipeFrom.current = null;
          if (Math.abs(dx) > 40) {
            swiped.current = true;
            // The tap that may follow fires in this same task; clear it after.
            window.setTimeout(() => (swiped.current = false), 0);
            go(front + (dx * side < 0 ? 1 : -1));
          }
        }}
      >
        {scenes.map((item, i) => {
          let r = (i - front + count) % count;
          if (r > count / 2) r -= count;
          return (
            <div
              key={item.id}
              aria-roledescription="slide"
              aria-label={item.label}
              aria-current={r === 0 ? "true" : undefined}
              className="absolute top-0 left-1/2 motion-reduce:transition-none!"
              style={cardStyle(r, side)}
            >
              <DeckPhone
                scene={item}
                playing={r === 0 && inView && !reduced}
                reduced={reduced}
              />
              {r !== 0 && Math.abs(r) <= 2 && (
                <button
                  type="button"
                  className="absolute inset-0 cursor-pointer"
                  aria-label={t("ui.show", { label: item.label.toLowerCase() })}
                  onClick={() => {
                    if (swiped.current) swiped.current = false;
                    else go(i);
                  }}
                />
              )}
            </div>
          );
        })}

        {/* Arrows beside the outer phones on wide screens */}
        {[-1, 1].map((dir) => (
          <button
            key={dir}
            type="button"
            aria-label={dir < 0 ? t("previous") : t("next")}
            onClick={() => go(front + dir)}
            className="absolute z-10 hidden size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 shadow-sm transition-colors hover:border-stone-300 hover:text-black lg:flex"
            style={{
              left: `calc(50% + ${dir * side} * (var(--t) * ${ARROW} + 8px))`,
              top: `calc(var(--t) * ${PHONE_H / PHONE_W / 2})`,
            }}
          >
            {dir < 0 ? (
              <ChevronLeft className="size-5" />
            ) : (
              <ChevronRight className="size-5" />
            )}
          </button>
        ))}
      </div>

      {/* What the front phone shows; arrows here below lg */}
      <div className="mt-6 flex items-start justify-center gap-3">
        <button
          type="button"
          aria-label={t("previous")}
          onClick={() => go(front - 1)}
          className="flex size-11 shrink-0 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 lg:hidden"
        >
          <ChevronLeft className="size-5" />
        </button>
        <p className="max-w-xl text-sm text-stone-600">
          <span className="me-2 inline-block rounded-full bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-500">
            {t("ui.example")}
          </span>
          <span className="font-medium text-stone-900">{scene.label}.</span>{" "}
          {scene.caption}
        </p>
        <button
          type="button"
          aria-label={t("next")}
          onClick={() => go(front + 1)}
          className="flex size-11 shrink-0 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 lg:hidden"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>

      {/* Which phone is in front */}
      <div className="mt-3 flex justify-center">
        {scenes.map((item, i) => (
          <button
            key={item.id}
            type="button"
            aria-label={t("ui.show", { label: item.label.toLowerCase() })}
            aria-current={i === front ? "true" : undefined}
            onClick={() => go(i)}
            className="-mx-1 -my-1 flex h-8 min-w-8 items-center justify-center"
          >
            <span
              className={cn(
                "block h-1.5 rounded-full transition-all duration-300",
                i === front ? "w-5 bg-blue-700" : "w-1.5 bg-stone-300",
              )}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
