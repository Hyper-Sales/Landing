"use client";

// Copied from the Hyper app: src/app/v1/call-center/components/
// CallComponents.tsx (CallDirectionIcon, CallStatusIndicator,
// CallTimespace). A replay is always a finished call, so the live clock of
// calls in progress and the clock of scheduled calls are left out.

import { PhoneIncomingIcon, PhoneOutgoingIcon } from "lucide-react";

import { cn } from "@/lib/utils";

import styles from "./CallComponents.module.scss";
import { Status, type Size, type StatusType } from "./parts";
import { EndCallStatus, type Call, type CallStatus } from "./types";
import { CallDirectionColor } from "./utils";

export function CallDirectionIcon({
  call,
  className,
}: {
  call: Call;
  className?: string;
}) {
  return (
    <span
      className={cn(styles["call-direction-icon"], className)}
      title={`${call.direction}`}
      style={
        {
          "--call-direction-color": CallDirectionColor[call.direction],
        } as React.CSSProperties
      }
    >
      {call.direction === "inbound" ? (
        <PhoneIncomingIcon />
      ) : (
        <PhoneOutgoingIcon />
      )}
    </span>
  );
}

const CallStatusMap: Record<
  CallStatus,
  { status: StatusType; size: Size; animated?: boolean }
> = {
  canceled: { status: "offline", size: "medium", animated: false },
  scheduled: { status: "pending", size: "medium" },
  pending: { status: "pending", size: "medium" },
  in_progress: { status: "online", size: "medium" },
  completed: { status: "info", size: "medium", animated: false },
  failed: { status: "error", size: "medium", animated: false },
  no_answer: { status: "error", size: "medium", animated: false },
  blacklisted: { status: "offline", size: "medium", animated: false },
};

export function CallStatusIndicator({
  call_status,
}: {
  call_status: CallStatus;
}) {
  return (
    <Status
      size={CallStatusMap[call_status].size}
      status={CallStatusMap[call_status].status}
      animated={CallStatusMap[call_status].animated}
    />
  );
}

export function CallTimespace({
  className,
  call,
}: {
  className?: string;
  call: Call;
}) {
  const startedAt = call.started_at ? new Date(call.started_at) : null;
  const endedAt = call.ended_at ? new Date(call.ended_at) : null;
  let clock = "-";
  if (EndCallStatus.includes(call.status) && startedAt && endedAt) {
    const duration = Math.floor(
      (endedAt.getTime() - startedAt.getTime()) / 1000 / 60,
    );
    clock = `Lasted ${Math.max(duration, 0)} min`;
  }

  return (
    <div className={cn(styles["call-timespace"], className)}>
      <span className={styles["call-status"]}>
        <CallStatusIndicator call_status={call.status} />
      </span>
      <span className={styles["call-clock"]} title={clock}>
        {clock}
      </span>
    </div>
  );
}
