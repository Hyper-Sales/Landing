"use client";

import { useSessionContext } from "@livekit/components-react";

import { AgentSessionView } from "../agents-ui/agent-session-block";
import { AgentSessionProvider } from "@/components/agents-ui/agent-session-provider";
import { cn } from "@/lib/utils";

export default function SessionView({
  color = "#1447e6",
  colorShift = 0,
  className,
  ...divProps
}: React.ComponentProps<"div"> & {
  /** The aura's color and how much it varies across its layers. */
  color?: `#${string}`;
  colorShift?: number;
}) {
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
            audioVisualizerColor={color}
            audioVisualizerColorShift={colorShift}
          />
        </AgentSessionProvider>
      </section>
    </div>
  );
}
