"use client";

import { useSession } from "@livekit/components-react";
import { useTranslations } from "next-intl";
import { useContext, useEffect, useMemo, useRef } from "react";

import { AgentSessionProvider } from "../agents-ui/agent-session-provider";
import { LiveDemoContext, LiveDemoProvider } from "./contexts/LiveDemo";
import ViewController, { type LiveDemoLayout } from "./view-controller";
import { clientEnv } from "@/lib/env";
import { getWidgetTokenSource } from "@/lib/livekit/token";

export type LiveDemoProps = {
  /** The Hyper widget whose agent and workflow answer. Default: the homepage's. */
  widgetId?: string;
  /** The aura's color and how much it varies (LiveKit's agent aura). */
  color?: `#${string}`;
  colorShift?: number;
  /** Who the visitor talks to: "Experience our <agentLabel> in action." */
  agentLabel?: string;
  /** "full": the homepage's size. "inline": fits the space it is placed in. */
  layout?: LiveDemoLayout;
};

/** The homepage section: "Try Our Live Demo" over the full demo. */
export default function LiveDemo() {
  const t = useTranslations("LiveDemo");
  return (
    <section
      id="live-demo"
      className="relative my-30 flex scroll-mt-24 flex-col items-center gap-12"
    >
      {/* An h2: the hero's headline is the homepage's only h1. */}
      <h2 className="max-w-3xl text-center font-roboto text-[2.25rem] leading-[1.1] font-medium tracking-tighter sm:text-[4.25rem]">
        {t("title")}
      </h2>
      <LiveDemoPanel />
    </section>
  );
}

/**
 * The live demo on its own, for any agent: a phone field to verify (once
 * per visit, shared by every demo) and the call with the agent's aura.
 */
export function LiveDemoPanel({
  widgetId = clientEnv.NEXT_PUBLIC_WIDGET_ID,
  color = "#1447e6",
  colorShift = 0,
  agentLabel,
  layout = "full",
}: LiveDemoProps) {
  return (
    // Provider lives above the token source so it can read the live phone number at call time
    <LiveDemoProvider>
      <LiveDemoSession
        widgetId={widgetId}
        color={color}
        colorShift={colorShift}
        agentLabel={agentLabel}
        layout={layout}
      />
    </LiveDemoProvider>
  );
}

function LiveDemoSession({
  widgetId,
  ...view
}: Required<Pick<LiveDemoProps, "widgetId" | "color" | "colorShift">> &
  Pick<LiveDemoProps, "agentLabel" | "layout">) {
  // Read via a ref (rather than a useMemo dependency) so the token source stays
  // stable while still seeing the verified phone number by the time a call starts.
  const liveDemoContext = useContext(LiveDemoContext);
  const phoneNumberRef = useRef<string | undefined>(undefined);
  useEffect(() => {
    phoneNumberRef.current =
      liveDemoContext?.verifiedPhoneNumber ?? liveDemoContext?.phoneNumber;
  }, [liveDemoContext?.verifiedPhoneNumber, liveDemoContext?.phoneNumber]);

  const tokenSource = useMemo(() => {
    const getPhoneNumber = () => phoneNumberRef.current;
    // eslint-disable-next-line react-hooks/refs -- deliberate "latest value" ref read
    return getWidgetTokenSource(widgetId, getPhoneNumber);
  }, [widgetId]);
  // Ends the call when the demo leaves the page.
  const session = useSession(tokenSource);

  // The demo can switch agents in place (the /solutions tabs): hang up a
  // call with the previous agent. The next call fetches a token for the
  // new widget, since each widget has its own token source.
  const { isConnected, end } = session;
  const callWidgetRef = useRef(widgetId);
  useEffect(() => {
    if (callWidgetRef.current === widgetId) return;
    callWidgetRef.current = widgetId;
    if (isConnected) void end();
  }, [widgetId, isConnected, end]);

  return (
    <AgentSessionProvider session={session}>
      <ViewController widgetId={widgetId} {...view} />
    </AgentSessionProvider>
  );
}
