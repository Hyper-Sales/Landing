"use client";

import {
  ClipboardList,
  List,
  PhoneForwarded,
  PhoneOff,
  Play,
  Quote,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef } from "react";

import type { GraphNode, WorkflowGraph } from "@/lib/workflows";

/**
 * A workflow whose paths split and meet again, drawn like the builder's
 * canvas: nodes where the workflow places them, curved lines between
 * them and the conditions on the lines. Same look as DrawnWorkflow: Say
 * and Task with a tinted header over a grey body, End in red, Transfer in
 * amber.
 *
 * One SVG that shrinks with the page, down to MIN_SCALE so its text stays
 * readable. Below that (phones) the drawing swipes sideways inside its
 * card, starting from the middle; the page itself never scrolls sideways.
 */

const MIN_SCALE = 0.75;

const STEP = { width: 180, height: 56, header: 26 };
const PILL_HEIGHT = 26;
// Average character widths, to size pills and labels to their text.
const CHAR = 6.1;
const LABEL_CHAR = 4.9;

const isStep = (node: GraphNode) => node.kind === "say" || node.kind === "task";

const clip = (text: string, max: number) =>
  text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;

const bottom = (node: GraphNode) =>
  node.y + (isStep(node) ? STEP.height : PILL_HEIGHT);

// In Hebrew a node reads from its right edge: icon and text on the right,
// the task's list button on the left. The drawing itself stays put.
function StepNode({ node, rtl }: { node: GraphNode; rtl: boolean }) {
  const left = node.x - STEP.width / 2;
  const right = left + STEP.width;
  const { y } = node;
  const Icon = node.kind === "say" ? Quote : ClipboardList;
  return (
    <g>
      <rect
        x={left}
        y={y}
        width={STEP.width}
        height={STEP.height}
        rx={8}
        fill="#f5f5f4"
      />
      {/* The header, rounded at the top only. */}
      <path
        d={`M${left} ${y + STEP.header} V${y + 8} a8 8 0 0 1 8 -8 H${left + STEP.width - 8} a8 8 0 0 1 8 8 V${y + STEP.header} Z`}
        fill="#f0f9ff"
      />
      <rect
        x={left}
        y={y}
        width={STEP.width}
        height={STEP.height}
        rx={8}
        fill="none"
        stroke="#e7e5e4"
      />
      <Icon
        x={rtl ? right - 23 : left + 9}
        y={y + 6}
        width={14}
        height={14}
        className={node.kind === "say" ? "text-orange-500" : "text-sky-600"}
      />
      <text
        x={rtl ? right - 28 : left + 28}
        y={y + 17}
        fontSize={11}
        fontWeight={600}
        fill="#1c1917"
        direction={rtl ? "rtl" : undefined}
      >
        {clip(node.title, node.kind === "task" ? 20 : 27)}
      </text>
      {node.kind === "task" && (
        <>
          <circle
            cx={rtl ? left + 14 : left + STEP.width - 14}
            cy={y + 13}
            r={7}
            fill="none"
            stroke="#a8a29e"
          />
          <List
            x={rtl ? left + 9.5 : left + STEP.width - 18.5}
            y={y + 8.5}
            width={9}
            height={9}
            className="text-stone-500"
          />
        </>
      )}
      {node.body && (
        <text
          x={rtl ? right - 9 : left + 9}
          y={y + 45}
          fontSize={10}
          fill="#78716c"
          direction={rtl ? "rtl" : undefined}
        >
          {clip(node.body, 32)}
        </text>
      )}
    </g>
  );
}

const PILLS = {
  start: { fill: "#ffffff", stroke: "#e7e5e4", text: "#1c1917", icon: Play },
  end: { fill: "#fef2f2", stroke: "#fecaca", text: "#b91c1c", icon: PhoneOff },
  transfer: {
    fill: "#fffbeb",
    stroke: "#fcd34d",
    text: "#92400e",
    icon: PhoneForwarded,
  },
};

function PillNode({ node, rtl }: { node: GraphNode; rtl: boolean }) {
  const style =
    node.kind === "end" || node.kind === "transfer"
      ? PILLS[node.kind]
      : PILLS.start;
  const Icon = style.icon;
  const width = node.title.length * CHAR + 38;
  const left = node.x - width / 2;
  const right = left + width;
  return (
    <g>
      <rect
        x={left}
        y={node.y}
        width={width}
        height={PILL_HEIGHT}
        rx={PILL_HEIGHT / 2}
        fill={style.fill}
        stroke={style.stroke}
      />
      <Icon
        x={rtl ? right - 25 : left + 11}
        y={node.y + 6}
        width={14}
        height={14}
        color={style.text}
        fill={Icon === Play ? style.text : "none"}
      />
      <text
        x={rtl ? right - 30 : left + 30}
        y={node.y + 17}
        fontSize={11}
        fontWeight={500}
        fill={style.text}
        direction={rtl ? "rtl" : undefined}
      >
        {node.title}
      </text>
    </g>
  );
}

export function GraphWorkflow({ graph }: { graph: WorkflowGraph }) {
  const t = useTranslations("Showcase");
  const rtl = useLocale() === "he";
  // When the drawing is wider than its card, start from its middle.
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
  }, [graph]);

  const byId = new Map(graph.nodes.map((node) => [node.id, node]));
  const lines = graph.edges.flatMap((edge) => {
    const from = byId.get(edge.from);
    const to = byId.get(edge.to);
    if (!from || !to) return [];
    const x1 = from.x;
    const y1 = bottom(from);
    const x2 = to.x;
    const y2 = to.y;
    const mid = (y1 + y2) / 2;
    return [
      {
        key: `${edge.from}-${edge.to}`,
        d: `M${x1} ${y1} C${x1} ${mid}, ${x2} ${mid}, ${x2} ${y2}`,
        label: edge.label,
        // The curve's midpoint.
        at: { x: (x1 + x2) / 2, y: mid },
      },
    ];
  });

  return (
    <div className="w-full min-w-0">
      {/* Drawn left to right in every language: labels anchor where they
          are placed, and the scroll to the middle works the same way. */}
      <div ref={scroller} dir="ltr" className="no-scrollbar overflow-x-auto">
        <svg
          role="img"
          aria-label={graph.description}
          viewBox={`0 0 ${graph.width} ${graph.height}`}
          className="mx-auto h-auto w-full"
          style={{
            maxWidth: graph.width,
            minWidth: graph.width * MIN_SCALE,
          }}
        >
          {lines.map((line) => (
            <path key={line.key} d={line.d} fill="none" stroke="#d6d3d1" />
          ))}
          {graph.nodes.map((node) =>
            isStep(node) ? (
              <StepNode key={node.id} node={node} rtl={rtl} />
            ) : (
              <PillNode key={node.id} node={node} rtl={rtl} />
            ),
          )}
          {lines.map(({ key, label, at }) => {
            if (!label) return null;
            const width = label.length * LABEL_CHAR + 14;
            return (
              <g key={`${key}-label`}>
                <rect
                  x={at.x - width / 2}
                  y={at.y - 8}
                  width={width}
                  height={16}
                  rx={8}
                  fill="#fafaf9"
                  stroke="#e7e5e4"
                />
                <text
                  x={at.x}
                  y={at.y + 3.5}
                  fontSize={9.5}
                  textAnchor="middle"
                  fill="#78716c"
                  direction={rtl ? "rtl" : undefined}
                >
                  {label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <p className="mt-2 text-center text-xs text-stone-400 sm:hidden">
        {t("swipe")}
      </p>
    </div>
  );
}
