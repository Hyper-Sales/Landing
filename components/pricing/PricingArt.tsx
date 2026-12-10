// The drawings on /pricing's "How pricing works" cards. Swan's page has a
// flat picture on each card; these are Hyper's own, in its blues, drawn
// from numbers so they stay sharp at any size.

const ART = "block h-auto w-full max-w-[340px]";

const MONTHS = [0, 118, 236];

/** Three months of minutes: what goes unused stacks onto the next month. */
export function RolloverArt() {
  return (
    <svg viewBox="0 0 340 140" direction="ltr" aria-hidden className={ART}>
      {MONTHS.map((x, month) => (
        <g key={x}>
          <rect x={x} y={72} width={104} height={68} rx={5} fill="#e4e9f4" />
          {month > 0 && (
            // The last stack is as tall as the plan itself: twice the plan.
            <rect
              x={x}
              y={70 - 34 * month}
              width={104}
              height={34 * month}
              rx={5}
              fill="#1447e6"
            />
          )}
        </g>
      ))}
    </svg>
  );
}

const TEAM = [
  { x: 34, fill: "#0b1033" },
  { x: 104, fill: "#1447e6" },
  { x: 174, fill: "#fff" },
  { x: 244, fill: "#0d3897" },
];

/** A team, with room for one more: seats are free. */
export function SeatsArt() {
  return (
    <svg viewBox="0 0 340 140" direction="ltr" aria-hidden className={ART}>
      {TEAM.map(({ x, fill }) => (
        <g key={x} fill={fill}>
          <circle cx={x} cy={44} r={18} />
          <path d={`M${x - 32} 140V110a32 32 0 0 1 64 0V140Z`} />
        </g>
      ))}
      <g fill="none" stroke="#0b1033" strokeWidth={2.5} strokeLinecap="round">
        <circle cx={310} cy={110} r={27} strokeDasharray="5 7" />
        <path d="M310 99V121M299 110H321" />
      </g>
    </svg>
  );
}

const DAYS = Array.from({ length: 7 }, (_, day) => day * 42);

/** Seven free days, then the first bill (the dashed eighth day). */
export function TrialArt() {
  return (
    <svg viewBox="0 0 340 140" direction="ltr" aria-hidden className={ART}>
      {DAYS.map((x, day) => (
        <rect
          key={x}
          x={x}
          y={140 - 40 - day * 8}
          width={34}
          height={40 + day * 8}
          rx={5}
          fill="#fff"
          fillOpacity={0.55 + day * 0.075}
        />
      ))}
      <rect
        x={295}
        y={41.25}
        width={32.5}
        height={97.5}
        rx={5}
        fill="none"
        stroke="#fff"
        strokeWidth={2.5}
        strokeDasharray="5 7"
      />
    </svg>
  );
}
