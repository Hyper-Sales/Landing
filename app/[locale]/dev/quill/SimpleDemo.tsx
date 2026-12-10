"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";

import type { QuillCursorProps } from "@/master-cursor/v1/QuillCursor";

const NAME = "Dana, front desk";
const JOB = "Answer calls, book visits and take messages.";
const STEPS = ["Greeting", "Ask the reason", "Book a visit"];

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

type Pen = {
  x: number;
  y: number;
  writing: boolean;
  click: number;
  duration: number;
  labelSide: "right" | "left";
};

/**
 * Versions 1 and 3 at work: the same scene as the new pen's, with the page
 * working out where the nib goes. Both take the same props, so one demo
 * plays either.
 */
export function SimpleDemo({
  Cursor,
}: {
  Cursor: ComponentType<QuillCursorProps>;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const nameField = useRef<HTMLDivElement>(null);
  const nameText = useRef<HTMLSpanElement>(null);
  const jobField = useRef<HTMLDivElement>(null);
  const jobText = useRef<HTMLSpanElement>(null);
  const build = useRef<HTMLDivElement>(null);
  const publish = useRef<HTMLDivElement>(null);

  const [pen, setPen] = useState<Pen>({
    x: 60,
    y: 380,
    writing: false,
    click: 0,
    duration: 650,
    labelSide: "right",
  });
  const [name, setName] = useState("");
  const [job, setJob] = useState("");
  const [steps, setSteps] = useState(0);
  const [live, setLive] = useState(false);

  useEffect(() => {
    let alive = true;
    /** A spot inside an element, in the stage's own pixels. */
    const spot = (el: HTMLElement | null, fx: number, fy: number) => {
      const box = stage.current?.getBoundingClientRect();
      const r = el?.getBoundingClientRect();
      if (!box || !r) return { x: 0, y: 0 };
      return {
        x: r.left - box.left + r.width * fx,
        y: r.top - box.top + r.height * fy,
      };
    };
    const glide = async (
      el: HTMLElement | null,
      fx: number,
      fy: number,
      labelSide: Pen["labelSide"] = "right",
    ) => {
      setPen((p) => ({
        ...p,
        ...spot(el, fx, fy),
        writing: false,
        duration: 650,
        labelSide,
      }));
      await wait(820);
    };
    const write = async (
      text: string,
      set: (value: string) => void,
      el: React.RefObject<HTMLSpanElement | null>,
    ) => {
      setPen((p) => ({ ...p, writing: true, duration: 90 }));
      for (let i = 1; i <= text.length && alive; i++) {
        set(text.slice(0, i));
        await wait(48);
        // The nib rides the end of the last line written.
        const rects = el.current?.getClientRects();
        const last = rects?.[rects.length - 1];
        const box = stage.current?.getBoundingClientRect();
        if (last && box) {
          setPen((p) => ({
            ...p,
            x: last.right - box.left + 1,
            y: last.bottom - box.top - 3,
          }));
        }
      }
      setPen((p) => ({ ...p, writing: false }));
      await wait(380);
    };
    const press = async () => {
      setPen((p) => ({ ...p, click: p.click + 1 }));
      await wait(420);
    };

    (async () => {
      await wait(600);
      while (alive) {
        setName("");
        setJob("");
        setSteps(0);
        setLive(false);
        await glide(nameField.current, 0.06, 0.62);
        if (!alive) return;
        await write(NAME, setName, nameText);
        await glide(jobField.current, 0.045, 0.34);
        if (!alive) return;
        await write(JOB, setJob, jobText);
        await glide(build.current, 0.5, 0.55);
        if (!alive) return;
        await press();
        for (let i = 1; i <= STEPS.length && alive; i++) {
          setSteps(i);
          await wait(420);
        }
        await glide(publish.current, 0.5, 0.55, "left");
        if (!alive) return;
        await press();
        setLive(true);
        await wait(2600);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const field =
    "rounded-xl border border-stone-200 bg-white px-3.5 text-[15px] text-stone-900";
  return (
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
        <div
          ref={nameField}
          className={`${field} mt-1.5 flex h-11 items-center`}
        >
          <span ref={nameText}>{name}</span>
        </div>
        <p className="mt-4 text-sm text-stone-600">What should it do?</p>
        <div
          ref={jobField}
          className={`${field} mt-1.5 h-24 py-2.5 leading-snug`}
        >
          <span ref={jobText}>{job}</span>
        </div>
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

      <Cursor {...pen} label="Master agent" />
    </div>
  );
}
