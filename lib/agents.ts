/**
 * Data for /product/agents: the models Hyper offers and a few example agents.
 * Lineup from the owner's app on 2026-10-05.
 *
 * Every company named here must already be in lib/subprocessors.ts: naming a
 * model tells customers that company may process their calls, and the DPA
 * promises 30 days' notice before a new sub-processor (§8.2). Agent names,
 * bios, styles and language names are in messages/<locale>/Agents.json.
 */

import type { Messages } from "next-intl";

export type Model = {
  name: string;
  maker: string;
  beta?: boolean;
};

/** One model that listens and speaks. */
export const REALTIME_MODELS: Model[] = [
  { name: "GPT-Live-1", maker: "OpenAI" },
  { name: "Gemini 3.8 Live", maker: "Google", beta: true },
  {
    name: "Gemini Live 2.5 Flash (Native Audio)",
    maker: "Google",
    beta: true,
  },
  { name: "Grok Voice Think Fast 2.0", maker: "xAI", beta: true },
];

/** Pipeline: the AI model that writes the reply… */
export const PIPELINE_MODELS: Model[] = [
  // Runs on LiveKit, which is listed as a sub-processor for model hosting.
  { name: "Gemma 4 31B", maker: "Google" },
  { name: "Gemini 3.5 Flash Lite", maker: "Google" },
  { name: "Gemini 3.6 Flash", maker: "Google" },
  { name: "Gemini 3.8 Flash", maker: "Google" },
];

/** …and the voice model that speaks it. */
export const VOICE_MODELS: Model[] = [
  { name: "Sonic 3.6", maker: "Cartesia" },
  { name: "TTS RT v2", maker: "Soniox" },
];

export type AgentId = keyof Messages["Agents"]["agents"];
type LanguageId = keyof Messages["Agents"]["languages"];

/** An example agent's setup; its name, bio and style are in the messages. */
type AgentSetup = {
  id: AgentId;
  /** A still from the agent's clip (3:4), shown until the clip plays. */
  photo: string;
  language: LanguageId;
  voice: "female" | "male";
  mode: "realtime" | "pipeline";
  model: string;
  /** Pipeline only. */
  voiceModel?: string;
  /**
   * A slug from USE_CASES (lib/solutions.ts): the role under the name, and
   * the prompt "Create an agent like …" starts sign-up with.
   */
  useCase: string;
  /**
   * The agent's clips (3:4, public/videos/agents/): a few silent seconds of
   * them talking, looped on hover, and the whole clip with sound for the
   * pop-up, with its captions (.vtt). Without them the photo stands in.
   */
  preview?: string;
  video?: string;
  captions?: string;
};

/** An example agent in one language, as the gallery shows it. */
export type ExampleAgent = AgentSetup & {
  name: string;
  bio: string;
  /** Three words for "<name>'s style". */
  style: string[];
  languageName: string;
  voiceName: string;
  modeName: string;
};

// Real setups the owner confirmed work in the app. Not interactive: the app
// has far more voices and languages than a page can show. Bios and styles
// are drafts for the owner to approve (2026-10-07). The clips are the
// owner's (2026-10-09); Jasmin and Robert took Noga's and Nadav's places.
const EXAMPLE_AGENTS: AgentSetup[] = [
  {
    id: "avi",
    photo: "/videos/agents/avi.webp",
    preview: "/videos/agents/avi-preview.mp4",
    video: "/videos/agents/avi.mp4",
    language: "english",
    voice: "male",
    mode: "realtime",
    model: "GPT-Live-1",
    useCase: "sales-agent",
  },
  {
    id: "mika",
    photo: "/videos/agents/mika.webp",
    preview: "/videos/agents/mika-preview.mp4",
    video: "/videos/agents/mika.mp4",
    language: "spanish",
    voice: "female",
    mode: "pipeline",
    model: "Gemma 4 31B",
    voiceModel: "Cartesia Sonic 3.6",
    useCase: "lead-qualification",
  },
  {
    id: "jasmin",
    photo: "/videos/agents/jasmin.webp",
    preview: "/videos/agents/jasmin-preview.mp4",
    video: "/videos/agents/jasmin.mp4",
    language: "arabic",
    voice: "female",
    mode: "realtime",
    model: "Gemini 3.8 Live",
    useCase: "receptionist",
  },
  {
    id: "yoni",
    photo: "/videos/agents/yoni.webp",
    preview: "/videos/agents/yoni-preview.mp4",
    video: "/videos/agents/yoni.mp4",
    language: "french",
    voice: "male",
    mode: "pipeline",
    model: "Gemini 3.6 Flash",
    voiceModel: "Soniox TTS RT v2",
    useCase: "customer-support",
  },
  {
    id: "robert",
    photo: "/videos/agents/robert.webp",
    preview: "/videos/agents/robert-preview.mp4",
    video: "/videos/agents/robert.mp4",
    language: "german",
    voice: "male",
    mode: "realtime",
    model: "Grok Voice Think Fast 2.0",
    useCase: "appointment-booking",
  },
];

/** The example agents in one language. */
export const exampleAgents = (copy: Messages["Agents"]): ExampleAgent[] =>
  EXAMPLE_AGENTS.map((agent) => ({
    ...agent,
    ...copy.agents[agent.id],
    languageName: copy.languages[agent.language],
    voiceName: copy.voices[agent.voice],
    modeName: copy.modes[agent.mode],
  }));

/** A sample of the 150+ languages, for the chips on the page. */
const SAMPLE_LANGUAGES: LanguageId[] = [
  "english",
  "spanish",
  "hebrew",
  "arabic",
  "french",
  "german",
  "portuguese",
  "italian",
  "russian",
  "dutch",
  "polish",
  "turkish",
  "hindi",
  "japanese",
  "korean",
  "mandarin",
];

export const sampleLanguages = (copy: Messages["Agents"]) =>
  SAMPLE_LANGUAGES.map((id) => copy.languages[id]);
