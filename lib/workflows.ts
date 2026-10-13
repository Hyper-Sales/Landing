/**
 * The workflows on the /solutions tabs, drawn in code, one per use case.
 * Most are simple examples: two steps, then two outcomes. A workflow marked
 * `real` is the demo agent's own (lib/demo-agents.ts), copied from the
 * owner's builder with its node types. The words are in
 * messages/<locale>/ShowcaseWorkflows.json, in the same shape.
 */

import { mergeCopy } from "./merge-copy";

import type { Messages } from "next-intl";

export type WorkflowNode = {
  title: string;
  body?: string;
  /**
   * The node's type in the builder, drawn in its colors: Say (orange
   * quote), Task (blue clipboard), End (red), Transfer (amber). Unset: a
   * plain example node.
   */
  kind?: "say" | "task" | "end" | "transfer";
  /** The condition on the line into this node. */
  condition?: string;
  /** A way out of a step, drawn to its side: [condition, node]. */
  exit?: [string, WorkflowNode];
};

/** A node placed on a graph: `x` is its center, `y` its top. */
export type GraphNode = WorkflowNode & { id: string; x: number; y: number };

/**
 * A workflow whose paths split and meet again, drawn as placed nodes and
 * lines like the builder's canvas (components/workflow/GraphWorkflow.tsx).
 */
export type WorkflowGraph = {
  /** Read out in place of the drawing. */
  description: string;
  /** The drawing's size, in the units of the nodes' x and y. */
  width: number;
  height: number;
  nodes: GraphNode[];
  edges: { from: string; to: string; label?: string }[];
};

export type Workflow = {
  /** Path under /public; replaces the drawn workflow when set. */
  image?: string;
  /** The agent's real workflow, not an example. */
  real?: boolean;
} & (
  | {
      steps: WorkflowNode[];
      /** The outcomes after the last step (two or more): [condition, ...nodes]. */
      branches: [string, ...WorkflowNode[]][];
      graph?: never;
    }
  | { graph: WorkflowGraph; steps?: never; branches?: never }
);

