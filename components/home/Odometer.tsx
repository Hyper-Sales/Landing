import { cn } from "@/lib/utils";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

// The digits fade from white to a light Hyper blue, left to right.
const FROM = [255, 255, 255];
const TO = [156, 196, 255];
const mix = (t: number) =>
  `rgb(${FROM.map((from, i) => Math.round(from + (TO[i] - from) * t)).join(",")})`;

/**
 * A number whose digits roll up like an odometer, after the counter on
 * zapier.com/ai: each digit is a column of 0–9 that slides to its value.
 * Columns are keyed from the right, so a new leading digit slides in
 * without moving the others. `minDigits` pads with zeros, so a count
 * rolling up from 0 has every column in place to roll. Screen readers get
 * the plain number.
 */
export function Odometer({
  value,
  minDigits = 1,
  duration = 700,
  plain = false,
  className,
}: {
  value: number;
  minDigits?: number;
  /** How long a digit takes to roll, in ms. */
  duration?: number;
  /** Digits in the text's own colour, without the fade to blue. */
  plain?: boolean;
  className?: string;
}) {
  const text = String(Math.max(0, Math.floor(value)))
    .padStart(minDigits, "0")
    .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const chars = [...text];
  const digitCount = chars.filter((char) => /\d/.test(char)).length;
  let digitIndex = 0;

  return (
    // Digits stay in reading order on right-to-left pages too.
    <span dir="ltr" className={cn("inline-flex tabular-nums", className)}>
      <span className="sr-only">{value.toLocaleString("en-US")}</span>
      <span aria-hidden className="inline-flex">
        {chars.map((char, i) => {
          const key = chars.length - i;
          if (!/\d/.test(char)) {
            return (
              <span key={`sep-${key}`} className="leading-[1.1]">
                {char}
              </span>
            );
          }
          const t = digitCount > 1 ? digitIndex / (digitCount - 1) : 0;
          digitIndex += 1;
          return (
            <span
              key={`digit-${key}`}
              className="relative inline-block h-[1.1em] overflow-hidden leading-[1.1]"
              style={plain ? undefined : { color: mix(t) }}
            >
              <span
                className="flex flex-col transition-transform ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                style={{
                  transform: `translateY(-${Number(char) * 10}%)`,
                  transitionDuration: `${duration}ms`,
                }}
              >
                {DIGITS.map((digit) => (
                  <span key={digit} className="h-[1.1em]">
                    {digit}
                  </span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
