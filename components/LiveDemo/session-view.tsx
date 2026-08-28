"use client";

import { useSessionContext } from "@livekit/components-react";

import { AgentSessionView } from "../agents-ui/agent-session-block";
import { AgentSessionProvider } from "@/components/agents-ui/agent-session-provider";
import { cn } from "@/lib/utils";

export default function SessionView({
  className,
  ...divProps
}: React.ComponentProps<"div">) {
  const session = useSessionContext();

  return (
    <div
      {...divProps}
      className={cn(className, "max-h-full w-full rounded-4xl")}
    >
      <section className="h-full min-h-100 w-full p-8">
        <AgentSessionProvider session={session}>
          <AgentSessionView
            themeMode={"light"}
            supportsChatInput={true}
            supportsVideoInput={false}
            supportsScreenShare={false}
            isPreConnectBufferEnabled={false}
            audioVisualizerColor="#1447e6"
            audioVisualizerColorShift={0}
          />
        </AgentSessionProvider>
      </section>
    </div>
  );
}
