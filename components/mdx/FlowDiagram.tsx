"use client";

import { useLocale } from "next-intl";
import { useId } from "react";

import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";

export type FlowNode = {
  id: string;
  label: string;
  /** Second line, smaller — e.g. a tool or model name. */
  sublabel?: string;
  col: number;
  row: number;
  /** Brand-blue fill; use for the node the post is about. */
  accent?: boolean;
  /** Dashed outline; use for optional / conditional stages. */
  ghost?: boolean;
  /** Span extra columns. */
  span?: number;
};

export type FlowEdge = {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
};

type FlowDiagramProps = {
  nodes: FlowNode[];
  edges: FlowEdge[];
  /** Required — the diagram's meaning in prose, for screen readers. */
  description: string;
  className?: string;
};

const NODE_W = 168;
const NODE_H = 72;
const GAP_X = 66;
const GAP_Y = 34;
const PAD = 14;

/**
 * Declarative node/edge diagram on a column/row grid. Edges route
 * horizontally, vertically, or as a single elbow, which covers the
 * pipeline shapes these posts actually need.
 */
export function FlowDiagram({
  nodes,
  edges,
  description,
  className,
}: FlowDiagramProps) {
  const ref = useReveal<HTMLDivElement>();
  const uid = useId().replace(/:/g, "");
  // Hebrew reads the flow from the right: column 0 is the rightmost.
  const rtl = useLocale() === "he";

  const cols = Math.max(...nodes.map((n) => n.col + (n.span ?? 1)));
  const rows = Math.max(...nodes.map((n) => n.row)) + 1;

  const width = PAD * 2 + cols * NODE_W + (cols - 1) * GAP_X;
  const height = PAD * 2 + rows * NODE_H + (rows - 1) * GAP_Y;

  const box = (n: FlowNode) => {
    const w = NODE_W * (n.span ?? 1) + GAP_X * ((n.span ?? 1) - 1);
    const x = PAD + n.col * (NODE_W + GAP_X);
    return {
      x: rtl ? width - x - w : x,
      y: PAD + n.row * (NODE_H + GAP_Y),
      w,
      h: NODE_H,
    };
  };

  const byId = new Map(nodes.map((n) => [n.id, n]));

  return (
    <div
      ref={ref}
      data-reveal=""
      className={cn("not-prose w-full overflow-x-auto px-4 py-6", className)}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full min-w-[640px]"
        role="img"
        aria-label={description}
      >
        <defs>
          <marker
            id={`arrow-${uid}`}
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path
              d="M 0 1 L 9 5 L 0 9"
              fill="none"
              stroke="var(--prose-muted)"
              strokeWidth="1.6"
            />
          </marker>
        </defs>

        {edges.map((e, i) => {
          const a = byId.get(e.from);
          const b = byId.get(e.to);
          if (!a || !b) return null;
          const A = box(a);
          const B = box(b);

          let d: string;
          let midX: number;
          let midY: number;

          if (a.row === b.row) {
            const forward = B.x > A.x;
            const x1 = forward ? A.x + A.w : A.x;
            const x2 = forward ? B.x : B.x + B.w;
            const y = A.y + A.h / 2;
            d = `M ${x1} ${y} L ${x2} ${y}`;
            midX = (x1 + x2) / 2;
            midY = y - 8;
          } else if (a.col === b.col) {
            const down = B.y > A.y;
            const y1 = down ? A.y + A.h : A.y;
            const y2 = down ? B.y : B.y + B.h;
            const x = A.x + A.w / 2;
            d = `M ${x} ${y1} L ${x} ${y2}`;
            midX = x + 8;
            midY = (y1 + y2) / 2;
          } else {
            // single elbow: out the side, then vertically into the target
            const forward = B.x > A.x;
            const x1 = forward ? A.x + A.w : A.x;
            const y1 = A.y + A.h / 2;
            const x2 = B.x + B.w / 2;
            const y2 = B.y > A.y ? B.y : B.y + B.h;
            d = `M ${x1} ${y1} H ${x2} V ${y2}`;
            midX = (x1 + x2) / 2;
            midY = y1 - 8;
          }

          return (
            <g key={`${e.from}-${e.to}-${i}`}>
              <path
                d={d}
                fill="none"
                stroke="var(--prose-muted)"
                strokeWidth="1.5"
                strokeDasharray={e.dashed ? "5 4" : undefined}
                markerEnd={`url(#arrow-${uid})`}
                className={`fd-${uid}`}
                style={{ animationDelay: `${i * 90}ms` }}
              />
              {e.label ? (
                <text
                  x={midX}
                  y={midY}
                  textAnchor="middle"
                  fontSize="12"
                  fill="var(--prose-muted)"
                  className="font-sans"
                >
                  {e.label}
                </text>
              ) : null}
            </g>
          );
        })}

        {nodes.map((n, i) => {
          const { x, y, w, h } = box(n);
          return (
            <g
              key={n.id}
              className={`fn-${uid}`}
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <rect
                x={x}
                y={y}
                width={w}
                height={h}
                rx="9"
                fill={n.accent ? "var(--brand-blue)" : "#fff"}
                stroke={n.accent ? "var(--brand-blue)" : "var(--border)"}
                strokeWidth="1.25"
                strokeDasharray={n.ghost ? "4 3" : undefined}
              />
              <text
                x={x + w / 2}
                y={y + (n.sublabel ? h / 2 - 8 : h / 2)}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="15"
                fontWeight="500"
                fill={n.accent ? "#fff" : "var(--foreground)"}
                className="font-sans"
              >
                {n.label}
              </text>
              {n.sublabel ? (
                <text
                  x={x + w / 2}
                  y={y + h / 2 + 13}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize="12.5"
                  fill={
                    n.accent ? "rgba(255,255,255,0.8)" : "var(--prose-muted)"
                  }
                  className="font-sans"
                >
                  {n.sublabel}
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>

      {/* Nodes and edges are visible by default; only the JS-applied
          hidden state clears them for the reveal to animate back in. */}
      <style>{`
        [data-reveal="hidden"] .fn-${uid} { opacity: 0; transform: translateY(6px); }
        [data-reveal="hidden"] .fd-${uid} { opacity: 0; }
        [data-reveal="shown"] .fn-${uid} { animation: fn-in-${uid} 0.45s cubic-bezier(0.22,1,0.36,1) both; }
        [data-reveal="shown"] .fd-${uid} { animation: fd-in-${uid} 0.4s ease both; }
        @keyframes fn-in-${uid} { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        @keyframes fd-in-${uid} { from { opacity: 0; } to { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) {
          [data-reveal="hidden"] .fn-${uid}, [data-reveal="shown"] .fn-${uid},
          [data-reveal="hidden"] .fd-${uid}, [data-reveal="shown"] .fd-${uid} {
            opacity: 1; transform: none; animation: none;
          }
        }
      `}</style>
    </div>
  );
}
