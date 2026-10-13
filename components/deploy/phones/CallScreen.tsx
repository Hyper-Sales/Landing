"use client";

import {
  Camera,
  Check,
  ClipboardList,
  Flashlight,
  Grid3x3,
  Landmark,
  LoaderCircle,
  MicOff,
  Phone,
  User,
} from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";

import { Island, type IslandView } from "./Island";
import { PhoneFrame } from "./PhoneFrame";
import {
  ANSWER_AT,
  CALL_PRESS_AT,
  DIAL_DIGITS,
  DIAL_START,
  KEY_MS,
  RING_AT,
  connectAt,
  TOOL_RUN_MS,
  WORD_MS,
  timeline,
  words,
  type PhoneScene,
  type TimedLine,
} from "@/lib/phone-deck";
import { cn } from "@/lib/utils";

/**
 * A call in iOS 27's look on Hyper's colours (owner's pick, 2026-10-10):
 * the brand gradient as the wallpaper and Liquid Glass drawn without blur
 * filters (CLAUDE.md: Safari flickers next to anything that repaints).
 * Avi's lines on near-white glass, the caller's on clear glass, and each
 * tool as a chip while it runs. On the bank's phone it rings in the island
 * and Avi answers; on the customer's, they dial the bank's number on the
 * keypad and it rings until Avi answers (owner's ask: an inbound call
 * should look inbound).
 */

// Hyper's brand gradient (the customer stories' covers) with two soft glows.
const WALLPAPER = [
  "radial-gradient(120% 60% at 15% 8%, rgba(255,255,255,0.32), transparent 55%)",
  "radial-gradient(90% 55% at 95% 75%, rgba(68,180,255,0.55), transparent 60%)",
  "linear-gradient(165deg, #44b4ff 0%, #2563eb 46%, #1a0d8a 100%)",
].join(", ");

const GLASS =
  "border border-white/35 bg-white/[0.16] shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]";

function Wallpaper() {
  return <div className="absolute inset-0" style={{ background: WALLPAPER }} />;
}

function LockScreen({ clock }: { clock: string }) {
  const t = useTranslations("PhoneDeck.ui");
  return (
    <div className="absolute inset-0">
      <p className="absolute inset-x-0 top-[100px] text-center text-[21px] font-semibold text-white/90">
        {t("lockDate")}
      </p>
      <p className="absolute inset-x-0 top-[134px] text-center text-[118px] leading-none font-semibold tracking-[-0.04em] text-white/95">
        {clock}
      </p>
      {[
        { icon: Flashlight, side: "left-[46px]" },
        { icon: Camera, side: "right-[46px]" },
      ].map(({ icon: Icon, side }) => (
        <span
          key={side}
          className={cn(
            "absolute bottom-[52px] flex size-[54px] items-center justify-center rounded-full",
            side,
            GLASS,
          )}
        >
          <Icon className="size-[22px] text-white" />
        </span>
      ))}
    </div>
  );
}

const KEYS = [
  ["1", ""],
  ["2", "ABC"],
  ["3", "DEF"],
  ["4", "GHI"],
  ["5", "JKL"],
  ["6", "MNO"],
  ["7", "PQRS"],
  ["8", "TUV"],
  ["9", "WXYZ"],
  ["*", ""],
  ["0", "+"],
  ["#", ""],
];

// The digits typed so far, shown as the bank's number: +1 555 0163.
const dialed = (digits: string) =>
  digits &&
  `+${digits[0]}${digits.length > 1 ? ` ${digits.slice(1, 4)}` : ""}${digits.length > 4 ? ` ${digits.slice(4)}` : ""}`;

