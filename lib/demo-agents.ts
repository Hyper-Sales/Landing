import type { Messages } from "next-intl";

/**
 * The live demo agents, one per use case (slugs from USE_CASES in
 * lib/solutions.ts). Each is a widget in the Hyper app with its own agent
 * and workflow; the demo talks to it through its widget ID.
 *
 * Every use case listed here has the live demo in its /solutions tab and
 * on its own page. To add one, create the widget in the app, then add it
 * here. Widget IDs are public (every customer site embeds one).
 */

export type DemoAgent = {
  /** Who you talk to, for "Talk to …" on the use-case page. */
  name: string;
  /**
   * Swapped into the demo's sentence: "Experience our <label> in action."
   * Only this part changes between agents.
   */
  label: string;
} & DemoAgentSetup;

/** An agent's widget and aura; its name and label are in messages/<locale>/DemoAgents.json. */
type DemoAgentSetup = {
  /**
   * The Hyper widget whose agent answers. Without one, the homepage's
   * demo agent (NEXT_PUBLIC_WIDGET_ID) stands in.
   */
  widgetId?: string;
  /** The aura (LiveKit's agent aura): its color, and how much it varies. */
  color: `#${string}`;
  colorShift: number;
};

const DEMO_AGENTS: Record<string, DemoAgentSetup> = {
  "sales-agent": {
    // Avi, running the "Sales" workflow (lib/workflows.ts).
    widgetId: "e4c90d82-8f16-4cb8-945a-a255ef98caec",
    color: "#1447e6",
    colorShift: 0.1,
  },
  "customer-support": {
    // Runs the "Customer Support" workflow (lib/workflows.ts).
    widgetId: "eec91833-c499-4952-8c10-48e509c5117f",
    color: "#db2777",
    colorShift: 0.1,
  },
  receptionist: {
    // Runs the "Receptionist" workflow (lib/workflows.ts).
    widgetId: "b9638fad-88e2-4784-b1f4-b328bef88927",
    // The owner's pick from LiveKit's aura demo: teal with a strong shift,
    // which runs the rainbow (pink, violet, blue) around the ring.
    color: "#008ca8",
    colorShift: 2,
  },
  "appointment-booking": {
    // Runs the booking workflow (lib/workflows.ts).
    widgetId: "77d78b94-0f58-4238-8764-a20c4466b93b",
    color: "#ea580c",
    colorShift: 0.1,
  },
  "lead-qualification": {
    // Mika, running the "Lead Qualification" workflow (lib/workflows.ts).
    widgetId: "d43d54e8-c059-4f50-b4fe-baafa8dfc4ce",
    // Violet: amber washed out on white (the aura draws pale on light pages).
    color: "#7c3aed",
    colorShift: 0.1,
  },
  survey: {
    // Noa, for Juniper Home (a made-up store). For now the Lead
    // qualification widget answers, as the owner asked (2026-10-07).
    // TODO: swap in the survey widget's own ID once the owner has built the
    // workflow (lib/workflows.ts) in the app.
    widgetId: "d43d54e8-c059-4f50-b4fe-baafa8dfc4ce",
    // Red: the aura draws green as a pale lime on white; red stays strong
    // and differs from the other tabs' colors.
    color: "#dc2626",
    colorShift: 0.1,
  },
};

/** A use case's demo agent in one language, if it has one. */
export function demoAgent(
  copy: Messages["DemoAgents"],
  slug: string,
): DemoAgent | undefined {
  const setup = DEMO_AGENTS[slug];
  if (!setup) return undefined;
  return { ...copy[slug as keyof typeof copy], ...setup };
}
