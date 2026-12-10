"use client";

import { useEffect, useRef, useState } from "react";

import { Quill, useMasterCursor } from "@/master-cursor/src/react";
import { QuillCursor as QuillCursorV1 } from "@/master-cursor/v1/QuillCursor";
import { QuillCursor as QuillCursorV3 } from "@/master-cursor/v3/QuillCursor";

import { SimpleDemo } from "./SimpleDemo";
import { ThinkingDemo } from "./ThinkingDemo";

const SIZES = [40, 48, 56, 72];
const NAME = "Dana, front desk";
const JOB = "Answer calls, book visits and take messages.";
const STEPS = ["Greeting", "Ask the reason", "Book a visit"];

const FIELD =
  "w-full rounded-xl border border-stone-200 bg-white px-3.5 text-[15px] text-stone-900 outline-none";

/** The Master agent builds an agent in a made-up corner of the app. */
function AgentAtWork() {
  const stage = useRef<HTMLDivElement>(null);
  const name = useRef<HTMLInputElement>(null);
  const job = useRef<HTMLTextAreaElement>(null);
  const build = useRef<HTMLDivElement>(null);
  const publish = useRef<HTMLDivElement>(null);
  const pen = useMasterCursor({ container: stage });

  const [steps, setSteps] = useState(0);
  const [live, setLive] = useState(false);
  const [lean, setLean] = useState(1);
  const [pace, setPace] = useState(1);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const cursor = pen.current;
    if (!cursor || !name.current || !job.current) return;
    const fields = { name: name.current, job: job.current };
    let alive = true;
    /** Wait for the pen, and stop this run if it was replaced meanwhile. */
    const then = async (action: Promise<unknown>) => {
      await action;
      if (!alive) throw new Error("stopped");
    };
    (async () => {
      while (alive) {
        setSteps(0);
        setLive(false);
        fields.name.value = "";
        fields.job.value = "";
        await then(cursor.say("Naming the agent", "writing"));
        await then(cursor.write(fields.name, NAME));
        await then(cursor.say("Writing its job", "writing"));
        await then(cursor.write(fields.job, JOB));
        await then(cursor.say("Building the steps", "running"));
        await then(cursor.click(build.current!));
        for (let i = 1; i <= STEPS.length; i++) {
          setSteps(i);
          await then(cursor.wait(420));
        }
        await then(cursor.say("Publishing", "running"));
        await then(cursor.click(publish.current!));
        setLive(true);
        await then(cursor.say("Live", "done"));
        await then(cursor.wait(2600));
      }
    })().catch(() => undefined);
    return () => {
      alive = false;
      cursor.stop();
    };
  }, [pen, run]);

  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-stone-600">
        <label className="flex items-center gap-2">
          Feather swing
          <input
            type="range"
            min={0}
            max={2}
            step={0.1}
            value={lean}
            onChange={(e) => {
              const value = Number(e.target.value);
              setLean(value);
              pen.current?.tune({ lean: value });
            }}
          />
          <span className="w-8 tabular-nums">{lean.toFixed(1)}</span>
        </label>
        <label className="flex items-center gap-2">
          Travel speed
          <input
            type="range"
            min={0.5}
            max={2}
            step={0.1}
            value={pace}
            onChange={(e) => {
              const value = Number(e.target.value);
              setPace(value);
              pen.current?.tune({ pace: value });
            }}
          />
          <span className="w-8 tabular-nums">{pace.toFixed(1)}</span>
        </label>
        <button
          type="button"
          onClick={() => setRun((n) => n + 1)}
          className="rounded-full border border-stone-300 bg-white px-4 py-1.5 font-medium text-stone-900"
        >
          Replay
        </button>
      </div>
      <div
        ref={stage}
        dir="ltr"
        className="relative grid gap-4 overflow-hidden rounded-3xl border border-stone-200 bg-stone-50 p-4 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:p-6"
      >
        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <p className="text-xs font-medium tracking-[1px] text-stone-500 uppercase">
            New agent
          </p>
          <p className="mt-5 text-sm text-stone-600">Name</p>
          <input
            ref={name}
            readOnly
            tabIndex={-1}
            aria-label="Name"
            className={`${FIELD} mt-1.5 h-11`}
          />
          <p className="mt-4 text-sm text-stone-600">What should it do?</p>
          <textarea
            ref={job}
            readOnly
            tabIndex={-1}
            aria-label="What should it do?"
            className={`${FIELD} mt-1.5 h-24 resize-none py-2.5 leading-snug`}
          />
          <div
            ref={build}
            className="mt-5 inline-flex h-10 items-center rounded-full bg-blue-700 px-5 text-sm font-semibold text-white"
          >
            Build agent
          </div>
        </div>

        <div className="relative min-h-80 rounded-2xl border border-stone-200 bg-white bg-[radial-gradient(#d6d3d1_1px,transparent_1px)] [background-size:18px_18px] p-5">
          <div className="flex items-center justify-between">
            <span
              className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                live
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-stone-100 text-stone-500"
              }`}
            >
              {live ? "Live" : "Draft"}
            </span>
            <div
              ref={publish}
              className="inline-flex h-9 items-center rounded-full border border-stone-300 bg-white px-4 text-sm font-semibold text-stone-900"
            >
              Publish
            </div>
          </div>
          <ol className="mt-6 flex flex-col items-center">
            {STEPS.map((step, i) => (
              <li
                key={step}
                className="flex flex-col items-center transition-all duration-300"
                style={{
                  opacity: i < steps ? 1 : 0,
                  transform: i < steps ? "none" : "translateY(8px)",
                }}
              >
                {i > 0 && <span className="h-6 w-px bg-blue-300" />}
                <span className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-[#0d3897] shadow-sm">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
}

/** Your own pointer becomes the pen: move fast to see the feather swing. */
function TryIt({ dark = false }: { dark?: boolean }) {
  const pad = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const pen = useMasterCursor({ container: pad, label: "You" });
  const here = () => pointer.current;
  return (
    <div
      ref={pad}
      dir="ltr"
      className={`relative h-64 cursor-none overflow-hidden rounded-3xl ${
        dark
          ? "bg-[#0d3897] text-white/70"
          : "border border-stone-200 bg-white text-stone-500"
      }`}
      onPointerEnter={(e) => {
        pointer.current = { x: e.clientX, y: e.clientY };
        pen.current?.stop();
        void pen.current?.moveTo(here, { duration: 260 });
      }}
      onPointerMove={(e) => {
        pointer.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerDown={() => void pen.current?.click(here)}
      onPointerLeave={() => {
        pen.current?.stop();
        void pen.current?.hide();
      }}
    >
      <p className="p-6 text-sm">
        Move your pointer here, fast and slow. Click to tap.
      </p>
    </div>
  );
}

export function Playground() {
  return (
    <main className="mx-auto max-w-6xl px-4 pt-32 pb-24">
      <h1 className="text-3xl font-medium tracking-tight">
        The Master agent&apos;s feather pen
      </h1>
      <p className="mt-2 text-stone-600">
        One drawing, two jobs: a large piece for the landing page, and a cursor
        that shows the Master agent at work. All of it lives in
        <code className="mx-1 rounded bg-stone-100 px-1.5 py-0.5 text-sm">
          master-cursor/
        </code>
        for the app to use.
      </p>

      <h2 className="mt-10 text-lg font-medium">
        Thinking and working: the ink drops
      </h2>
      <p className="mt-1 text-sm text-stone-600">
        Four drops of ink show what the agent is doing, each activity with its
        own movement, and they flow from one to the next. With the pen they make
        the agent&apos;s small status pill.
      </p>
      <section id="thinking" className="mt-3">
        <ThinkingDemo />
      </section>

      <h2 className="mt-10 text-lg font-medium">
        Version 3: version 1, plus the feather&apos;s lean
      </h2>
      <p className="mt-1 text-sm text-stone-600">
        The same plain glide, but the feather leans back from each move and
        settles when it stops. It rocks in place while it writes, with no ink,
        and a click is a ring.
      </p>
      <section id="work-v3" className="mt-3">
        <SimpleDemo Cursor={QuillCursorV3} />
      </section>

      <h2 className="mt-10 text-lg font-medium">
        Version 2: it leans, writes in strokes and leaves ink
      </h2>
      <p className="mt-1 text-sm text-stone-600">
        The feather swings behind each move and settles. The pen fills real
        fields and says what it is doing.
      </p>
      <section id="work" className="mt-3">
        <AgentAtWork />
      </section>

      <h2 className="mt-10 text-lg font-medium">
        Version 1: a plain glide, a rock and a ring
      </h2>
      <p className="mt-1 text-sm text-stone-600">
        The pen keeps one angle as it moves. It rocks in place while it writes,
        and a click is a ring.
      </p>
      <section id="work-v1" className="mt-3">
        <SimpleDemo Cursor={QuillCursorV1} />
      </section>

      <h2 className="mt-10 text-lg font-medium">Try it as your pointer</h2>
      <section id="try" className="mt-3 grid gap-4 md:grid-cols-2">
        <TryIt />
        <TryIt dark />
      </section>

      <h2 className="mt-10 text-lg font-medium">Large</h2>
      <section id="big" className="mt-3 grid gap-4 md:grid-cols-2">
        <div className="flex min-w-0 items-center justify-center rounded-3xl border border-stone-200 bg-white p-8">
          <Quill size={420} shine title="Feather pen" />
        </div>
        <div className="flex min-w-0 items-center justify-center rounded-3xl bg-[#0d3897] p-8">
          <Quill size={420} shine />
        </div>
      </section>

      <h2 className="mt-10 text-lg font-medium">Cursor sizes</h2>
      <section id="small" className="mt-3 grid gap-4 md:grid-cols-2">
        <div className="flex flex-wrap items-end justify-center gap-6 rounded-3xl border border-stone-200 bg-white p-8 sm:gap-10">
          {SIZES.map((size) => (
            <Quill key={size} size={size} />
          ))}
        </div>
        <div className="flex flex-wrap items-end justify-center gap-6 rounded-3xl bg-[#0d3897] p-8 sm:gap-10">
          {SIZES.map((size) => (
            <Quill key={size} size={size} />
          ))}
        </div>
      </section>
    </main>
  );
}