/** The keypad: the bank's number typed a digit at a time, then Call. */
function Keypad({ at }: { at: number }) {
  const since = at - DIAL_START;
  const typed =
    since < 0
      ? 0
      : Math.min(DIAL_DIGITS.length, Math.floor(since / KEY_MS) + 1);
  const pressing =
    since >= 0 && since < DIAL_DIGITS.length * KEY_MS && since % KEY_MS < 170
      ? DIAL_DIGITS[typed - 1]
      : null;
  const calling = at >= CALL_PRESS_AT - 160;
  return (
    <div className="absolute inset-0">
      <p className="absolute inset-x-0 top-[150px] h-[50px] text-center text-[42px] font-light tracking-[0.02em] text-white tabular-nums">
        {dialed(DIAL_DIGITS.slice(0, typed))}
      </p>
      <div className="absolute top-[262px] left-1/2 grid -translate-x-1/2 grid-cols-3 gap-x-[26px] gap-y-[18px]">
        {KEYS.map(([digit, letters]) => (
          <span
            key={digit}
            className={cn(
              "flex size-[82px] flex-col items-center justify-center rounded-full text-white transition-colors duration-150",
              GLASS,
              pressing === digit && "bg-white/50",
            )}
          >
            <span className="text-[34px] leading-none font-normal">
              {digit}
            </span>
            {letters && (
              <span className="mt-[2px] text-[10px] leading-none font-semibold tracking-[0.18em]">
                {letters}
              </span>
            )}
          </span>
        ))}
      </div>
      <span
        className={cn(
          "absolute top-[676px] left-1/2 flex size-[82px] -translate-x-1/2 items-center justify-center rounded-full bg-[#30d158] shadow-[0_8px_22px_-8px_rgba(48,209,88,0.9)] transition-transform duration-150",
          calling && "scale-90",
        )}
      >
        <Phone className="size-[32px] fill-white text-white" />
      </span>
    </div>
  );
}

function Bubble({
  timed,
  elapsed,
  caller,
  agentRight,
}: {
  timed: TimedLine;
  elapsed: number;
  caller: string;
  /** The phone's owner speaks on the right: Avi on the bank's phone. */
  agentRight: boolean;
}) {
  const t = useTranslations("PhoneDeck.ui");
  const { line, at } = timed;
  if (line.who === "tool") {
    const done = elapsed >= at + TOOL_RUN_MS;
    return (
      <div className="flex justify-center">
        <span
          className={cn(
            "flex items-center gap-[8px] rounded-full py-[7px] ps-[8px] pe-[14px] text-[15px] text-white",
            GLASS,
          )}
        >
          <span className="flex size-[24px] items-center justify-center rounded-full bg-white/90 text-[#1447e6]">
            {done ? (
              <Check className="size-[15px] stroke-[3]" />
            ) : (
              <ClipboardList className="size-[14px]" />
            )}
          </span>
          {done ? line.done : line.tool}
          {!done && (
            <LoaderCircle className="size-[15px] animate-spin text-white/80" />
          )}
        </span>
      </div>
    );
  }

  const agent = line.who === "agent";
  const right = agent === agentRight;
  const list = words(line.say);
  const shown = Math.floor((elapsed - at) / WORD_MS) + 1;
  return (
    <div className={cn("flex flex-col", right ? "items-end" : "items-start")}>
      <span className="mb-[5px] flex items-center gap-[6px] px-[4px] text-[13px] font-medium text-white/75">
        {agent && (
          <Image
            src="/images/agents/avi.webp"
            alt=""
            width={20}
            height={20}
            className="size-[20px] rounded-full object-cover"
          />
        )}
        {agent ? t("agent") : caller}
      </span>
      <p
        className={cn(
          "max-w-[330px] rounded-[22px] px-[16px] py-[11px] text-[18px] leading-[1.35]",
          right ? "rounded-ee-[8px]" : "rounded-es-[8px]",
          agent
            ? "bg-white/[0.93] text-[#0d1b4d] shadow-[0_6px_18px_-8px_rgba(13,27,77,0.45)]"
            : cn("text-white", GLASS),
        )}
      >
        {list.map((word, i) => (
          <span
            key={i}
            className="transition-opacity duration-[180ms]"
            style={{ opacity: i < shown ? 1 : 0 }}
          >
            {word}{" "}
          </span>
        ))}
      </p>
    </div>
  );
}

