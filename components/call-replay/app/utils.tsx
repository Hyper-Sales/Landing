"use client";

// Copied from the Hyper app: src/app/v1/call-center/utils/CallLogs.tsx,
// utils/CallParticipant.tsx, src/utils/types.ts (toHumanReadable),
// src/models/CallParticipant.ts (getParticipantIdentity) and
// src/styles/colors.ts (the colours used here).

import styles from "./CallLogComponent.module.scss";

import type { Call, CallLog, CallParticipant } from "./types";

export const colors = {
  light: {
    text: "rgb(34, 34, 34)",
    accent: "rgb(0, 151, 210)",
  },
  blue: "rgb(122, 182, 249)",
  greenLight: "rgb(58, 167, 118)",
};

export const CallDirectionColor = {
  inbound: colors.greenLight,
  outbound: colors.blue,
};

export function toHumanReadable(snakeCase: string): string {
  return snakeCase
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

// Format log text
const TOKEN_RE = /(\[[^\]]+\]|<[^>]+>)/g;
export function renderTokenizedText(text: string) {
  return text.split(TOKEN_RE).map((part, i) => {
    if (!part) return null;
    if (part.startsWith("[") && part.endsWith("]")) {
      return (
        <span key={i} className={styles["token-bracket"]}>
          {part}
        </span>
      );
    }
    if (part.startsWith("<") && part.endsWith(">")) {
      return (
        <span key={i} className={styles["token-angle"]}>
          {part}
        </span>
      );
    }
    return part;
  });
}

/**
 * The style key a log renders under, derived from the roster arc of the
 * participant it's attributed to. Unattributed logs are the platform itself.
 */
export function getLogSpeaker(call: Call, callLog: CallLog) {
  const participant = call.call_participants?.find(
    (p) => p.id === callLog.participant_id,
  );
  if (participant?.agent_id) return "agent";
  if (participant?.client_id) return "client";
  if (participant?.contact_id) return "contact";
  if (participant?.user_id) return "user";
  return "system";
}

/**
 * Returns the elapsed time of a log relative to the call start.
 */
export function getLogTime(call: Call, log: { created_at: string }) {
  if (!call.started_at) return null;
  const logTime = new Date(log.created_at);
  const callStart = new Date(call.started_at);
  const elapsed = logTime.getTime() - callStart.getTime();
  const minutes = Math.floor(elapsed / 60000);
  const seconds = Math.floor((elapsed % 60000) / 1000);
  return {
    elapsed,
    minutes,
    seconds,
    formatted:
      elapsed < 0
        ? null
        : `${minutes < 10 ? "0" : ""}${minutes}:${seconds < 10 ? "0" : ""}${seconds}`,
  };
}

function getParticipantIdentity(participant: CallParticipant) {
  if (participant.agent_id)
    return { type: "agent" as const, data: participant.agents ?? null };
  if (participant.client_id)
    return { type: "client" as const, data: participant.clients ?? null };
  if (participant.contact_id)
    return { type: "contact" as const, data: participant.contacts ?? null };
  return { type: null, data: null };
}

export function getParticipantDetails(call: Call, callLog: CallLog) {
  const participant = (call.call_participants ?? []).find(
    (p) => p.id === callLog.participant_id,
  );
  const participantData = participant
    ? getParticipantIdentity(participant)
    : null;

  let name: string | undefined | null;
  switch (participantData?.type) {
    case "agent":
      name = participantData.data?.name;
      break;
    case "client":
    case "contact": {
      const data = participantData.data as {
        name?: string | null;
        phone_number?: string | null;
      } | null;
      name = data?.name || data?.phone_number;
      break;
    }
    default:
      name = null;
  }
  name =
    toHumanReadable(participantData?.type || "participant") +
    (name ? ` ${name}` : "");
  return {
    ...participantData,
    name,
  };
}
