"use client";

import {
  BadgeCheck,
  Camera,
  CheckCheck,
  ChevronLeft,
  Landmark,
  Mic,
  Phone,
  Plus,
  Reply,
  Video,
} from "lucide-react";
import { useTranslations } from "next-intl";

import { Island } from "./Island";
import { PhoneFrame } from "./PhoneFrame";
import {
  TYPING_DOTS_MS,
  timeline,
  type PhoneScene,
  type TimedLine,
} from "@/lib/phone-deck";
import { cn } from "@/lib/utils";

/**
 * A chat from the bank's number, on the customer's phone: WhatsApp (the
 * same number works on WhatsApp, a claim the owner confirmed) or SMS
 * (confirmed 2026-10-10). The bank types before each message. WhatsApp
 * opens the way it really does for a business: a message asking the
 * customer to approve, with a quick-reply button, and the customer's reply
 * quoting it (the owner's own WhatsApp, 2026-10-10). WhatsApp's light look,
 * without its logo (repo note: check Meta's brand rules before showing
 * their logos anywhere new).
 */

// WhatsApp's light theme.
const WA = {
  wallpaper: "#efeae2",
  bar: "#f6f5f3",
  sent: "#d9fdd3",
  ink: "#111b21",
  muted: "#667781",
  teal: "#008069",
  quote: "#c27c2c",
};

