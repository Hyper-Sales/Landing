/**
 * The phones on /product/phone-calls: six moments of a made-up bank's day,
 * on the bank's own number (+1 555 0163), where its agent Avi works. The
 * calls are on the bank's phone and show their tools as they run (owner's
 * ask); the chats are on the customer's phone, the way people see a
 * business message them. The bank is "Example Bank", clearly made up.
 * Example calls, labelled as examples on the page. The words are in
 * messages/<locale>/PhoneDeck.json.
 */

import type { Messages } from "next-intl";

export type Line =
  | {
      who: "caller" | "agent";
      say: string;
      /** WhatsApp quick-reply buttons under the message. */
      buttons?: string[];
      /** A WhatsApp reply quotes the message it answers. */
      quote?: string;
    }
  /** A tool Avi runs during the call: shown running, then done. */
  | { who: "tool"; tool: string; done: string };

export type PhoneScene = {
  id: string;
  kind: "call" | "whatsapp" | "sms";
  direction: "inbound" | "outbound";
  /** Under the deck, with the caption, and on the card's button. */
  label: string;
  caption: string;
  contact: { name?: string; number: string };
  /** A call's phone: the bank's (it rings, Avi answers) or the customer's
      (they dial the bank's number and it rings until Avi answers). */
  side?: "bank" | "customer";
  /** The customer's name, on their own phone. */
  customer?: string;
  /** The status bar's clock. */
  clock: string;
  /** Where the script stands when the page loads, so phones behind the
      front one show the middle of a conversation. */
  startAt: number;
  /** How long the phone stays in front before the deck moves on. */
  dwell: number;
  lines: Line[];
};

type SceneSetup = Pick<
  PhoneScene,
  "id" | "kind" | "direction" | "side" | "clock" | "startAt" | "dwell"
> & {
  /** The contact's number; the name is in the scene's words. */
  number: string;
  /** Who says each line, in order; the lines' words are in the messages. */
  who: Line["who"][];
};

type SceneCopy = {
  label: string;
  caption: string;
  contact?: string;
  customer?: string;
  lines: (
    | { say: string; buttons?: string[]; quote?: string }
    | { tool: string; done: string }
  )[];
};

/** Each scene's setup; its words are in messages/<locale>/PhoneDeck.json. */
const SCENES: SceneSetup[] = [
  {
    id: "inbound",
    kind: "call",
    direction: "inbound",
    // On Maya's phone, so it's plain she's calling in (owner's ask).
    side: "customer",
    number: "+1 (555) 0163",
    clock: "9:41",
    startAt: 0,
    dwell: 21000,
    who: [
      "caller",
      "agent",
      "caller",
      "tool",
      "agent",
      "caller",
      "tool",
      "agent",
      "caller",
    ],
  },
  {
    // WhatsApp asks the customer to approve a business first (the owner's
    // own WhatsApp, 2026-10-10).
    id: "whatsapp",
    kind: "whatsapp",
    direction: "outbound",
    number: "+1 (555) 0163",
    clock: "9:44",
    startAt: 6400,
    dwell: 11000,
    who: ["agent", "caller", "agent", "caller", "agent", "caller", "agent"],
  },
  {
    id: "reminder",
    kind: "call",
    direction: "outbound",
    number: "+1 (555) 0178",
    clock: "10:15",
    startAt: 7200,
    dwell: 11000,
    who: ["agent", "caller", "tool", "agent", "caller", "tool", "agent"],
  },
  {
    id: "sms",
    kind: "sms",
    direction: "outbound",
    number: "+1 (555) 0163",
    clock: "11:02",
    startAt: 4200,
    dwell: 9000,
    who: ["agent", "caller", "agent", "caller", "agent"],
  },
  {
    id: "after-hours",
    kind: "call",
    direction: "inbound",
    number: "+1 (555) 0199",
    clock: "23:42",
    startAt: 9800,
    dwell: 11000,
    who: [
      "caller",
      "agent",
      "caller",
      "tool",
      "agent",
      "caller",
      "tool",
      "agent",
    ],
  },
  {
    id: "callback",
    kind: "call",
    direction: "outbound",
    number: "+1 (555) 0156",
    clock: "14:20",
    startAt: 8400,
    dwell: 11000,
    who: ["agent", "caller", "tool", "agent", "caller", "tool", "agent"],
  },
];

