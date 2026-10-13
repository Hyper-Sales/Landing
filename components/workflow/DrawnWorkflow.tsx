import {
  ClipboardList,
  List,
  PhoneForwarded,
  PhoneOff,
  Play,
  Quote,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Fragment } from "react";

import { GraphWorkflow } from "./GraphWorkflow";
import { cn } from "@/lib/utils";

import type { Workflow, WorkflowNode } from "@/lib/workflows";

/**
 * A workflow drawn in code: Start, its steps, then its outcomes (two or
 * more branches). Nodes with a `kind` look like the builder's (as in
 * LiveWorkflowCanvas): Say and Task with a tinted header over a grey body,
 * End in red, Transfer in amber.
 */

const STEP_KINDS = {
  say: { icon: Quote, iconColor: "text-orange-500" },
  task: { icon: ClipboardList, iconColor: "text-sky-600" },
} as const;

function Node({ node, muted }: { node: WorkflowNode; muted?: boolean }) {
  if (node.kind === "say" || node.kind === "task") {
    const { icon: Icon, iconColor } = STEP_KINDS[node.kind];
    return (
      <div className="w-full max-w-52 overflow-hidden rounded-lg border border-stone-200 text-start shadow-sm">
        <p className="flex items-center gap-1.5 bg-sky-50 px-2.5 py-1.5 text-xs font-semibold text-stone-900">
          <Icon aria-hidden className={cn("size-3.5 shrink-0", iconColor)} />
          <span className="truncate">{node.title}</span>
          {node.kind === "task" && (
            <span
              aria-hidden
              className="ms-auto flex size-4 shrink-0 items-center justify-center rounded-full border border-stone-400 text-stone-500"
            >
              <List className="size-2.5" />
            </span>
          )}
        </p>
        {node.body && (
          <p className="truncate bg-stone-100 px-2.5 py-1.5 text-[11px] text-stone-500">
            {node.body}
          </p>
        )}
      </div>
    );
  }

  if (node.kind === "end" || node.kind === "transfer") {
    const end = node.kind === "end";
    const Icon = end ? PhoneOff : PhoneForwarded;
    return (
      <p
        className={cn(
          // Wraps on phones, where three outcomes share the width.
          "flex items-center gap-1.5 rounded-2xl border px-2 py-1.5 text-xs leading-tight font-medium sm:rounded-full sm:px-3 sm:whitespace-nowrap",
          end
            ? "border-red-200 bg-red-50 text-red-700"
            : "border-amber-300 bg-amber-50 text-amber-800",
        )}
      >
        <Icon aria-hidden className="size-3.5 shrink-0" />
        {node.title}
      </p>
    );
  }

  return (
    <div
      className={
        muted
          ? "w-full max-w-48 rounded-lg border border-stone-200/80 bg-white/70 px-3 py-2 shadow-xs"
          : "w-full max-w-52 rounded-lg border border-stone-200 bg-white px-3 py-2 shadow-sm"
      }
    >
      <p className="flex items-center gap-1.5 text-xs font-medium text-stone-900">
        <span
          aria-hidden
          className="size-2 shrink-0 rounded-[3px] border border-stone-400"
        />
        {node.title}
      </p>
      {node.body && (
        <p className="mt-1 text-[11px] leading-snug text-stone-500">
          {node.body}
        </p>
      )}
    </div>
  );
}

const Connector = () => (
  <span aria-hidden className="h-6 w-px shrink-0 bg-stone-300" />
);

const Condition = ({ children }: { children: string }) => (
  <span className="rounded-full border border-stone-200 bg-stone-50 px-2 py-0.5 text-center text-[11px] leading-tight text-stone-500 sm:whitespace-nowrap">
    {children}
  </span>
);

/** The line into a node, with its condition when it has one. */
function Into({ node }: { node: WorkflowNode }) {
  if (!node.condition) return <Connector />;
  return (
    <>
      <span aria-hidden className="h-3 w-px shrink-0 bg-stone-300" />
      <Condition>{node.condition}</Condition>
      <span aria-hidden className="h-3 w-px shrink-0 bg-stone-300" />
    </>
  );
}

/**
 * A step, with its side exit when it has one: a line out to the right to
 * where the call leaves early (e.g. "Cannot verify" to an End). On phones
 * the exit sits under the step.
 */
function Step({ step }: { step: WorkflowNode }) {
  if (!step.exit) return <Node node={step} />;
  const [condition, exit] = step.exit;
  return (
    <div className="flex w-full flex-col items-center gap-2 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-0">
      <span aria-hidden className="hidden sm:block" />
      <div className="flex w-full max-w-52 justify-center sm:w-52">
        <Node node={step} />
      </div>
      <div className="flex items-center gap-1.5">
        <span aria-hidden className="hidden h-px w-6 bg-stone-300 sm:block" />
        <Condition>{condition}</Condition>
        <span aria-hidden className="h-px w-3 bg-stone-300 sm:w-4" />
        <Node node={exit} />
      </div>
    </div>
  );
}

export function DrawnWorkflow({ workflow }: { workflow: Workflow }) {
  const t = useTranslations("Showcase");
  // Paths that split and meet again need the builder's own layout.
  if (workflow.graph) return <GraphWorkflow graph={workflow.graph} />;

  const columns = workflow.branches.length;
  // From the top center to each column's center, on a 200-wide box.
  const curves = workflow.branches
    .map((_, index) => {
      const x = ((2 * index + 1) / (2 * columns)) * 200;
      return `M100 0 C100 24, ${x} 16, ${x} 40`;
    })
    .join(" ");

  return (
    <div className="flex w-full flex-col items-center">
      <span className="flex items-center gap-1.5 rounded-md border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-900 shadow-xs">
        <Play aria-hidden className="size-3 fill-current" />
        {t("start")}
      </span>
      {workflow.steps.map((step) => (
        <Fragment key={step.title}>
          <Into node={step} />
          <Step step={step} />
        </Fragment>
      ))}

      {/* A curve from the last step down to each outcome, ending over its
          column's center. Two outcomes keep the width they had when the
          card was half the page; three get more room. */}
      <div
        className={cn(
          "flex w-full flex-col items-center",
          columns > 2 ? "max-w-2xl" : "max-w-lg",
        )}
      >
        <svg
          aria-hidden
          viewBox="0 0 200 40"
          preserveAspectRatio="none"
          className="h-10 w-full text-stone-300"
        >
          <path
            d={curves}
            fill="none"
            stroke="currentColor"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <div
          className="grid w-full gap-3"
          style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
        >
          {workflow.branches.map(([condition, ...nodes]) => (
            <div key={condition} className="flex flex-col items-center">
              <Condition>{condition}</Condition>
              {nodes.map((node, index) => (
                <Fragment key={node.title}>
                  {index === 0 ? (
                    <span aria-hidden className="h-2 w-px shrink-0" />
                  ) : (
                    <Into node={node} />
                  )}
                  <Node node={node} muted={!workflow.real} />
                </Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
