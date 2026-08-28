"use client";

import { useSession } from "@livekit/components-react";
import { useMemo } from "react";

import { AgentSessionProvider } from "../agents-ui/agent-session-provider";
import ViewController from "./view-controller";
import { clientEnv } from "@/lib/env";
import { getWidgetTokenSource } from "@/lib/livekit/token";

export default function LiveDemo() {
  const widgetId = clientEnv.NEXT_PUBLIC_WIDGET_ID;

  const tokenSource = useMemo(() => getWidgetTokenSource(widgetId), [widgetId]);
  const session = useSession(tokenSource);

  return (
    <section
      id="live-demo"
      className="relative my-30 flex flex-col items-center gap-12"
    >
      <h1 className="max-w-3xl text-center font-roboto text-[4.25rem] leading-[1.1] font-medium tracking-tighter">
        Try Our Live Demo
      </h1>
      <AgentSessionProvider session={session}>
        <ViewController widgetId={widgetId} />
      </AgentSessionProvider>
    </section>
  );
}
