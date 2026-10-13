// The sub-processors that process customer personal data. Shared by the DPA
// (Schedule A) and the Trust Center so the two can't disagree. Supplied by the
// team on 2026-10-03; xAI added and the OpenAI, Soniox and LiveKit purposes
// widened on 2026-10-05. Changes here need the 30 days' notice in DPA §8.2.
// Each purpose and location is in messages/<locale>/Subprocessors.json;
// change every language together.

import type { Messages } from "next-intl";

export type Subprocessor = {
  name: string;
  purpose: string;
  location: string;
};

type Copy = Messages["Subprocessors"];

const LIST: {
  id: keyof Copy["purposes"];
  name: string;
  location: keyof Copy["locations"];
}[] = [
  { id: "gcp", name: "Google Cloud Platform", location: "eu-belgium" },
  { id: "vertex", name: "Google Vertex AI (Gemini)", location: "eu-belgium" },
  { id: "openai", name: "OpenAI", location: "us" },
  { id: "xai", name: "xAI", location: "us" },
  { id: "soniox", name: "Soniox", location: "us" },
  { id: "elevenlabs", name: "ElevenLabs", location: "us" },
  { id: "cartesia", name: "Cartesia", location: "us" },
  { id: "inworld", name: "Inworld", location: "us" },
  { id: "livekit", name: "LiveKit", location: "us" },
  { id: "twilio", name: "Twilio", location: "us" },
  { id: "meta", name: "Meta (WhatsApp Business Platform)", location: "us" },
  { id: "supabase", name: "Supabase", location: "eu" },
  { id: "resend", name: "Resend", location: "us" },
  { id: "sentry", name: "Sentry", location: "us" },
];

/** The list in one language. */
export const subprocessors = (copy: Copy): Subprocessor[] =>
  LIST.map(({ id, name, location }) => ({
    name,
    purpose: copy.purposes[id],
    location: copy.locations[location],
  }));

/** Every company on the list, by name (for lib/agents.ts and the DPA). */
export const SUBPROCESSOR_NAMES = LIST.map(({ name }) => name);