/** Everything but the words, keyed by use-case slug (lib/solutions.ts). */
const WORKFLOW_LAYOUT = {
  // The sales agent's "Sales" workflow in the builder (Avi; owner's
  // screenshot, 2026-10-06). Laid out like the builder's canvas.
  "sales-agent": {
    real: true,
    graph: {
      width: 680,
      height: 730,
      nodes: [
        {
          id: "start",
          x: 340,
          y: 0,
        },
        {
          id: "hook",
          x: 340,
          y: 50,
          kind: "say",
        },
        {
          id: "qualify",
          x: 340,
          y: 150,
          kind: "task",
        },
        {
          id: "enterprise",
          x: 100,
          y: 260,
          kind: "task",
        },
        {
          id: "advanced",
          x: 340,
          y: 260,
          kind: "task",
        },
        {
          id: "basic",
          x: 570,
          y: 260,
          kind: "task",
        },
        {
          id: "transfer",
          x: 100,
          y: 370,
          kind: "transfer",
        },
        {
          id: "objection",
          x: 255,
          y: 380,
          kind: "task",
        },
        {
          id: "lost",
          x: 255,
          y: 500,
          kind: "end",
        },
        {
          id: "collect",
          x: 490,
          y: 500,
          kind: "task",
        },
        {
          id: "mail",
          x: 490,
          y: 600,
          kind: "task",
        },
        {
          id: "end",
          x: 490,
          y: 700,
          kind: "end",
        },
      ],
      edges: [
        {
          from: "start",
          to: "hook",
        },
        {
          from: "hook",
          to: "qualify",
        },
        {
          from: "qualify",
          to: "enterprise",
        },
        {
          from: "qualify",
          to: "advanced",
        },
        {
          from: "qualify",
          to: "basic",
        },
        {
          from: "enterprise",
          to: "transfer",
        },
        {
          from: "advanced",
          to: "objection",
        },
        {
          from: "basic",
          to: "objection",
        },
        {
          from: "advanced",
          to: "collect",
        },
        {
          from: "basic",
          to: "collect",
        },
        {
          from: "objection",
          to: "lost",
        },
        {
          from: "objection",
          to: "collect",
        },
        {
          from: "collect",
          to: "mail",
        },
        {
          from: "mail",
          to: "end",
        },
      ],
    },
  },
  // The support agent's "Customer Support" workflow in the builder
  // (owner's screenshot, 2026-10-06).
  "customer-support": {
    real: true,
    steps: [
      {
        kind: "say",
      },
      {
        kind: "task",
        exit: [
          null,
          {
            kind: "end",
          },
        ],
      },
      {
        kind: "task",
      },
      {
        kind: "task",
      },
    ],
    branches: [
      [
        null,
        {
          kind: "end",
        },
      ],
      [
        null,
        {
          kind: "task",
        },
        {
          kind: "end",
        },
      ],
      [
        null,
        {
          kind: "transfer",
        },
      ],
    ],
  },
  // The receptionist's "Receptionist" workflow in the builder (owner's
  // screenshot, 2026-10-06).
  receptionist: {
    real: true,
    steps: [
      {
        kind: "say",
      },
      {
        kind: "task",
      },
    ],
    branches: [
      [
        null,
        {
          kind: "transfer",
        },
      ],
      [
        null,
        {
          kind: "transfer",
        },
      ],
      [
        null,
        {
          kind: "transfer",
        },
      ],
    ],
  },
  // The booking agent's workflow in the builder (owner's screenshot,
  // 2026-10-06). Laid out like the builder's canvas.
  "appointment-booking": {
    real: true,
    graph: {
      width: 560,
      height: 900,
      nodes: [
        {
          id: "start",
          x: 400,
          y: 0,
        },
        {
          id: "say",
          x: 400,
          y: 50,
          kind: "say",
        },
        {
          id: "check",
          x: 400,
          y: 150,
          kind: "task",
        },
        {
          id: "existing",
          x: 160,
          y: 270,
          kind: "task",
        },
        {
          id: "collect",
          x: 400,
          y: 400,
          kind: "task",
        },
        {
          id: "verify",
          x: 400,
          y: 520,
          kind: "task",
        },
        {
          id: "confirm",
          x: 290,
          y: 640,
          kind: "task",
        },
        {
          id: "reminder",
          x: 160,
          y: 760,
          kind: "task",
        },
        {
          id: "end",
          x: 400,
          y: 870,
          kind: "end",
        },
      ],
      edges: [
        {
          from: "start",
          to: "say",
        },
        {
          from: "say",
          to: "check",
        },
        {
          from: "check",
          to: "existing",
        },
        {
          from: "check",
          to: "collect",
        },
        {
          from: "existing",
          to: "collect",
        },
        {
          from: "existing",
          to: "reminder",
        },
        {
          from: "collect",
          to: "verify",
        },
        {
          from: "verify",
          to: "confirm",
        },
        {
          from: "verify",
          to: "end",
        },
        {
          from: "confirm",
          to: "reminder",
        },
        {
          from: "reminder",
          to: "end",
        },
      ],
    },
  },
  // Mika's "Lead Qualification" workflow in the builder (owner's
  // screenshots, 2026-10-06).
  "lead-qualification": {
    real: true,
    steps: [
      {
        kind: "say",
      },
      {
        kind: "task",
      },
      {
        kind: "task",
      },
    ],
    branches: [
      [
        null,
        {
          kind: "task",
        },
        {
          kind: "end",
        },
      ],
      [
        null,
        {
          kind: "end",
        },
      ],
    ],
  },
  // The survey agent's workflow (Noa, for Juniper Home, a made-up home
  // goods store), designed for the owner to build in the app (2026-10-07). A graph: both score follow-ups meet at the last
  // question.
  survey: {
    real: true,
    graph: {
      width: 640,
      height: 680,
      nodes: [
        {
          id: "start",
          x: 300,
          y: 0,
        },
        {
          id: "greeting",
          x: 300,
          y: 50,
          kind: "say",
        },
        {
          id: "permission",
          x: 300,
          y: 150,
          kind: "task",
        },
        {
          id: "callback",
          x: 100,
          y: 270,
          kind: "task",
        },
        {
          id: "callbackEnd",
          x: 100,
          y: 380,
          kind: "end",
        },
        {
          id: "declined",
          x: 530,
          y: 280,
          kind: "end",
        },
        {
          id: "rate",
          x: 320,
          y: 270,
          kind: "task",
        },
        {
          id: "low",
          x: 200,
          y: 420,
          kind: "task",
        },
        {
          id: "high",
          x: 450,
          y: 420,
          kind: "task",
        },
        {
          id: "final",
          x: 320,
          y: 540,
          kind: "task",
        },
        {
          id: "end",
          x: 320,
          y: 650,
          kind: "end",
        },
      ],
      edges: [
        {
          from: "start",
          to: "greeting",
        },
        {
          from: "greeting",
          to: "permission",
        },
        {
          from: "permission",
          to: "callback",
        },
        {
          from: "permission",
          to: "rate",
        },
        {
          from: "permission",
          to: "declined",
        },
        {
          from: "callback",
          to: "callbackEnd",
        },
        {
          from: "rate",
          to: "low",
        },
        {
          from: "rate",
          to: "high",
        },
        {
          from: "low",
          to: "final",
        },
        {
          from: "high",
          to: "final",
        },
        {
          from: "final",
          to: "end",
        },
      ],
    },
  },
};

/** The workflows in one language. */
export const workflows = (copy: Messages["ShowcaseWorkflows"]) =>
  mergeCopy<Record<string, Workflow>>(WORKFLOW_LAYOUT, copy);
