"use client";

import { useState, useRef } from "react";
import { WaitlistForm } from "./WaitlistForm";
import { cn } from "@/lib/utils";
import { AnimatedGridPattern } from "./ui/animated-grid-pattern";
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
      className="relative w-full cursor-pointer flex items-center mt-[15px] mb-[5px] touch-none"
      style={{ height: "20px" }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      ref={trackRef}
    >
      {/* Track empty */}
      <div className="w-full h-[4px] bg-[#122B7E] rounded-full mx-[4px] relative overflow-hidden pointer-events-none">
        {/* Track filled */}
        <div
          className="absolute top-0 left-0 h-full bg-[#40A9FF] rounded-full pointer-events-none"
          style={{ width: `${percentage * 100}%` }}
        />
      </div>
      {/* Thumb */}
      <div
        className="absolute top-1/2 -translate-y-1/2  bg-blue-600 border border-white/30 rounded-full pointer-events-none shadow"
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
    <div className={cn("flex flex-col relative", className)}>
      <label className="text-white text-[14px] mb-[10px] font-medium opacity-90">
        {label}
      </label>

      <div className="relative w-full bg-stone-100/10 border border-white/20 rounded-[8px] h-12 flex items-center px-[12px]">
        <span className="text-white text-[16px] mr-1">{prefix}</span>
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
          className="bg-transparent text-white text-[16px] font-medium outline-none w-24 h-full [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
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
    <section className="relative min-h-dvh lg:h-dvh flex items-center py-20 lg:py-0 bg-gray-50 overflow-hidden w-full font-sans">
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

      <div className="page-width relative z-10 mx-auto max-w-6xl flex flex-col lg:flex-row items-center justify-between gap-[40px]">
        {/* Left Side Details */}
        <div className="flex-1 flex flex-col gap-6 lg:gap-10 justify-center">
          <div className="space-y-4 text-center lg:text-left">
            <h2 className="text-[#000000] text-5xl md:text-5xl lg:text-[3.5rem] xl:text-7xl font-medium leading-[1.1] tracking-tighter whitespace-pre-line max-w-xl lg:max-w-2xl">
              Stop paying for calls you could automate.
            </h2>
            <p className="text-[#666666] text-xl lg:text-2xl font-normal whitespace-pre-line max-w-md lg:max-w-xl max-lg:text-center max-lg:mx-auto">
              See how much your business saves by switching to an AI phone
              agents.
            </p>
          </div>
          <WaitlistForm />
        </div>

        {/* Right Calculator Panel */}
        <div className="w-full max-w-[450px] lg:max-w-[400px] xl:max-w-[450px] bg-[#1937A0] rounded-[16px] p-[24px] md:p-[30px] lg:p-[30px] xl:p-[34px] shadow-md shrink-0">
          <h3 className="text-[#FFFFFF] text-[24px] xl:text-[26px] font-medium mb-[20px]">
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

          <div className=" rounded-[12px] p-[25px] mt-[20px] text-center flex flex-col gap-1 items-center">
            <div className="text-[#FFFFFF] text-base font-normal">
              Your estimated monthly savings:
            </div>
            <div className="text-[#FFFFFF] text-[48px] font-bold leading-tight">
              {savingsStr}{" "}
              <span className="text-[20px] font-medium opacity-80">
                / month
              </span>
            </div>
            <div className="text-[#FFFFFF] text-[14px] font-normal opacity-80">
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
