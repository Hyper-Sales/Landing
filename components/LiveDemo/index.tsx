"use client";

import { useSession } from "@livekit/components-react";
import { useContext, useEffect, useMemo, useRef } from "react";

import { AgentSessionProvider } from "../agents-ui/agent-session-provider";
import {
  LiveDemoContext,
  LiveDemoProvider,
} from "./contexts/LiveDemo";
import ViewController from "./view-controller";
import { clientEnv } from "@/lib/env";
import { getWidgetTokenSource } from "@/lib/livekit/token";

export default function LiveDemo() {
  const widgetId = clientEnv.NEXT_PUBLIC_WIDGET_ID;

  return (
    <section
      id="live-demo"
      className="relative my-30 flex flex-col items-center gap-12"
    >
      <h1 className="max-w-3xl text-center font-roboto text-[4.25rem] leading-[1.1] font-medium tracking-tighter">
        Try Our Live Demo
      </h1>
      {/* Provider lives above the token source so it can read the live phone number at call time */}
      <LiveDemoProvider>
        <LiveDemoSession widgetId={widgetId} />
      </LiveDemoProvider>
    </section>
  );
}

function LiveDemoSession({ widgetId }: { widgetId: string }) {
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
  const session = useSession(tokenSource);

  return (
    <AgentSessionProvider session={session}>
      <ViewController widgetId={widgetId} />
    </AgentSessionProvider>
  );
}
