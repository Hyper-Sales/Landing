"use client";

// The Hyper app's call window (src/app/v1/call-center/components/
// CallModal.tsx), shown in the page instead of as a pop-up. Site changes:
// no action buttons (edit, call again, delete), no knowledge fragments, and
// the date is printed in the zone the call was held in.

import { cn } from "@/lib/utils";

import { CallDirectionIcon, CallTimespace } from "./CallComponents";
import CallLogsContainer from "./CallLogsContainer";
import modalStyles from "./CallModal.module.scss";
import styles from "./CallReplay.module.scss";

import type { CallReplayData } from "./types";

export function CallReplay({
  data: { call, workflowSession },
  className,
}: {
  data: CallReplayData;
  className?: string;
}) {
  const dateOptions: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jerusalem",
  };
  const callStart = new Date(
    call.started_at || call.scheduled_at || call.created_at,
  ).toLocaleString("en-US", dateOptions);

  return (
    <div
      dir="ltr"
      className={cn(styles.theme, styles.modal, styles.window, className)}
    >
      <div className={modalStyles["call-content"]}>
        <div className={modalStyles["call-header"]}>
          <CallDirectionIcon call={call} />
          <CallTimespace
            className={modalStyles["call-timespace"]}
            call={call}
          />
        </div>
        <div className={modalStyles["call-details"]}>
          <CallLogsContainer
            call={call}
            call_logs={call.call_logs ?? []}
            workflowSession={workflowSession}
          />
        </div>
        <div className={modalStyles["call-footer"]}>
          <span className={modalStyles["call-start"]}>{callStart}</span>
        </div>
      </div>
    </div>
  );
}
