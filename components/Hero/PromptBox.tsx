"use client";

import { Check, Plus, SendHorizontal } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import {
  DEFAULT_INTEGRATIONS,
  INTEGRATIONS,
  IntegrationIcon,
} from "./integrations";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useRotatingTypewriter } from "@/hooks/useRotatingTypewriter";
import { clientEnv } from "@/lib/env";
import { cn } from "@/lib/utils";

import type { RefObject } from "react";

// Shared by the textarea and the typing overlay so their text lines up.
const TEXT =
  "px-5 pt-5 font-sans text-base leading-relaxed sm:px-6 sm:text-[17px]";

function ConnectMenu({
  selected,
  onToggle,
}: {
  selected: string[];
  onToggle: (id: string) => void;
}) {
  const t = useTranslations("PromptBox");
  const chosen = INTEGRATIONS.filter((i) => selected.includes(i.id));
  const shown = chosen.slice(0, 4);

  return (
    <div className="flex min-w-0 items-center gap-2">
      <Popover>
        <PopoverTrigger asChild>
          <button
            type="button"
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3 py-2 font-sans text-[15px] text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 focus-visible:ring-2 focus-visible:ring-blue-600/40 focus-visible:outline-none"
          >
            <Plus className="size-4" aria-hidden="true" />
            {t("connect")}
          </button>
        </PopoverTrigger>
        {/* On phones the one-column list is taller than the space above or
            below the button, so cap it to that space and scroll inside. */}
        <PopoverContent
          align="start"
          sideOffset={10}
          collisionPadding={12}
          className="max-h-(--radix-popover-content-available-height) w-[min(26rem,calc(100vw-2rem))] overflow-y-auto overscroll-contain rounded-2xl border-gray-200 bg-white p-2 shadow-[0_16px_48px_-12px_rgba(15,23,42,0.25)]"
        >
          <p className="px-2 pt-1 pb-2 font-sans text-xs font-medium tracking-wide text-gray-500 uppercase">
            {t("connectTitle")}
          </p>
          <ul className="grid grid-cols-1 gap-0.5 sm:grid-cols-2">
            {INTEGRATIONS.map((integration) => {
              const on = selected.includes(integration.id);
              return (
                <li key={integration.id}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => onToggle(integration.id)}
                    className={cn(
                      "flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2 py-2 text-start font-sans text-sm text-gray-800 transition-colors hover:bg-gray-50 focus-visible:ring-2 focus-visible:ring-blue-600/40 focus-visible:outline-none",
                      on && "bg-blue-50/70 hover:bg-blue-50",
                    )}
                  >
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-md border border-gray-100 bg-white">
                      <IntegrationIcon integration={integration} size="menu" />
                    </span>
                    <span className="min-w-0 flex-1 truncate">
                      {integration.name}
                    </span>
                    <Check
                      aria-hidden="true"
                      className={cn(
                        "size-4 shrink-0 text-blue-700 transition-opacity",
                        on ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </PopoverContent>
      </Popover>

      {shown.length > 0 ? (
        <div
          className="flex items-center -space-x-1.5"
          aria-label={t("connected", {
            names: chosen.map((i) => i.name).join(", "),
          })}
          role="img"
        >
          {shown.map((integration) => (
            <span
              key={integration.id}
              className="flex size-7 items-center justify-center rounded-full border border-gray-200 bg-white ring-2 ring-white"
            >
              <IntegrationIcon integration={integration} size="stack" />
            </span>
          ))}
          {chosen.length > shown.length ? (
            <span className="flex size-7 items-center justify-center rounded-full border border-gray-200 bg-gray-50 font-sans text-[11px] font-medium text-gray-600 ring-2 ring-white">
              +{chosen.length - shown.length}
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export function PromptBox({
  value,
  onChange,
  textareaRef,
  animate,
  phrases,
  initialIntegrations = DEFAULT_INTEGRATIONS,
  frame = "lines",
}: {
  /** "lines": colour hairlines top and bottom. "blue": a blue frame whose
   *  arcs travel around the box (homepage, after softr.io). */
  frame?: "lines" | "blue";
  value: string;
  onChange: (value: string) => void;
  textareaRef: RefObject<HTMLTextAreaElement | null>;
  /** False until the page has loaded. */
  animate: boolean;
  /** Typed in turn while the box is empty; none shows only the cursor. */
  phrases?: readonly string[];
  /** The tools connected to start with. */
  initialIntegrations?: string[];
}) {
  const t = useTranslations("PromptBox");
  const [focused, setFocused] = useState(false);
  const [selected, setSelected] = useState(initialIntegrations);

  const typed = useRotatingTypewriter(phrases ?? t.raw("phrases"), {
    paused: !animate || focused || value !== "",
  });
  const canBuild = value.trim() !== "";

  const toggle = (id: string) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!canBuild) return;
    const params = new URLSearchParams({ prompt: value.trim() });
    if (selected.length > 0) params.set("integrations", selected.join(","));
    window.location.assign(
      `${clientEnv.NEXT_PUBLIC_APP_URL}/signup?${params.toString()}`,
    );
  };

  return (
    <form onSubmit={submit} className="relative w-full max-w-[760px]">
      {frame === "blue" && (
        // Two blue arcs travel around the box: a conic gradient turning
        // behind the card, seen as a 2px frame and a soft halo. The halo
        // is stacked rounded rings, each wider and fainter, so it follows
        // the box's corners and fades out without being cut off, and
        // without a blur filter (Safari flickers a blur beside typing).
        // Only `transform` animates; reduced motion stops it.
        <span aria-hidden="true">
          {[
            "-inset-[22px] rounded-[50px] opacity-[0.05]",
            "-inset-4 rounded-[44px] opacity-[0.07]",
            "-inset-[11px] rounded-[39px] opacity-10",
            "-inset-[7px] rounded-[35px] opacity-[0.14]",
            "-inset-1 rounded-[32px] opacity-20",
          ].map((ring) => (
            <span
              key={ring}
              className={cn(
                "pointer-events-none absolute overflow-hidden",
                ring,
              )}
            >
              <span className="prompt-frame-arcs" />
            </span>
          ))}
          <span className="pointer-events-none absolute -inset-[2px] overflow-hidden rounded-[30px] bg-[#dbe5ff]">
            <span className="prompt-frame-arcs" />
          </span>
        </span>
      )}
      <div
        className={cn(
          "relative rounded-[28px] border bg-white text-start",
          frame === "blue"
            ? "border-transparent shadow-[0_1px_2px_rgba(15,23,42,0.04),0_18px_50px_-18px_rgba(20,71,230,0.35)]"
            : "border-black/[0.07] shadow-[0_1px_2px_rgba(15,23,42,0.04),0_18px_50px_-18px_rgba(29,78,216,0.28)]",
        )}
      >
        {/* Colour hairlines along the top and bottom edges, each with a
            soft glow. The glow fades out with a mask, not a blur filter:
            Safari redraws a blurred layer slightly differently on every
            typed letter, so a blur flickered there. */}
        {frame === "lines" &&
          [
            {
              line: "-top-px",
              glow: "-top-2",
              colors:
                "bg-[linear-gradient(90deg,transparent,#fb923c_18%,#ec4899_45%,#8b5cf6_72%,transparent)]",
            },
            {
              line: "-bottom-px",
              glow: "-bottom-2",
              colors:
                "bg-[linear-gradient(90deg,transparent,#a78bfa_18%,#3b82f6_50%,#1d4ed8_78%,transparent)]",
            },
          ].map(({ line, glow, colors }) => (
            <span key={line} aria-hidden="true">
              <span
                className={cn(
                  "pointer-events-none absolute inset-x-8 h-4 [mask-image:linear-gradient(to_bottom,transparent,black,transparent)] opacity-30",
                  glow,
                  colors,
                )}
              />
              <span
                className={cn(
                  "pointer-events-none absolute inset-x-10 h-px opacity-80",
                  line,
                  colors,
                )}
              />
            </span>
          ))}

        <label htmlFor="hero-prompt" className="sr-only">
          {t("label")}
        </label>
        <div className="relative">
          <textarea
            id="hero-prompt"
            ref={textareaRef}
            rows={3}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onKeyDown={(e) => {
              if (
                e.key === "Enter" &&
                !e.shiftKey &&
                !e.nativeEvent.isComposing
              ) {
                e.preventDefault();
                e.currentTarget.form?.requestSubmit();
              }
            }}
            placeholder={focused ? t("focusedPlaceholder") : undefined}
            className={cn(
              TEXT,
              "block min-h-[7.5rem] w-full resize-none bg-transparent pb-2 text-gray-900 outline-none placeholder:text-gray-400",
            )}
          />
          {value === "" && !focused ? (
            <div
              aria-hidden="true"
              className={cn(
                TEXT,
                "pointer-events-none absolute inset-0 whitespace-pre-wrap text-gray-400",
              )}
            >
              {typed}
              <span className="ms-0.5 inline-block h-[1.15em] w-px animate-pulse bg-gray-400 align-[-0.2em]" />
            </div>
          ) : null}
        </div>

        <div className="flex items-center justify-between gap-3 px-3 pb-3 sm:px-4 sm:pb-4">
          <ConnectMenu selected={selected} onToggle={toggle} />
          <button
            type="submit"
            disabled={!canBuild}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 font-sans text-[15px] font-medium text-white transition-colors hover:bg-blue-600 focus-visible:ring-4 focus-visible:ring-blue-600/30 focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-gray-300"
          >
            {t("build")}
            <SendHorizontal className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </form>
  );
}