function WhatsAppBubble({
  timed,
  pressed,
}: {
  timed: TimedLine;
  /** The customer is about to tap the quick reply. */
  pressed: boolean;
}) {
  const t = useTranslations("PhoneDeck.ui");
  const { line } = timed;
  if (line.who === "tool") return null;
  const sent = line.who === "caller";
  return (
    <div className={cn("flex", sent ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[330px] overflow-hidden rounded-[16px] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]",
          sent ? "rounded-se-[4px]" : "rounded-ss-[4px]",
        )}
        style={{ background: sent ? WA.sent : "#ffffff", color: WA.ink }}
      >
        {line.quote && (
          <div className="mx-[5px] mt-[5px] rounded-[8px] border-s-[4px] border-[#c27c2c] bg-black/[0.05] px-[10px] py-[6px]">
            <span
              className="block text-[14px] font-semibold"
              style={{ color: WA.quote }}
            >
              {t("bank")}
            </span>
            <span
              className="block text-[14px] leading-snug"
              style={{ color: WA.muted }}
            >
              {line.quote}
            </span>
          </div>
        )}
        <p className="relative px-[12px] pt-[8px] pb-[22px] text-[17px] leading-[1.35]">
          {line.say}
          <span
            className="absolute end-[10px] bottom-[5px] flex items-center gap-[3px] text-[11px]"
            style={{ color: WA.muted }}
          >
            9:44
            {sent && <CheckCheck className="size-[15px] text-[#53bdeb]" />}
          </span>
        </p>
        {line.buttons?.map((label) => (
          <span
            key={label}
            className={cn(
              "flex items-center justify-center gap-[8px] border-t border-black/[0.08] py-[11px] text-[16px] font-medium transition-colors duration-200",
              pressed && "bg-[#008069]/10",
            )}
            style={{ color: WA.teal }}
          >
            <Reply className="size-[18px]" />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

function SmsBubble({ timed }: { timed: TimedLine }) {
  const { line } = timed;
  if (line.who === "tool") return null;
  const sent = line.who === "caller";
  return (
    <div className={cn("flex", sent ? "justify-end" : "justify-start")}>
      <p
        className={cn(
          "max-w-[310px] rounded-[20px] px-[15px] py-[9px] text-[17px] leading-[1.35]",
          sent
            ? "rounded-ee-[6px] bg-[#34c759] text-white"
            : "rounded-es-[6px] bg-[#e9e9eb] text-black",
        )}
      >
        {line.say}
      </p>
    </div>
  );
}

export function ChatScreen({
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
  const at = reduced ? plan.length - 1 : elapsed;
  const whatsapp = scene.kind === "whatsapp";
  const name = scene.contact.name ?? scene.contact.number;

  // The bank types first, then its message lands.
  const lands = (timed: TimedLine) =>
    timed.at + (timed.line.who === "agent" ? TYPING_DOTS_MS : 0);
  const bubbles = plan.lines.filter((timed) => lands(timed) <= at);
  const typing = plan.lines.some(
    (timed) =>
      timed.line.who === "agent" && timed.at <= at && at < lands(timed),
  );
  // The quick reply looks pressed just before the customer's reply lands.
  const next = plan.lines[bubbles.length];
  const pressing =
    next?.line.who === "caller" &&
    "quote" in next.line &&
    !!next.line.quote &&
    at >= lands(next) - 450;

  return (
    <PhoneFrame
      clock={scene.clock}
      tone="dark"
      homeIndicator="dark"
      island={<Island view="idle" number={scene.contact.number} />}
    >
      <div
        className="absolute inset-0"
        style={{
          background: whatsapp
            ? `radial-gradient(circle at 1px 1px, rgba(120,100,70,0.13) 1px, transparent 0) 0 0 / 22px 22px, ${WA.wallpaper}`
            : "#ffffff",
        }}
      />

      {/* Header */}
      {whatsapp ? (
        <div
          className="absolute inset-x-0 top-0 z-20 flex h-[126px] items-end gap-[9px] border-b border-black/10 px-[12px] pb-[12px]"
          style={{ background: WA.bar }}
        >
          <ChevronLeft className="mb-[6px] size-[30px] text-[#1a1a1a]" />
          <span className="flex size-[44px] shrink-0 items-center justify-center rounded-full bg-[linear-gradient(140deg,#44b4ff,#2563eb_55%,#1a0d8a)]">
            <Landmark className="size-[22px] text-white" />
          </span>
          <span className="min-w-0 flex-1">
            <span
              className="flex items-center gap-[4px] text-[18px] leading-tight font-semibold"
              style={{ color: WA.ink }}
            >
              {name}
              <BadgeCheck className="size-[18px] fill-[#1d9bf0] text-white" />
            </span>
            <span
              className="block text-[13px]"
              style={{ color: typing ? WA.teal : WA.muted }}
            >
              {typing ? t("typing") : t("businessAccount")}
            </span>
          </span>
          <Video className="mb-[9px] size-[26px] text-[#1a1a1a]" />
          <Phone className="ms-[12px] mb-[9px] size-[22px] text-[#1a1a1a]" />
        </div>
      ) : (
        <div className="absolute inset-x-0 top-0 z-20 flex h-[150px] flex-col items-center justify-end border-b border-black/5 bg-white/95 pb-[10px]">
          <ChevronLeft className="absolute start-[14px] top-[70px] size-[30px] text-[#007aff]" />
          <span className="flex size-[54px] items-center justify-center rounded-full bg-gradient-to-b from-[#a6a6ad] to-[#868690]">
            <Landmark className="size-[26px] text-white" />
          </span>
          <span className="mt-[5px] text-[13px] text-black">{name} ›</span>
        </div>
      )}

      {/* Messages, newest at the bottom */}
      <div
        className={cn(
          "absolute inset-x-[16px] bottom-[104px] flex flex-col justify-end gap-[10px] overflow-hidden",
          whatsapp ? "top-[136px]" : "top-[160px]",
        )}
      >
        <p className="mb-[2px] flex justify-center">
          <span
            className={cn(
              "text-[12px]",
              whatsapp
                ? "rounded-[8px] bg-white/90 px-[10px] py-[4px] font-medium text-[#54656f] shadow-[0_1px_0.5px_rgba(11,20,26,0.1)]"
                : "text-[#8e8e93]",
            )}
          >
            {whatsapp ? t("today") : t("smsToday", { time: scene.clock })}
          </span>
        </p>
        {bubbles.map((timed, i) =>
          whatsapp ? (
            <WhatsAppBubble
              key={i}
              timed={timed}
              pressed={pressing && i === bubbles.length - 1}
            />
          ) : (
            <SmsBubble key={i} timed={timed} />
          ),
        )}
      </div>

      {/* Input bar */}
      <div
        className="absolute inset-x-0 bottom-0 z-20 flex h-[96px] items-start gap-[10px] px-[12px] pt-[12px]"
        style={{ background: whatsapp ? WA.bar : "#ffffff" }}
      >
        <Plus
          className={cn(
            "mt-[6px] size-[26px]",
            whatsapp ? "text-[#1a1a1a]" : "text-[#8e8e93]",
          )}
        />
        <span
          className={cn(
            "h-[38px] flex-1 rounded-full border px-[14px] pt-[8px] text-[16px] text-[#8e8e93]",
            whatsapp ? "border-black/10 bg-white" : "border-[#d1d1d6]",
          )}
        >
          {whatsapp ? "" : t("textMessage")}
        </span>
        {whatsapp ? (
          <>
            <Camera className="mt-[6px] size-[26px] text-[#1a1a1a]" />
            <span className="flex size-[38px] items-center justify-center rounded-full bg-[#25d366]">
              <Mic className="size-[20px] text-white" />
            </span>
          </>
        ) : (
          <Mic className="mt-[7px] size-[24px] text-[#8e8e93]" />
        )}
      </div>
    </PhoneFrame>
  );
}
