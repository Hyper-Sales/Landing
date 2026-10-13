// The homepage FAQ. The solution pages reuse some of these answers by id.
// Questions and answers are in messages/<locale>/Faqs.json.

import type { Messages } from "next-intl";

export type Faq = {
  id: string;
  question: string;
  answer: string;
};

type FaqId = keyof Messages["Faqs"];

const HOME_FAQ_IDS: FaqId[] = [
  "ai-voice-demo",
  "inbound-outbound",
  "human-handoff",
  "business-knowledge",
  "integrations",
  "setup-time",
];

/** The homepage FAQ in one language, in order. */
export const homeFaqs = (copy: Messages["Faqs"]): Faq[] =>
  HOME_FAQ_IDS.map((id) => ({ id, ...copy[id] }));
