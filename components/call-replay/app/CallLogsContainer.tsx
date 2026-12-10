"use client";

// Copied from the Hyper app: src/app/v1/call-center/components/
// CallLogsContainer.tsx. Site changes: the call and its workflow session
// come in as props instead of from the app's API and its live updates, the
// recording is a file on the site (no signed link, no download button), and
// the list opens at the top instead of following a live call to its end.
// A call with no recording gets the site's TranscriptPlayer instead of the
// AudioPlayer: on play, the lines come in at the times they were said.

import { faCommentDots } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useMemo, useRef } from "react";

import { AudioPlayer } from "./AudioPlayer";
import CallLogComponent from "./CallLogComponent";
import styles from "./CallLogsContainer.module.scss";
import {
  logSeconds,
  TranscriptPlayer,
  useTranscriptClock,
} from "./TranscriptPlayer";
import transcriptStyles from "./TranscriptPlayer.module.scss";
import WorkflowStepRunComponent from "./WorkflowStepRunComponent";
import { useAudioPlayer } from "./audio";
import { ToggleHidden } from "./parts";

import type { Call, CallLog, CallReplayData, WorkflowStepRun } from "./types";

const isStepRun = (log: CallLog | WorkflowStepRun): log is WorkflowStepRun =>
  "step_index" in log;

export default function CallLogsContainer({
  call,
  call_logs,
  workflowSession,
}: {
  call: Call;
  call_logs: CallLog[];
  workflowSession?: CallReplayData["workflowSession"];
}) {
  const callLogsRef = useRef<HTMLDivElement | null>(null);

  const workflowStepRuns = useMemo(
    () => workflowSession?.step_runs ?? [],
    [workflowSession],
  );
  const flowSnapshot = workflowSession?.flow_snapshot;

  // Combine call logs and workflow step runs
  const logs: (CallLog | WorkflowStepRun)[] = useMemo(() => {
    // Sort logs by created_at
    let logs = [...call_logs, ...workflowStepRuns].sort(
      (a, b) =>
        new Date(a.created_at).getTime() - new Date(b.created_at).getTime(),
    );

    // Filter out flow tools logs
    logs = logs.filter((log) => {
      if (isStepRun(log)) return true;
      if (
        log.content.log_type !== "function_call" &&
        log.content.log_type !== "function_call_output"
      )
        return true;
      // IMPORTANT: "complete" prefix must be preserved for flow tools
      return !log.content.name.startsWith("complete");
    });

    // For logs sharing the same timestamp, break ties by type priority:
    // participant_joined first, participant_left last, function_call before
    // its function_call_output, everything else keeps its relative order.
    const tiePriority = (type: CallLog["type"]) => {
      switch (type) {
        case "participant_joined":
          return -1;
        case "function_call_output":
          return 1;
        case "participant_left":
          return 2;
        default:
          return 0;
      }
    };

    logs = logs.sort((a, b) => {
      const dateDiff =
        new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
      if (dateDiff !== 0 || isStepRun(a) || isStepRun(b)) return dateDiff;
      return tiePriority(a.type) - tiePriority(b.type);
    });

    return logs;
  }, [call_logs, workflowStepRuns]);

  // Recording player
  const waveFormRef = useRef<HTMLDivElement | null>(null);
  const player = useAudioPlayer(waveFormRef, call.recording_url ?? undefined);

  // No recording: the transcript plays on its own clock.
  const duration =
    call.started_at && call.ended_at
      ? (Date.parse(call.ended_at) - Date.parse(call.started_at)) / 1000
      : 0;
  const clock = useTranscriptClock(duration);
  const transcript = !call.recording_url && duration > 0;
  const shown =
    transcript && clock.started
      ? logs.filter((log) => logSeconds(call, log) <= clock.currentTime)
      : logs;

  // While it plays, the list follows the newest line, as the app's does
  // during a live call. Only the list scrolls, never the page.
  useEffect(() => {
    const list = callLogsRef.current;
    if (!transcript || !clock.started || !list) return;
    list.scrollTo({ top: list.scrollHeight, behavior: "smooth" });
  }, [shown.length, transcript, clock.started]);

  return (
    <div className={styles["call-logs-container"]}>
      {/* Call Recording */}
      {call.recording_url && (
        <AudioPlayer
          className={styles["audio-player"]}
          containerRef={waveFormRef}
          {...player}
        />
      )}
      {transcript && (
        <TranscriptPlayer
          className={styles["audio-player"]}
          call={call}
          logs={call_logs}
          clock={clock}
        />
      )}
      {/* Call Logs */}
      <div
        className={`${styles["call-logs"]} ${clock.playing ? transcriptStyles.live : ""}`}
        ref={callLogsRef}
      >
        {logs.length === 0 ? (
          <div className={styles["call-log-empty"]}>
            <span>No logs available</span>
            <FontAwesomeIcon icon={faCommentDots} />
          </div>
        ) : (
          shown.map((log) =>
            isStepRun(log) ? (
              flowSnapshot && (
                <WorkflowStepRunComponent
                  key={log.id}
                  call={call}
                  flowSnapshot={flowSnapshot}
                  workflowStepRun={log}
                />
              )
            ) : (
              <CallLogComponent key={log.id} call={call} callLog={log} />
            ),
          )
        )}
      </div>

      {/* Call summary */}
      {(call.summary || call.end_reason) && (
        <div className={styles["call-summary"]}>
          {/* Call Summary content */}
          {call.summary && (
            <ToggleHidden
              className={styles["call-summary-toggle"]}
              label="Summary"
            >
              <p className={styles["call-summary-content"]}>{call.summary}</p>
            </ToggleHidden>
          )}
          {/* Call end reason */}
          {call.end_reason && (
            <div className={styles["call-end-reason-content"]}>
              <span className={styles["reason-title"]}>Call End Reason</span>
              <span className={styles["reason-title"]}>{" | "}</span>
              <p>{call.end_reason}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