/** The deck's scenes in one language. */
export function phoneScenes(copy: Messages["PhoneDeck"]): PhoneScene[] {
  return SCENES.map(({ number, who, ...setup }) => {
    const words = (copy.scenes as Record<string, SceneCopy>)[setup.id];
    return {
      ...setup,
      label: words.label,
      caption: words.caption,
      contact: words.contact ? { name: words.contact, number } : { number },
      ...(words.customer ? { customer: words.customer } : {}),
      lines: who.map((speaker, i) =>
        speaker === "tool"
          ? {
              who: speaker,
              ...(words.lines[i] as { tool: string; done: string }),
            }
          : {
              who: speaker,
              ...(words.lines[i] as {
                say: string;
                buttons?: string[];
                quote?: string;
              }),
            },
      ),
    };
  });
}

// The old hyper.sc hero's timing for an incoming call: it rings at 1 s, is
// answered at 2.5 s, and the conversation starts at 4 s (usePhoneScenario).
export const RING_AT = 1000;
export const ANSWER_AT = 2500;
// An outbound call rings out, then connects.
export const CONNECT_AT = 1800;
// A customer dialing in: the keypad, the bank's number typed a digit at a
// time, the call button, then it rings for about 3 s until Avi answers.
export const DIAL_DIGITS = "15550163";
export const DIAL_START = 700;
export const KEY_MS = 240;
export const CALL_PRESS_AT = DIAL_START + DIAL_DIGITS.length * KEY_MS + 400;
export const DIAL_ANSWER_AT = CALL_PRESS_AT + 3200;

/** When the call connects, in ms from the start of the scene. */
export function connectAt(scene: PhoneScene) {
  if (scene.side === "customer") return DIAL_ANSWER_AT;
  return scene.direction === "inbound" ? ANSWER_AT : CONNECT_AT;
}

// Words appear one by one, 130 ms apart (Voiceflow's call screen).
export const WORD_MS = 130;
const AFTER_LINE_MS = 650;
const TOOL_MS = 1300;
const AFTER_TOOL_MS = 400;
const TYPING_MS = 900;
const CHAT_GAP_MS = 1100;
const HOLD_MS = 3200;

export type TimedLine = { line: Line; at: number; until: number };

export type Timeline = {
  /** When the conversation starts. */
  start: number;
  lines: TimedLine[];
  /** One loop, ending on a short hold. */
  length: number;
};

export const words = (say: string) => say.split(/\s+/);

/** When each line starts and ends, in ms from the start of the scene. */
export function timeline(scene: PhoneScene): Timeline {
  const start =
    scene.kind !== "call"
      ? 600
      : connectAt(scene) +
        (scene.direction === "inbound" && scene.side !== "customer"
          ? 1200
          : 700);
  let at = start;
  const lines = scene.lines.map((line) => {
    let until: number;
    if (line.who === "tool") until = at + TOOL_MS + AFTER_TOOL_MS;
    // In a chat the bank is typing before each message.
    else if (scene.kind !== "call")
      until = at + (line.who === "agent" ? TYPING_MS : 0) + CHAT_GAP_MS;
    else until = at + words(line.say).length * WORD_MS + AFTER_LINE_MS;
    const timed = { line, at, until };
    at = until;
    return timed;
  });
  return { start, lines, length: at + HOLD_MS };
}

export const TOOL_RUN_MS = TOOL_MS;
export const TYPING_DOTS_MS = TYPING_MS;