export function CallScreen({
  scene,
  elapsed,
  reduced = false,
}: {
  scene: PhoneScene;
  elapsed: number;
  reduced?: boolean;
}) {
  const t = useTranslations("PhoneDeck.ui");
  const plan = timeline(scene);
  // Reduced motion shows the finished call.
  const at = reduced ? plan.length - 1 : elapsed;
  const inbound = scene.direction === "inbound";
  const dialing = scene.side === "customer";
  const connectedAt = connectAt(scene);
  const connected = at >= connectedAt;
  // The bank's phone is locked and rings in the island until Avi answers.
  const locked = inbound && !dialing && !connected;
  const onKeypad = dialing && at < CALL_PRESS_AT + 250;

  const island: IslandView = connected
    ? "call"
    : inbound && !dialing && at >= RING_AT
      ? "ring"
      : "idle";
  const callMs = at - connectedAt;
  const caller = dialing
    ? (scene.customer ?? t("you"))
    : (scene.contact.name ?? t("caller"));
  const timer = `${Math.floor(callMs / 60000)}:${String(Math.floor(callMs / 1000) % 60).padStart(2, "0")}`;
  const shown = plan.lines.filter((timed) => timed.at <= at);

  return (
    <PhoneFrame
      clock={scene.clock}
      island={
        <Island
          view={island}
          number={scene.contact.number}
          callMs={callMs}
          elapsed={at}
          tapping={at >= ANSWER_AT - 300}
          reduced={reduced}
        />
      }
    >
      <Wallpaper />

      {/* Locked, and ringing in the island, until Avi answers. */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{ opacity: locked ? 1 : 0 }}
      >
        <LockScreen clock={scene.clock} />
      </div>

      {/* Dialing the bank */}
      {dialing && (
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{ opacity: onKeypad ? 1 : 0 }}
        >
          <Keypad at={at} />
        </div>
      )}

      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{ opacity: locked || onKeypad ? 0 : 1 }}
      >
        {/* Who's on the line */}
        <div className="absolute inset-x-0 top-[84px] flex flex-col items-center text-white">
          <span
            className={cn(
              "relative flex size-[64px] items-center justify-center rounded-full text-[28px] font-semibold",
              GLASS,
            )}
          >
            {/* Ringing the bank */}
            {dialing && !connected && !reduced && (
              <span className="absolute inset-[-6px] animate-ping rounded-full border-2 border-white/60" />
            )}
            {dialing ? (
              <Landmark className="size-[30px] text-white" />
            ) : scene.contact.name ? (
              scene.contact.name[0]
            ) : (
              <User className="size-[32px] fill-white/90 text-white/90" />
            )}
          </span>
          <p className="mt-[12px] text-[27px] leading-tight font-semibold tracking-tight">
            {scene.contact.name ?? scene.contact.number}
          </p>
          <p className="mt-[4px] text-[15px] text-white/75 tabular-nums">
            {connected
              ? dialing
                ? timer
                : t(inbound ? "inboundCall" : "outboundCall", { timer })
              : t("calling")}
          </p>
        </div>

        {/* The conversation, newest at the bottom, fading out at the top */}
        <div
          className="absolute inset-x-[22px] top-[250px] bottom-[150px] flex flex-col justify-end gap-[16px] overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(180deg, transparent 0, #000 22%, #000 100%)",
          }}
        >
          {shown.map((timed, i) => (
            <Bubble
              key={i}
              timed={timed}
              elapsed={at}
              caller={caller}
              agentRight={!dialing}
            />
          ))}
        </div>

        {/* Mute, keypad, end */}
        <div className="absolute inset-x-0 bottom-[46px] flex justify-center gap-[34px]">
          {[MicOff, Grid3x3].map((Icon, i) => (
            <span
              key={i}
              className={cn(
                "flex size-[72px] items-center justify-center rounded-full",
                GLASS,
              )}
            >
              <Icon className="size-[28px] text-white" />
            </span>
          ))}
          <span className="flex size-[72px] items-center justify-center rounded-full bg-[#ff3b30] shadow-[0_8px_20px_-8px_rgba(255,59,48,0.8)]">
            <Phone className="size-[28px] rotate-[135deg] fill-white text-white" />
          </span>
        </div>
      </div>
    </PhoneFrame>
  );
}
