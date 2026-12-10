"use client";

import { useEffect, useState } from "react";

import { ACTIVITIES, type Activity } from "@/master-cursor/src/ink";
import { AgentStatus, InkDots } from "@/master-cursor/src/react";

// A made-up job, one activity after another.
const SCRIPT: { activity: Activity; label: string }[] = [
  { activity: "thinking", label: "Thinking" },
  { activity: "reading", label: "Reading your website" },
  { activity: "searching", label: "Searching the knowledge base" },
  { activity: "writing", label: "Writing the greeting" },
  { activity: "running", label: "Running a test call" },
  { activity: "speaking", label: "Speaking" },
  { activity: "waiting", label: "Waiting for your OK" },
  { activity: "done", label: "Done" },
];

const LABELS = Object.fromEntries(
  SCRIPT.map(({ activity, label }) => [activity, label]),
) as Partial<Record<Activity, string>>;

const SIZES = [12, 16, 24];

/**
 * The agent's thinking and working animations: the pill with the pen, the
 * drops beside plain words, and every activity at three sizes, on light
 * and on dark.
 */
export function ThinkingDemo() {
  const [step, setStep] = useState(0);
  // An activity picked by hand holds the show there.
  const [picked, setPicked] = useState<Activity | null>(null);

  useEffect(() => {
    if (picked) return;
    const timer = setInterval(
      () => setStep((n) => (n + 1) % SCRIPT.length),
      3200,
    );
    return () => clearInterval(timer);
  }, [picked]);

  const activity = picked ?? SCRIPT[step].activity;
  const label = LABELS[activity] ?? "Idle";

  return (
    <div dir="ltr">
      <div className="mb-3 flex flex-wrap items-center gap-2 text-sm">
        <button
          type="button"
          onClick={() => setPicked(null)}
          className={`rounded-full border px-3.5 py-1.5 font-medium ${
            picked
              ? "border-stone-300 bg-white text-stone-900"
              : "border-blue-700 bg-blue-700 text-white"
          }`}
        >
          Play all
        </button>
        {ACTIVITIES.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setPicked(name)}
            className={`rounded-full border px-3.5 py-1.5 font-medium ${
              activity === name
                ? "border-stone-900 bg-stone-900 text-white"
                : "border-stone-300 bg-white text-stone-700"
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {(["light", "dark"] as const).map((tone) => (
          <div
            key={tone}
            className={`flex min-w-0 flex-col items-start gap-4 rounded-3xl p-6 md:p-8 ${
              tone === "dark"
                ? "bg-[#0b1033] text-white/70"
                : "border border-stone-200 bg-white text-stone-500"
            }`}
          >
            <AgentStatus activity={activity} label={label} tone={tone} />
            <AgentStatus
              activity={activity}
              label={label}
              tone={tone}
              size="sm"
            />
            <AgentStatus
              activity={activity}
              label={label}
              tone={tone}
              pen={false}
            />
            {/* The drops alone, beside plain words. */}
            <p className="flex items-center gap-2 text-sm">
              <InkDots
                activity={activity}
                color={tone === "dark" ? "#7cc4ff" : "#1447e6"}
              />
              {label}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {(["light", "dark"] as const).map((tone) => (
          <ul
            key={tone}
            className={`grid min-w-0 grid-cols-3 gap-x-2 gap-y-6 rounded-3xl p-6 md:p-8 ${
              tone === "dark"
                ? "bg-[#0b1033] text-white/60"
                : "border border-stone-200 bg-white text-stone-500"
            }`}
          >
            {ACTIVITIES.map((name) => (
              <li key={name} className="flex flex-col items-center gap-2">
                <span
                  className="flex h-6 items-center gap-3"
                  style={{ color: tone === "dark" ? "#7cc4ff" : "#1447e6" }}
                >
                  {SIZES.map((size) => (
                    <InkDots key={size} activity={name} size={size} />
                  ))}
                </span>
                <span className="font-mono text-[11px]">{name}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
