"use client";

import { useState, useRef } from "react";

import { NewsletterForm } from "./NewsletterForm";
import { AnimatedGridPattern } from "./ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
const thumbSize = 14;
export function CustomRangeSlider({
  min,
  max,
  value,
  onChange,
}: {
  min: number;
  max: number;
  value: number;
  onChange: (val: number) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (clientX: number) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    let newPercentage = (clientX - rect.left) / rect.width;
    newPercentage = Math.max(0, Math.min(1, newPercentage));
    const newValue = Math.round(min + newPercentage * (max - min));
    onChange(newValue);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    handleMove(e.clientX - thumbSize / 2);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDragging(false);
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const percentage = Math.max(0, Math.min(1, (value - min) / (max - min)));

  return (
    <div
      className="relative mt-[15px] mb-[5px] flex w-full cursor-pointer touch-none items-center"
      style={{ height: "20px" }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      ref={trackRef}
    >
      {/* Track empty */}
      <div className="pointer-events-none relative mx-[4px] h-[4px] w-full overflow-hidden rounded-full bg-[#122B7E]">
        {/* Track filled */}
        <div
          className="pointer-events-none absolute top-0 left-0 h-full rounded-full bg-[#40A9FF]"
          style={{ width: `${percentage * 100}%` }}
        />
      </div>
      {/* Thumb */}
      <div
        className="pointer-events-none absolute top-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-blue-600 shadow"
        style={{
          left: `calc(${percentage * 100}% + ${8 - percentage * 16}px)`,
          translate: "-50% -50%",
          width: thumbSize,
          height: thumbSize,
        }}
      />
    </div>
  );
}

function CalculatorSlider({
  label,
  prefix = "",
  min,
  max,
  value,
  onChange,
  className,
}: {
  label: string;
  prefix?: string;
  min: number;
  max: number;
  value: number | string;
  onChange: (val: number | string) => void;
  className?: string;
}) {
  return (
    <div className={cn("relative flex flex-col", className)}>
      <label className="mb-[10px] text-[14px] font-medium text-white opacity-90">
        {label}
      </label>

      <div className="relative flex h-12 w-full items-center rounded-[8px] border border-white/20 bg-stone-100/10 px-[12px]">
        <span className="mr-1 text-[16px] text-white">{prefix}</span>
        <input
          type="number"
          value={value}
          max={max}
          min={min}
          onChange={(e) => {
            const raw = e.target.value;
            if (raw === "") {
              onChange("");
              return;
            }
            const val = Number(raw);
            if (val > max) onChange(max);
            else if (val < min) onChange(min);
            else onChange(val);
          }}
          className="h-full w-24 [appearance:textfield] bg-transparent text-[16px] font-medium text-white outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
      </div>

      <CustomRangeSlider
        min={min}
        max={max}
        value={Number(value) || 0}
        onChange={onChange}
      />
    </div>
  );
}

export function CTA() {
  const [hours, setHours] = useState<number | string>(40);
  const [rate, setRate] = useState<number | string>(25);

  // Calculate monthly savings: (Hours per week * Hourly rate * 4) - $1000 AI agent cost
  const savings = Number(hours || 0) * Number(rate || 0);
  const savingsStr = savings.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });

  return (
    <section className="relative flex min-h-dvh w-full items-center overflow-hidden bg-gray-50 py-20 font-sans lg:h-dvh lg:py-0">
      <AnimatedGridPattern
        numSquares={30}
        maxOpacity={0.05}
        duration={1.5}
        repeatDelay={1}
        className={cn(
          "mask-[radial-gradient(55vw_circle_at_center,white,transparent)]",
          "inset-x-0 inset-y-[-30%] h-[200%] skew-y-0 opacity-60",
        )}
      />

      <div className="page-width relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-between gap-[40px] lg:flex-row">
        {/* Left Side Details */}
        <div className="flex flex-1 flex-col justify-center gap-6 lg:gap-10">
          <div className="space-y-4 text-center lg:text-left">
            <h2 className="max-w-xl text-5xl leading-[1.1] font-medium tracking-tighter whitespace-pre-line text-[#000000] md:text-5xl lg:max-w-2xl lg:text-[3.5rem] xl:text-7xl">
              Stop paying for calls you could automate.
            </h2>
            <p className="max-w-md text-xl font-normal whitespace-pre-line text-[#666666] max-lg:mx-auto max-lg:text-center lg:max-w-xl lg:text-2xl">
              See how much your business saves by switching to an AI phone
              agents.
            </p>
          </div>
          <NewsletterForm />
        </div>

        {/* Right Calculator Panel */}
        <div className="w-full max-w-[450px] shrink-0 rounded-[16px] bg-[#1937A0] p-[24px] shadow-md md:p-[30px] lg:max-w-[400px] lg:p-[30px] xl:max-w-[450px] xl:p-[34px]">
          <h3 className="mb-[20px] text-[24px] font-medium text-[#FFFFFF] xl:text-[26px]">
            How much will you save?
          </h3>

          <div className="flex flex-col gap-[20px]">
            <CalculatorSlider
              label="Hours on phone per week"
              min={15}
              max={400}
              value={hours}
              onChange={setHours}
            />
            <CalculatorSlider
              label="Hourly rate of staff"
              prefix="$"
              min={10}
              max={150}
              value={rate}
              onChange={setRate}
            />
          </div>

          <div className="mt-[20px] flex flex-col items-center gap-1 rounded-[12px] p-[25px] text-center">
            <div className="text-base font-normal text-[#FFFFFF]">
              Your estimated monthly savings:
            </div>
            <div className="flex flex-nowrap items-baseline gap-1 text-[48px] leading-tight font-bold text-[#FFFFFF]">
              {savingsStr}
              <span className="text-[20px] font-medium whitespace-nowrap opacity-80">
                / month
              </span>
            </div>
            <div className="text-[14px] font-normal text-[#FFFFFF] opacity-80">
              Based on replacing manual calling costs
              <br />
              with one AI agent at $1,000/month.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
