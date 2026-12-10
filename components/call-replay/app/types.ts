/**
 * The parts of the Hyper app's data models (`src/models/Call.ts`,
 * `CallLog.ts`, `CallParticipant.ts`, `WorkflowStepRun.ts`,
 * `WorkflowSchema.tsx`) that the call window reads, as plain types: the app's
 * own API responses fit them, so an exported call drops in after scrubbing.
 */

export type CallDirection = "inbound" | "outbound";
export type CallStatus =
  | "scheduled"
  | "pending"
  | "in_progress"
  | "completed"
  | "failed"
  | "canceled"
  | "no_answer"
  | "blacklisted";
export const EndCallStatus: CallStatus[] = [
  "completed",
  "failed",
  "canceled",
  "no_answer",
  "blacklisted",
];

export type CallParticipant = {
  id: string;
  agent_id?: string | null;
  client_id?: string | null;
  contact_id?: string | null;
  user_id?: string | null;
  agents?: { name?: string | null } | null;
  clients?: { name?: string | null; phone_number?: string | null } | null;
  contacts?: { name?: string | null; phone_number?: string | null } | null;
};

type Content =
  | { log_type: "message"; text: string }
  | { log_type: "thought"; text: string }
  | { log_type: "system_message"; text: string }
  | {
      log_type: "function_call";
      id: string;
      type: string;
      name: string;
      arguments: Record<string, unknown> | string;
    }
  | {
      log_type: "function_call_output";
      id: string;
      type: string;
      name: string;
      output: Record<string, unknown> | string;
      is_error?: boolean;
    }
  | { log_type: "error"; message: string }
  | { log_type: "participant_joined" }
  | { log_type: "participant_left" };

export type LogType = Content["log_type"];

export type CallLog = {
  id: string;
  participant_id?: string | null;
  content: Content;
  type?: LogType | null;
  created_at: string;
};
export type CallLogOf<L extends LogType> = Omit<CallLog, "content"> & {
  content: Extract<Content, { log_type: L }>;
};

export type Call = {
  id: string;
  direction: CallDirection;
  status: CallStatus;
  /** A file under public/, not the app's signed storage link. */
  recording_url?: string | null;
  summary?: string | null;
  end_reason?: string | null;
  scheduled_at?: string | null;
  started_at?: string | null;
  ended_at?: string | null;
  created_at: string;
  call_logs?: CallLog[];
  call_participants?: CallParticipant[];
};

export type WorkflowStepRun = {
  id: string;
  node_id: string;
  step_index: number;
  started_at?: string | null;
  created_at: string;
};

export type WorkflowNodeType = "start" | "say" | "task" | "end" | "transfer";
export type WorkflowFlow = {
  nodes: { id: string; type: WorkflowNodeType; data: { label?: string } }[];
};

/** Everything one call window shows: the app's call, plus its workflow
 *  session (the steps the agent ran, and the flow they belong to). */
export type CallReplayData = {
  call: Call;
  workflowSession?: {
    step_runs: WorkflowStepRun[];
    flow_snapshot: WorkflowFlow;
  };
};
