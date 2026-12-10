"use client";

// Copied from the Hyper app: src/app/v1/call-center/components/
// CallLogComponent.tsx. Site changes: no "Thought Process" rows (the agent's
// private reasoning stays in the app), and a tool row's data is plain
// formatted JSON (the app highlights it with a code-block component).

import {
  faUserMinus,
  faUserPlus,
  faWrench,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { CornerDownRight } from "lucide-react";

import styles from "./CallLogComponent.module.scss";
import { ToggleHidden } from "./parts";
import { toolInfo } from "./tools";
import {
  getLogSpeaker,
  getLogTime,
  getParticipantDetails,
  renderTokenizedText,
} from "./utils";

import type { Call, CallLog, CallLogOf } from "./types";

/** The app prints times in the viewer's zone; the site prints them in the
 *  zone the call was held in (Israel), so server and browser agree. */
export function formatClock(iso: string) {
  return new Date(iso).toLocaleTimeString("en-US", {
    timeZone: "Asia/Jerusalem",
  });
}

export function MessageLog({
  call,
  callLog,
}: {
  call: Call;
  callLog: CallLogOf<"message">;
}) {
  const logTime = getLogTime(call, callLog);
  return (
    <div
      className={`${styles["message-log"]} ${styles[getLogSpeaker(call, callLog)]}`}
    >
      <span dir="auto" className={styles["message-log-content"]}>
        {renderTokenizedText(callLog.content.text)}
      </span>
      <span className={styles["message-log-time"]}>
        {formatClock(callLog.created_at)}
        {logTime?.formatted && ` - ${logTime.formatted}`}
      </span>
    </div>
  );
}

function ToolLabel({ name, prefix }: { name: string; prefix?: boolean }) {
  const tool = toolInfo(name);
  return (
    <div className={styles["tool-label"]}>
      {prefix && (
        <>
          <span className={styles["prefix"]}>Tool call</span>
          <span className={styles["prefix"]}>|</span>
        </>
      )}
      {tool.logo && (
        // eslint-disable-next-line @next/next/no-img-element -- a 14px logo
        <img className={styles["tool-logo"]} src={tool.logo} alt="" />
      )}
      <span className={styles["tool-name"]}>{tool.name}</span>
    </div>
  );
}

/** The tool's data, opened from its row, as the app does. */
function ToolData({ data }: { data: unknown }) {
  if (data === undefined || data === "" || data === null) return null;
  const text = typeof data === "string" ? data : JSON.stringify(data, null, 2);
  return (
    <pre dir="ltr" className={styles["code-block"]}>
      <code>{text}</code>
    </pre>
  );
}

export function FunctionCallLog({
  call,
  callLog,
}: {
  call: Call;
  callLog: CallLogOf<"function_call">;
}) {
  const logTime = getLogTime(call, callLog);

  return (
    <div className={styles["function-call-log"]}>
      <div className={styles["content"]}>
        <ToggleHidden
          withChevron={false}
          label={
            <div className={styles["title"]}>
              <FontAwesomeIcon className={styles["icon"]} icon={faWrench} />
              <ToolLabel name={callLog.content.name} prefix />
            </div>
          }
        >
          <ToolData data={callLog.content.arguments} />
        </ToggleHidden>
      </div>
      <span className={styles["time"]}>
        {formatClock(callLog.created_at)}
        {logTime?.formatted && ` - ${logTime.formatted}`}
      </span>
    </div>
  );
}

export function FunctionCallOutputLog({
  call,
  callLog,
}: {
  call: Call;
  callLog: CallLogOf<"function_call_output">;
}) {
  const logTime = getLogTime(call, callLog);

  return (
    <div className={styles["function-call-output-log"]}>
      <div className={styles["content"]}>
        <ToggleHidden
          withChevron={false}
          label={
            <div className={styles["title"]}>
              <CornerDownRight className={styles["icon"]} />
              <ToolLabel name={callLog.content.name} />
            </div>
          }
        >
          <ToolData data={callLog.content.output} />
        </ToggleHidden>
      </div>
      <span className={styles["time"]}>
        {formatClock(callLog.created_at)}
        {logTime?.formatted && ` - ${logTime.formatted}`}
      </span>
    </div>
  );
}

export function ParticipantJoinedLog({
  call,
  callLog,
}: {
  call: Call;
  callLog: CallLogOf<"participant_joined">;
}) {
  const participantDetails = getParticipantDetails(call, callLog);
  const logTime = getLogTime(call, callLog);

  return (
    <div className={`${styles["participant-joined-log"]}`}>
      <div className={styles["content"]}>
        <FontAwesomeIcon className={styles["icon"]} icon={faUserPlus} />
        <span className={styles["name"]}>{participantDetails.name} joined</span>
      </div>
      <span className={styles["time"]}>
        {formatClock(callLog.created_at)}
        {logTime?.formatted && ` - ${logTime.formatted}`}
      </span>
    </div>
  );
}

export function ParticipantLeftLog({
  call,
  callLog,
}: {
  call: Call;
  callLog: CallLogOf<"participant_left">;
}) {
  const participantDetails = getParticipantDetails(call, callLog);
  const logTime = getLogTime(call, callLog);

  return (
    <div className={`${styles["participant-left-log"]}`}>
      <div className={styles["content"]}>
        <FontAwesomeIcon className={styles["icon"]} icon={faUserMinus} />
        <span className={styles["name"]}>{participantDetails.name} left</span>
      </div>
      <span className={styles["time"]}>
        {formatClock(callLog.created_at)}
        {logTime?.formatted && ` - ${logTime.formatted}`}
      </span>
    </div>
  );
}

// Call Log Component
export default function CallLogComponent({
  call,
  callLog,
}: {
  call: Call;
  callLog: CallLog;
}) {
  switch (callLog.content.log_type) {
    case "message":
      return (
        <MessageLog
          key={callLog.id}
          call={call}
          callLog={callLog as CallLogOf<"message">}
        />
      );
    case "function_call":
      return (
        <FunctionCallLog
          key={callLog.id}
          call={call}
          callLog={callLog as CallLogOf<"function_call">}
        />
      );
    case "function_call_output":
      return (
        <FunctionCallOutputLog
          key={callLog.id}
          call={call}
          callLog={callLog as CallLogOf<"function_call_output">}
        />
      );
    case "participant_joined":
      return (
        <ParticipantJoinedLog
          key={callLog.id}
          call={call}
          callLog={callLog as CallLogOf<"participant_joined">}
        />
      );
    case "participant_left":
      return (
        <ParticipantLeftLog
          key={callLog.id}
          call={call}
          callLog={callLog as CallLogOf<"participant_left">}
        />
      );
    default:
      return null;
  }
}
