"use client";

import {
  Check,
  ClipboardList,
  LoaderCircle,
  PhoneForwarded,
  PhoneIncoming,
  PhoneOff,
  Quote,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { type CanvasNode } from "@/components/workflow/LiveWorkflowCanvas";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { cn } from "@/lib/utils";

import type { RefObject } from "react";

/**
 * The /product/workflows hero, after attio.com/platform/workflows in
 * Hyper's colours: one call running through the store's workflow. Each step
 * runs, then completes, the line to the next one draws, and the call ends on
 * one of two outcomes; the next run takes the other. The nodes look like the
 * app's (Say orange, Task blue, Transfer amber). It pauses off screen and in
 * hidden tabs; with reduced motion it shows one finished run.
 */

type RunKind = CanvasNode["kind"] | "trigger";
type RunNode = { kind: RunKind; title: string; body: string };
type Status = "idle" | "running" | "done";

// Each kind's tag is in messages/<locale>/WorkflowRun.json (`tags`).
const KINDS = {
  trigger: { icon: PhoneIncoming, chip: "bg-blue-50 text-blue-700" },
  say: { icon: Quote, chip: "bg-orange-50 text-orange-500" },
  task: { icon: ClipboardList, chip: "bg-sky-50 text-sky-600" },
  transfer: { icon: PhoneForwarded, chip: "bg-amber-50 text-amber-600" },
  end: { icon: PhoneOff, chip: "bg-red-50 text-red-600" },
} as const;

// The store's call: the three shared steps, then Order status (a task) and
// Complaint (a transfer) side by side. Their words are in the messages.
const STEP_KINDS: RunKind[] = ["trigger", "say", "task"];
const OUTCOME_KINDS: RunKind[] = ["task", "transfer"];

const RUN_MS = 1100;
const LINE_MS = 450;
const HOLD_MS = 2600;
// The outcome's position in the run, after the three shared steps.
const LAST = STEP_KINDS.length;

type Run = { outcome: number; step: number; done: boolean };
const FINISHED: Run = { outcome: 0, step: LAST, done: true };

function NodeCard({
  node,
  status,
  dimmed,
  compact,
}: {
  node: RunNode;
  status: Status;
  dimmed?: boolean;
  /** The outcome cards: below sm, no kind icon and an icon-only badge. */
  compact?: boolean;
}) {
  const t = useTranslations("WorkflowRun");
  const { icon: Icon, chip } = KINDS[node.kind];
  const tag = t(`tags.${node.kind}`);
  return (
    <div
      className={cn(
        "relative w-full rounded-xl border bg-white px-3.5 pt-4 pb-3.5 text-start shadow-[0_1px_2px_rgba(15,23,42,0.06)] transition-[border-color,box-shadow,opacity] duration-300",
        status === "idle" && "border-stone-200",
        status === "running" &&
          "border-blue-400 shadow-[0_0_0_4px_rgba(37,99,235,0.12)]",
        status === "done" && "border-green-300",
        dimmed && "opacity-55",
      )}
    >
      <span className="absolute start-3 -top-2.5 rounded-md border border-stone-200 bg-white px-1.5 text-[10px] leading-4 font-medium tracking-wide text-stone-500 uppercase">
        {tag}
      </span>
      {status !== "idle" && (
        <span
          className={cn(
            "absolute end-3 -top-2.5 inline-flex items-center gap-1 rounded-md px-1.5 text-[10px] leading-4 font-medium",
            status === "running"
              ? "bg-blue-50 text-blue-700"
              : "bg-green-50 text-green-700",
          )}
        >
          {status === "running" ? (
            <LoaderCircle className="size-3 animate-spin motion-reduce:animate-none" />
          ) : (
            <Check className="size-3" />
          )}
          <span className={cn(compact && "max-sm:sr-only")}>
            {status === "running" ? t("running") : t("completed")}
          </span>
        </span>
      )}
      <div className="flex items-start gap-3">
        <span
          className={cn(
            "flex size-8 shrink-0 items-center justify-center rounded-lg",
            chip,
            compact && "max-sm:hidden",
          )}
        >
          <Icon className="size-4" />
        </span>
        <span className="min-w-0">
          <span className="block text-sm font-medium text-stone-900">
            {node.title}
          </span>
          <span className="mt-0.5 line-clamp-2 text-[13px] text-stone-500">
            {node.body}
          </span>
        </span>
      </div>
    </div>
  );
}

/** A connector that fills from the top once the next step starts. */
function Line({ filled }: { filled: boolean }) {
  return (
    <span className="relative mx-auto block h-7 w-px bg-stone-200">
      <span
        className="absolute inset-0 origin-top bg-blue-500 transition-transform ease-out"
        style={{
          transform: `scaleY(${filled ? 1 : 0})`,
          transitionDuration: filled ? `${LINE_MS}ms` : "0ms",
        }}
      />
    </span>
  );
}

export function WorkflowRun({ className }: { className?: string }) {
  const t = useTranslations("WorkflowRun");
  const stepCopy: { title: string; body: string }[] = t.raw("steps");
  const outcomeCopy: { condition: string; title: string; body: string }[] =
    t.raw("outcomes");
  const STEPS: RunNode[] = STEP_KINDS.map((kind, i) => ({
    kind,
    ...stepCopy[i],
  }));
  const OUTCOMES = OUTCOME_KINDS.map((kind, i) => ({
    condition: outcomeCopy[i].condition,
    node: { kind, title: outcomeCopy[i].title, body: outcomeCopy[i].body },
  }));
  const [run, setRun] = useState<Run>({ outcome: 0, step: 0, done: false });
  const [reduced, setReduced] = useState(false);
  const [viewRef, inView] = useIntersectionObserver({ threshold: 0.3 });

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // Run, complete, draw the line, next step; hold at the end, then run the
  // call again down the other branch.
  useEffect(() => {
    if (!inView || reduced) return;
    const timeout = setTimeout(
      () =>
        setRun((current) => {
          if (!current.done) return { ...current, done: true };
          if (current.step < LAST)
            return { ...current, step: current.step + 1, done: false };
          return { outcome: 1 - current.outcome, step: 0, done: false };
        }),
      !run.done ? RUN_MS : run.step < LAST ? LINE_MS : HOLD_MS,
    );
    return () => clearTimeout(timeout);
  }, [run, inView, reduced]);

  const shown = reduced ? FINISHED : run;
  const statusAt = (position: number): Status =>
    position < shown.step
      ? "done"
      : position === shown.step
        ? shown.done
          ? "done"
          : "running"
        : "idle";
  const branchLit = shown.step >= LAST;

  return (
    <div
      ref={viewRef as RefObject<HTMLDivElement>}
      role="img"
      aria-label={t("ariaLabel")}
      className={cn("mx-auto w-full max-w-[520px]", className)}
    >
      <div aria-hidden className="mx-auto flex max-w-[340px] flex-col">
        {STEPS.map((node, index) => (
          <div key={node.title}>
            {index > 0 && <Line filled={shown.step >= index} />}
            <NodeCard node={node} status={statusAt(index)} />
          </div>
        ))}
      </div>

      {/* The split to the two outcomes; the taken side turns blue. */}
      <svg
        aria-hidden
        viewBox="0 0 200 40"
        preserveAspectRatio="none"
        className="h-10 w-full"
      >
        {OUTCOMES.map((outcome, index) => {
          const x = index === 0 ? 50 : 150;
          const d = `M100 0 C100 22, ${x} 18, ${x} 40`;
          const lit = branchLit && shown.outcome === index;
          return (
            // A colour change, not a drawn line: the SVG stretches to the
            // card's width, which throws off dash-based drawing.
            <path
              key={outcome.condition}
              d={d}
              fill="none"
              vectorEffect="non-scaling-stroke"
              className={cn(
                "transition-colors",
                lit ? "stroke-blue-500" : "stroke-stone-200",
              )}
              style={{ transitionDuration: lit ? `${LINE_MS}ms` : "0ms" }}
            />
          );
        })}
      </svg>

      <div aria-hidden className="grid grid-cols-2 gap-3 sm:gap-4">
        {OUTCOMES.map((outcome, index) => {
          const taken = shown.outcome === index;
          return (
            <div key={outcome.condition} className="flex flex-col items-center">
              <span
                className={cn(
                  "mb-4 rounded-full border px-2 py-0.5 text-[11px] whitespace-nowrap transition-colors duration-300",
                  taken && branchLit
                    ? "border-blue-300 bg-blue-50 text-blue-800"
                    : "border-stone-200 bg-white text-stone-500",
                )}
              >
                {outcome.condition}
              </span>
              <NodeCard
                node={outcome.node}
                status={taken ? statusAt(LAST) : "idle"}
                dimmed={!taken && branchLit}
                compact
              />
            </div>
          );
        })}
      </div>

      <p className="mt-5 text-center text-xs text-stone-400">{t("caption")}</p>
    </div>
  );
}
