"use client";
import { ArrowRight } from "lucide-react";
import { useMessages, useTranslations } from "next-intl";
import Image from "next/image";
import { Tabs } from "radix-ui";
import { useMemo, useState } from "react";

import { LiveDemoPanel } from "@/components/LiveDemo";
import { DrawnWorkflow } from "@/components/workflow/DrawnWorkflow";
import { Link } from "@/i18n/navigation";
import { demoAgent } from "@/lib/demo-agents";
import {
  buildAgentHref,
  solutionCatalog,
  solutionHref,
  type SolutionEntry,
} from "@/lib/solutions";
import { workflows, type Workflow } from "@/lib/workflows";

/**
 * /solutions section after ElevenLabs' "Scale ElevenAgents across every
 * function": a tab per use case with its agent, live, and its
 * workflow.
 *
 * One live demo, laid out like the homepage's, sits over the tabs'
 * workflows. Switching tabs switches its agent in place
 * (lib/demo-agents.ts): the aura's color and the agent's name change,
 * nothing reloads, and a call with the previous agent ends.
 *
 * The workflows are drawn in code (lib/workflows.ts). To show a screenshot
 * of the real one instead, put it in public/images/workflows/ and set
 * `image`.
 */

function WorkflowCard({
  entry,
  workflow,
}: {
  entry: SolutionEntry;
  workflow: Workflow;
}) {
  const t = useTranslations("Showcase");
  return (
    <div className="flex min-h-96 flex-col rounded-3xl bg-stone-50 bg-[radial-gradient(#d6d3d1_1px,transparent_1px)] [background-size:16px_16px] p-4 sm:p-6">
      {/* On phones the tag sits above the title, so the summary keeps its width. */}
      <div className="flex flex-col-reverse items-start gap-3 sm:flex-row sm:justify-between sm:gap-4">
        <div>
          <h3 className="text-lg font-medium tracking-tight text-stone-900">
            {entry.title}
          </h3>
          <p className="mt-1 max-w-md text-[15px] text-stone-500">
            {entry.summary}
          </p>
        </div>
        <p className="shrink-0 rounded-full bg-white/80 px-2.5 py-0.5 text-xs text-stone-500">
          {workflow.real ? t("thisAgent") : t("example")}
        </p>
      </div>
      <div className="flex flex-1 items-center justify-center py-6">
        {workflow.image ? (
          <Image
            src={workflow.image}
            alt={t("imageAlt", { name: entry.title.toLowerCase() })}
            width={1200}
            height={900}
            className="h-auto w-full rounded-xl"
          />
        ) : (
          <DrawnWorkflow workflow={workflow} />
        )}
      </div>
      <div className="grid grid-cols-2 gap-3 sm:flex sm:justify-end">
        <a
          href={buildAgentHref(entry.prompt)}
          className="flex h-12 items-center justify-center rounded-full border border-stone-200 bg-white px-4 text-center text-sm font-medium text-stone-900 no-underline shadow-xs transition-colors hover:bg-stone-50 sm:w-48"
        >
          {t("useTemplate")}
        </a>
        <Link
          href={solutionHref(entry)}
          className="flex h-12 items-center justify-center gap-1.5 rounded-full border border-stone-200 bg-white px-4 text-center text-sm font-medium text-stone-900 no-underline shadow-xs transition-colors hover:bg-stone-50 sm:w-48"
        >
          {t("viewUseCase")}
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
    </div>
  );
}

export function AgentShowcase() {
  const t = useTranslations("Showcase");
  const messages = useMessages();
  const flows = useMemo(
    () => workflows(messages.ShowcaseWorkflows),
    [messages.ShowcaseWorkflows],
  );
  const TABS = solutionCatalog(messages.Solutions).USE_CASES.filter(
    (entry) => flows[entry.slug],
  );
  const [active, setActive] = useState(TABS[0].slug);
  // A use case without its own agent gets the homepage's.
  const agent = demoAgent(messages.DemoAgents, active);

  return (
    <section id="use-cases" className="scroll-mt-16 bg-white py-20 md:py-28">
      <div className="page-width">
        <h2 className="max-w-3xl text-3xl leading-tight font-medium tracking-tight text-black sm:text-4xl md:text-5xl">
          {t("title")}
        </h2>

        <Tabs.Root value={active} onValueChange={setActive} className="mt-8">
          <Tabs.List
            aria-label={t("tabsLabel")}
            className="-mx-[4vw] no-scrollbar flex gap-1 overflow-x-auto px-[4vw] sm:mx-0 sm:w-fit sm:max-w-full sm:rounded-full sm:border sm:border-stone-200 sm:p-1"
          >
            {TABS.map((entry) => (
              <Tabs.Trigger
                key={entry.slug}
                value={entry.slug}
                className="shrink-0 cursor-pointer rounded-full px-4 py-2 text-[15px] whitespace-nowrap text-stone-500 transition-colors hover:text-stone-900 focus-visible:ring-2 focus-visible:ring-blue-600/40 focus-visible:outline-none data-[state=active]:bg-stone-100 data-[state=active]:text-stone-900 sm:data-[state=active]:bg-white sm:data-[state=active]:shadow-sm sm:data-[state=active]:ring-1 sm:data-[state=active]:ring-stone-200"
              >
                {entry.title}
              </Tabs.Trigger>
            ))}
          </Tabs.List>

          {/* One demo for every tab, so a tab switch only changes its agent. */}
          <div className="mt-5">
            <LiveDemoPanel
              layout="inline"
              widgetId={agent?.widgetId}
              color={agent?.color}
              colorShift={agent?.colorShift}
              agentLabel={agent?.label}
            />
          </div>

          {TABS.map((entry) => (
            <Tabs.Content
              key={entry.slug}
              value={entry.slug}
              className="mt-4 focus-visible:outline-none"
            >
              <WorkflowCard entry={entry} workflow={flows[entry.slug]} />
            </Tabs.Content>
          ))}
        </Tabs.Root>
      </div>
    </section>
  );
}
