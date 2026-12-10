/**
 * How the app's call window labels a tool: the integration's logo and the
 * action's name ("Tool call | [Calendar] Find event"). The app takes the
 * logo from Composio's logo service; the site uses its own copies in
 * public/images/logos, the same files the hero's "+ Connect" menu shows.
 *
 * Tool names are the app's slugs: Composio's (GOOGLECALENDAR_FIND_EVENT,
 * GMAIL_SEND_EMAIL) and Hyper's built-in ones (send_message,
 * schedule_call, get_knowledge_fragments).
 */

const LOGOS: Record<string, string> = {
  GOOGLECALENDAR: "/images/logos/google-calendar.svg",
  GMAIL: "/images/logos/gmail.svg",
  GOOGLESHEETS: "/images/logos/google-sheets.svg",
  HUBSPOT: "/images/logos/hubspot.svg",
  SALESFORCE: "/images/logos/salesforce.svg",
  ZOHO: "/images/logos/zoho.svg",
  CALENDLY: "/images/logos/calendly.svg",
  OUTLOOK: "/images/logos/microsoft-outlook.svg",
};

/** Names the app shows that the slug alone doesn't spell. */
const NAMES: Record<string, string> = {
  GMAIL_SEND_EMAIL: "Send Email",
  get_knowledge_fragments: "Get Knowledge Fragments",
  send_message: "Send Message",
  schedule_call: "Schedule Call",
};

export type ToolInfo = { name: string; logo?: string };

export function toolInfo(slug: string): ToolInfo {
  const named = NAMES[slug];
  const toolkit = Object.keys(LOGOS).find((kit) => slug.startsWith(`${kit}_`));
  if (toolkit) {
    const action = slug.slice(toolkit.length + 1).toLowerCase();
    return {
      name:
        named ??
        action.charAt(0).toUpperCase() + action.slice(1).replaceAll("_", " "),
      logo: LOGOS[toolkit],
    };
  }
  return {
    name:
      named ??
      slug
        .split("_")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" "),
  };
}
