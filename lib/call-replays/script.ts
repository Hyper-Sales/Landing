import type {
  CallLog,
  CallReplayData,
  WorkflowNodeType,
  WorkflowStepRun,
} from "@/components/call-replay/app/types";

/**
 * An example call written for a page, in the shape of the app's own calls
 * (after two real ones the owner picked: the Israel Museum call and Noga's
 * demo booking). The window shows it exactly as the app shows a call: who
 * joined, each workflow step, every line with its time, every tool call
 * with its data, who left, and the summary.
 *
 * The calls are illustrations, not recordings: the names, numbers,
 * addresses and companies are made up, and the page labels each one as an
 * example. Times are seconds from the start of the call.
 *
 * Each page's call is one file in ./calls, with the English and the Hebrew
 * call side by side. They live here rather than in messages/ because tool
 * data is JSON, which the message checker would read as ICU arguments.
 */
export type Beat =
  /** A line the agent says. */
  | { at: number; agent: string }
  /** A line the caller (or the person called) says. */
  | { at: number; client: string }
  /** The workflow moves to this node (an id from `nodes`). */
  | { at: number; step: string }
  /**
   * A tool call: its arguments, and its result `took` seconds later (2 by
   * default). Composio tools answer `{ successful, data, error }`; Hyper's
   * built-in ones answer their own fields.
   */
  | {
      at: number;
      tool: string;
      args: Record<string, unknown>;
      result: Record<string, unknown>;
      took?: number;
    };

export type CallScript = {
  direction: "inbound" | "outbound";
  /** When the call began, with Israel's offset, e.g. "2026-11-24T10:12:05+02:00". */
  start: string;
  /** Seconds from the start to when both hang up. */
  end: number;
  agent: string;
  client: string;
  /** The workflow's nodes, in the order they can run. */
  nodes: { id: string; type: WorkflowNodeType; label: string }[];
  beats: Beat[];
  summary: string;
};

/** Both languages of one page's call. */
export type PageCall = { en: CallScript; he: CallScript };

const AGENT = "p-agent";
const CLIENT = "p-client";

export function buildCall(slug: string, script: CallScript): CallReplayData {
  const start = Date.parse(script.start);
  const at = (seconds: number) =>
    new Date(start + Math.round(seconds * 1000)).toISOString();

  let n = 0;
  const id = () => `${slug}-${++n}`;
  const logs: CallLog[] = [];
  const steps: WorkflowStepRun[] = [];

  // The caller joins first on an inbound call, the agent on an outbound one.
  const first = script.direction === "inbound" ? CLIENT : AGENT;
  const second = first === CLIENT ? AGENT : CLIENT;
  for (const [who, t] of [
    [first, 0],
    [second, 0],
  ] as const) {
    logs.push({
      id: id(),
      participant_id: who,
      type: "participant_joined",
      content: { log_type: "participant_joined" },
      created_at: at(t),
    });
  }

  for (const beat of script.beats) {
    if ("step" in beat) {
      steps.push({
        id: id(),
        node_id: beat.step,
        step_index: steps.length,
        started_at: at(beat.at),
        created_at: at(beat.at),
      });
    } else if ("tool" in beat) {
      const callId = id();
      logs.push({
        id: callId,
        participant_id: AGENT,
        type: "function_call",
        content: {
          log_type: "function_call",
          id: callId,
          type: "function_call",
          name: beat.tool,
          arguments: beat.args,
        },
        created_at: at(beat.at),
      });
      logs.push({
        id: id(),
        participant_id: AGENT,
        type: "function_call_output",
        content: {
          log_type: "function_call_output",
          id: callId,
          type: "function_call_output",
          name: beat.tool,
          output: beat.result,
        },
        created_at: at(beat.at + (beat.took ?? 2)),
      });
    } else {
      const agent = "agent" in beat;
      logs.push({
        id: id(),
        participant_id: agent ? AGENT : CLIENT,
        type: "message",
        content: {
          log_type: "message",
          text: agent ? beat.agent : beat.client,
        },
        created_at: at(beat.at),
      });
    }
  }

  for (const who of [CLIENT, AGENT]) {
    logs.push({
      id: id(),
      participant_id: who,
      type: "participant_left",
      content: { log_type: "participant_left" },
      created_at: at(script.end),
    });
  }

  return {
    call: {
      id: slug,
      direction: script.direction,
      status: "completed",
      recording_url: null,
      started_at: at(0),
      ended_at: at(script.end),
      created_at: at(-2),
      summary: script.summary,
      call_participants: [
        { id: AGENT, agent_id: "agent", agents: { name: script.agent } },
        { id: CLIENT, client_id: "client", clients: { name: script.client } },
      ],
      call_logs: logs,
    },
    workflowSession: {
      flow_snapshot: {
        nodes: script.nodes.map(({ id, type, label }) => ({
          id,
          type,
          data: { label },
        })),
      },
      step_runs: steps,
    },
  };
}
