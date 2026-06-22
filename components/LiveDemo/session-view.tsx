"use client";

import { useSessionContext } from "@livekit/components-react";
import { AgentSessionProvider } from "@/components/agents-ui/agent-session-provider";
import { AgentSessionView } from "../agents-ui/agent-session-block";
import { cn } from "@/lib/utils";

export default function SessionView({
	className,
	...divProps
}: React.ComponentProps<"div">) {
	const session = useSessionContext();

	return (
		<div
			{...divProps}
			className={cn(className, "rounded-4xl max-h-full w-full")}
		>
			<section className="h-full w-full p-8 min-h-100">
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
