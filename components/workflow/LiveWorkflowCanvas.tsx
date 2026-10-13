"use client";

import {
  Bot,
  ClipboardList,
  List,
  Maximize2,
  PhoneForwarded,
  PhoneOff,
  Play,
  Plus,
  Quote,
  Wrench,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { Fragment, useEffect, useRef, useState } from "react";

import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { cn } from "@/lib/utils";

import type { RefObject } from "react";

/**
 * The /product/workflows hero: a light copy of the app's builder, drawn in
 * code after the owner's builder, for a made-up online store. A "live call" lights
 * up its path node by node, then the next call takes another branch. It
 * only changes colors, nothing moves, so it runs for every visitor.
 */

// The store example, shared with the hero's WorkflowRun.
export type Kind = "say" | "task" | "end" | "transfer";
export type CanvasNode = { title: string; body: string; kind: Kind };
export type Branch = { condition: string; caller: string; nodes: CanvasNode[] };

export const GREETING: CanvasNode = {
  title: "Opening greeting",
  body: "“Hi, thanks for calling the store…”",
  kind: "say",
};
export const REQUEST: CanvasNode = {
  title: "Understand the request",
  body: "Find out what the customer needs",
  kind: "task",
};

export const BRANCHES: Branch[] = [
  {
    condition: "Order status",
    caller: "Where's my order? I placed it on Monday.",
    nodes: [
      {
        title: "Check the order",
        body: "Look it up by the order number",
        kind: "task",
      },
      { title: "End", body: "Order status shared", kind: "end" },
    ],
  },
  {
    condition: "Return",
    caller: "I'd like to return a jacket I bought.",
    nodes: [
      {
        title: "Start the return",
        body: "Email a return label",
        kind: "task",
      },
      { title: "End", body: "Return started", kind: "end" },
    ],
  },
  {
    condition: "Product question",
    caller: "Does the trail jacket come in green?",
    nodes: [
      {
        title: "Answer question",
        body: "Reply from the knowledge base",
        kind: "task",
      },
      { title: "End", body: "Question answered", kind: "end" },
    ],
  },
  {
    condition: "Complaint",
    caller: "My order arrived damaged, and I'm not happy.",
    nodes: [
      {
        title: "Transfer to a manager",
        body: "Put the caller through now",
        kind: "transfer",
      },
    ],
  },
];

// Path positions: 0 Start, 1 greeting, 2 request, 3 the branch's condition,
// then the branch's nodes from 4.
const FIRST_BRANCH_NODE = 4;
const STEP_MS = 900;
const PAUSE_MS = 2200;

// Say and Task nodes look like the app's: a tinted header with the icon
// and title over a grey body. Say has the orange quote icon and a quoted
// line; Task has the blue clipboard icon and its menu button.
const STEP_KINDS = {
  say: { icon: Quote, iconColor: "text-orange-500" },
  task: { icon: ClipboardList, iconColor: "text-sky-600" },
} as const;

const STEP_STYLE = {
  idle: "border-stone-200",
  lit: "border-blue-400",
  glow: "shadow-[0_0_0_4px_rgba(37,99,235,0.15)]",
};

// End and Transfer close the call.
const OUTCOME_STYLES = {
  end: {
    idle: "border-red-200 bg-red-50",
    lit: "border-red-400 bg-red-50",
    glow: "shadow-[0_0_0_4px_rgba(239,68,68,0.15)]",
    title: "text-red-700",
    icon: PhoneOff,
  },
  transfer: {
    idle: "border-amber-300 bg-amber-50",
    lit: "border-amber-500 bg-amber-50",
    glow: "shadow-[0_0_0_4px_rgba(245,158,11,0.2)]",
    title: "text-amber-800",
    icon: PhoneForwarded,
  },
} as const;

type NodeState = "idle" | "visited" | "active";

function NodeCard({
  node,
  state,
  wide,
}: {
  node: CanvasNode;
  state: NodeState;
  /** The middle column has room for a wider node. */
  wide?: boolean;
}) {
  if (node.kind === "say" || node.kind === "task") {
    const { icon: Icon, iconColor } = STEP_KINDS[node.kind];
    return (
      <div
        className={cn(
          "w-full overflow-hidden rounded-lg border text-left shadow-sm transition-[border-color,box-shadow] duration-300",
          wide ? "max-w-60" : "max-w-48",
          state === "idle" ? STEP_STYLE.idle : STEP_STYLE.lit,
          state === "active" && STEP_STYLE.glow,
        )}
      >
        <p className="flex items-center gap-1.5 bg-sky-50 px-2.5 py-1.5 text-xs font-semibold text-stone-900">
          <Icon className={cn("size-3.5 shrink-0", iconColor)} />
          <span className="truncate">{node.title}</span>
          {node.kind === "task" && (
            <span className="ml-auto flex size-4 shrink-0 items-center justify-center rounded-full border border-stone-400 text-stone-500">
              <List className="size-2.5" />
            </span>
          )}
        </p>
        <p className="truncate bg-stone-100 px-2.5 py-1.5 text-[11px] text-stone-500">
          {node.body}
        </p>
      </div>
    );
  }

  const style = OUTCOME_STYLES[node.kind];
  const Icon = style.icon;
  return (
    <div
      className={cn(
        "w-full max-w-48 rounded-lg border px-3 py-2 text-left transition-[border-color,box-shadow] duration-300",
        state === "idle" ? style.idle : style.lit,
        state === "active" && style.glow,
      )}
    >
      <p
        className={cn(
          "flex items-center gap-1.5 text-xs font-medium",
          style.title,
        )}
      >
        <Icon className="size-3.5 shrink-0" />
        {node.title}
      </p>
      <p className="mt-1 truncate text-[11px] text-stone-500">{node.body}</p>
    </div>
  );
}

const Line = ({ lit }: { lit: boolean }) => (
  <span
    className={cn(
      "h-5 w-px shrink-0 transition-colors duration-300",
      lit ? "bg-blue-500" : "bg-stone-300",
    )}
  />
);

export function LiveWorkflowCanvas() {
  const [call, setCall] = useState({ branch: 0, step: 0 });
  const [viewRef, inView] = useIntersectionObserver({ threshold: 0.3 });
  const scrollRef = useRef<HTMLDivElement>(null);

  // On narrow screens the canvas scrolls sideways; start it centered.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
  }, []);

  // Advance the call one node at a time while the canvas is on screen.
  useEffect(() => {
    if (!inView) return;
    const lastStep = FIRST_BRANCH_NODE + BRANCHES[call.branch].nodes.length - 1;
    const done = call.step >= lastStep;
    const timeout = setTimeout(
      () =>
        setCall((current) =>
          done
            ? { branch: (current.branch + 1) % BRANCHES.length, step: 0 }
            : { ...current, step: current.step + 1 },
        ),
      done ? PAUSE_MS : STEP_MS,
    );
    return () => clearTimeout(timeout);
  }, [call, inView]);

  const branch = BRANCHES[call.branch];
  const stateAt = (position: number): NodeState =>
    position < call.step
      ? "visited"
      : position === call.step
        ? "active"
        : "idle";
  const onBranch = (index: number) => index === call.branch;

  return (
    <div
      ref={viewRef as RefObject<HTMLDivElement>}
      role="img"
      aria-label="Example workflow for an online store's support line. The agent greets the caller and finds out what they need, then checks an order, starts a return, answers a product question from the knowledge base, or transfers complaints to a manager."
      className="overflow-hidden rounded-3xl border border-stone-200 bg-white text-left shadow-[0_24px_48px_-24px_rgba(15,23,42,0.18)]"
    >
      {/* The app's header: breadcrumb and the call in progress. */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 px-4 py-3 sm:px-5">
        <p className="text-sm text-stone-500">
          Workflows <span className="mx-1">/</span>
          <span className="font-medium text-stone-900">Store support</span>
        </p>
        <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-800">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-green-500" />
          </span>
          Live call
        </span>
      </div>
      <div className="flex min-w-0 items-center gap-2 border-b border-stone-200 bg-stone-50/60 px-4 py-2.5 text-sm sm:px-5">
        <span className="shrink-0 font-medium text-stone-900">
          {call.step < 2 ? "Agent:" : "Caller:"}
        </span>
        <span className="truncate text-stone-600">
          {call.step < 2
            ? "“Hi, thanks for calling the store. How can I help?”"
            : `“${branch.caller}”`}
        </span>
      </div>

      {/* The canvas: dotted like the app's, scrolls sideways on phones. */}
      <div className="relative">
        <div className="absolute top-4 left-4 z-10 flex gap-0.5 rounded-md border border-stone-200 bg-white p-1 text-stone-500 shadow-xs">
          {[ZoomIn, ZoomOut, Maximize2].map((Icon, index) => (
            <span key={index} className="p-1">
              <Icon className="size-3.5" />
            </span>
          ))}
        </div>
        <div
          ref={scrollRef}
          className="no-scrollbar overflow-x-auto bg-stone-50 bg-[radial-gradient(#d6d3d1_1px,transparent_1px)] [background-size:16px_16px]"
        >
          <div className="relative mx-auto max-w-4xl min-w-[720px] px-6 pt-14 pb-20">
            <div className="flex flex-col items-center">
              <span
                className={cn(
                  "flex items-center gap-1.5 rounded-md border bg-white px-2.5 py-1 text-xs font-medium text-stone-900 shadow-xs transition-[border-color,box-shadow] duration-300",
                  call.step === 0
                    ? "border-blue-400 shadow-[0_0_0_4px_rgba(37,99,235,0.15)]"
                    : "border-blue-400",
                )}
              >
                <Play className="size-3 fill-current" />
                Start
              </span>
              <Line lit={call.step >= 1} />
              <NodeCard node={GREETING} state={stateAt(1)} wide />
              <Line lit={call.step >= 2} />
              <NodeCard node={REQUEST} state={stateAt(2)} wide />

              {/* Four curves from the request down to the four columns. */}
              <svg
                viewBox="0 0 400 40"
                preserveAspectRatio="none"
                className="h-10 w-full"
              >
                {BRANCHES.map((entry, index) => {
                  const x = 50 + index * 100;
                  return (
                    <path
                      key={entry.condition}
                      d={`M200 0 C200 24, ${x} 16, ${x} 40`}
                      fill="none"
                      vectorEffect="non-scaling-stroke"
                      className={cn(
                        "transition-colors duration-300",
                        onBranch(index) && call.step >= 3
                          ? "stroke-blue-500"
                          : "stroke-stone-300",
                      )}
                    />
                  );
                })}
              </svg>

              <div className="grid w-full grid-cols-4">
                {BRANCHES.map((entry, index) => (
                  <div
                    key={entry.condition}
                    className="flex flex-col items-center px-2"
                  >
                    <span
                      className={cn(
                        "rounded-full border px-2 py-0.5 text-[11px] whitespace-nowrap transition-colors duration-300",
                        onBranch(index) && call.step >= 3
                          ? "border-blue-300 bg-blue-50 text-blue-800"
                          : "border-stone-200 bg-white text-stone-500",
                      )}
                    >
                      {entry.condition}
                    </span>
                    {entry.nodes.map((node, k) => (
                      <Fragment key={node.title + node.body}>
                        <Line
                          lit={
                            onBranch(index) &&
                            call.step >= FIRST_BRANCH_NODE + k
                          }
                        />
                        <NodeCard
                          node={node}
                          state={
                            onBranch(index)
                              ? stateAt(FIRST_BRANCH_NODE + k)
                              : "idle"
                          }
                        />
                      </Fragment>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* The app's bottom toolbar. */}
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 text-xs text-stone-600">
              {[
                { icon: Plus, label: "Add node" },
                { icon: Bot, label: "Agent: Mika" },
                { icon: Wrench, label: "Tools" },
              ].map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1.5 whitespace-nowrap shadow-xs"
                >
                  <Icon className="size-3.5" />
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
