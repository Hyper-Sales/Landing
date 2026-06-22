"use client";

import { useMemo } from "react";
import { useSession } from "@livekit/components-react";
import { clientEnv } from "@/lib/env";
import { AgentSessionProvider } from "../agents-ui/agent-session-provider";
import ViewController from "./view-controller";
import { getWidgetTokenSource } from "@/lib/livekit/token";

export default function LiveDemo() {
	const widgetId = clientEnv.NEXT_PUBLIC_WIDGET_ID;

	const tokenSource = useMemo(() => getWidgetTokenSource(widgetId), [widgetId]);
	const session = useSession(tokenSource);

	return (
		<section
			id="live-demo"
			className="flex flex-col items-center gap-12 relative my-30"
		>
			<h1 className="text-[4.25rem] tracking-tighter font-roboto leading-[1.1] font-medium max-w-3xl text-center">
				Try Our Live Demo
			</h1>
			<AgentSessionProvider session={session}>
				<ViewController widgetId={widgetId} />
			</AgentSessionProvider>
		</section>
	);
}
