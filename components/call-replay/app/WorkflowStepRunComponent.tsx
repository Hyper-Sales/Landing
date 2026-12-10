"use client";

// Copied from the Hyper app: src/app/v1/call-center/components/
// WorkflowStepRunComponent.tsx. The icons are imported by name instead of
// through lucide's DynamicIcon (the same five icons).

import {
  ClipboardList,
  Flag,
  PhoneForwarded,
  PhoneOff,
  Quote,
} from "lucide-react";

import { cn } from "@/lib/utils";

import { formatClock } from "./CallLogComponent";
import styles from "./WorkflowStepRunComponent.module.scss";
import { getLogTime, toHumanReadable } from "./utils";

import type { Call, WorkflowFlow, WorkflowStepRun } from "./types";

const ICONS = {
  start: Flag,
  say: Quote,
  task: ClipboardList,
  end: PhoneOff,
  transfer: PhoneForwarded,
};

export default function WorkflowStepRunComponent({
  call,
  flowSnapshot,
  workflowStepRun,
}: {
  call: Call;
  flowSnapshot: WorkflowFlow;
  workflowStepRun: WorkflowStepRun;
}) {
  const node = flowSnapshot.nodes.find(
    (node) => node.id === workflowStepRun.node_id,
  );
  if (!node) return null;

  const Icon = ICONS[node.type];
  const icon = Icon ? <Icon className={styles["icon"]} /> : null;

  const startedAt = workflowStepRun.started_at ?? workflowStepRun.created_at;
  const logTime = getLogTime(call, { created_at: startedAt });

  return (
    <div
      key={workflowStepRun.id}
      className={cn(styles["step-run"], styles[node.type])}
    >
      <div className={styles["content"]}>
        <div className={styles["icon-container"]}>{icon}</div>
        <span className={styles["name"]}>
          {toHumanReadable(node.data.label || node.type)}
        </span>
      </div>
      <span className={styles["time"]}>
        {formatClock(startedAt)}
        {logTime?.formatted && ` - ${logTime.formatted}`}
      </span>
    </div>
  );
}
