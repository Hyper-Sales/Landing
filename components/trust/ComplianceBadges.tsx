import { cn } from "@/lib/utils";

import type { ReactNode } from "react";
import type { ComplianceId, ComplianceItem } from "@/lib/compliance";

/**
 * The compliance badges on /trust, after harmony.io's grid of seals (owner's
 * ask, 2026-11-12): thin line seals with words around the ring, outlined
 * letters and outlined stars, in Hyper's blues. Hovering a card shows what
 * the standard is.
 *
 * Each seal is Hyper's own drawing, never a standards body's official seal,
 * and none says "certified": a badge that is not live is pale and tagged
 * "Coming soon", so the grid never reads as a claim to hold it (see
 * lib/compliance.ts).
 */

const C = 60; // the centre of the 120 × 120 drawing

const round = (n: number) => Number(n.toFixed(2));

/** A point on a circle around the centre; 0° is the top, going clockwise. */
function polar(degrees: number, r: number, cx = C, cy = C) {
  const a = (degrees * Math.PI) / 180;
  return `${round(cx + r * Math.sin(a))} ${round(cy - r * Math.cos(a))}`;
}

/** Solid ink, or only the outline of the shape when a width is given. */
const ink = (paint: string, outline?: number) =>
  outline
    ? { fill: "none", stroke: paint, strokeWidth: outline }
    : { fill: paint, stroke: "none" };

/** A five-pointed star's corners, for a polygon. */
function starPoints(cx: number, cy: number, r: number) {
  return Array.from({ length: 10 }, (_, i) => {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const radius = i % 2 === 0 ? r : r * 0.42;
    return `${round(cx + radius * Math.cos(angle))},${round(cy + radius * Math.sin(angle))}`;
  }).join(" ");
}

/** Twelve stars in a circle. */
function Stars({
  radius,
  size,
  paint,
  outline,
}: {
  radius: number;
  size: number;
  paint: string;
  outline?: number;
}) {
  return (
    <g {...ink(paint, outline)}>
      {Array.from({ length: 12 }, (_, i) => {
        const angle = -Math.PI / 2 + (i * Math.PI) / 6;
        return (
          <polygon
            key={i}
            points={starPoints(
              C + radius * Math.cos(angle),
              C + radius * Math.sin(angle),
              size,
            )}
          />
        );
      })}
    </g>
  );
}

/**
 * Words around a ring. On top they run clockwise with their heads out; at
 * the bottom they run the other way, heads in, so both read left to right.
 */
function ArcText({
  id,
  side,
  r,
  size,
  paint,
  weight = 500,
  spacing = 0.4,
  outline,
  children,
}: {
  /** Unique on the page: the words follow a path with this id. */
  id: string;
  side: "top" | "bottom";
  /** The radius of the words' baseline. */
  r: number;
  size: number;
  paint: string;
  weight?: number;
  spacing?: number;
  outline?: number;
  children: string;
}) {
  // A whole circle that starts opposite the words, so they centre on its
  // middle and can be any length.
  const d =
    side === "top"
      ? `M${C} ${C + r}A${r} ${r} 0 1 1 ${C} ${C - r}A${r} ${r} 0 1 1 ${C} ${C + r}`
      : `M${C} ${C - r}A${r} ${r} 0 1 0 ${C} ${C + r}A${r} ${r} 0 1 0 ${C} ${C - r}`;
  return (
    <>
      <defs>
        <path id={id} d={d} />
      </defs>
      <text
        fontSize={size}
        fontWeight={weight}
        letterSpacing={spacing}
        textAnchor="middle"
        {...ink(paint, outline)}
      >
        <textPath href={`#${id}`} startOffset="50%">
          {children}
        </textPath>
      </text>
    </>
  );
}

function Label({
  x = C,
  y,
  size,
  paint,
  weight = 700,
  spacing = 0.2,
  outline,
  italic,
  anchor = "middle",
  children,
}: {
  x?: number;
  y: number;
  size: number;
  paint: string;
  weight?: number;
  spacing?: number;
  outline?: number;
  italic?: boolean;
  anchor?: "start" | "middle";
  children: string;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      dominantBaseline="central"
      fontSize={size}
      fontWeight={weight}
      fontStyle={italic ? "italic" : undefined}
      letterSpacing={spacing}
      {...ink(paint, outline)}
    >
      {children}
    </text>
  );
}

/** A padlock `w` wide, its body's top edge at `y`. */
function Lock({
  x,
  y,
  w,
  paint,
}: {
  x: number;
  y: number;
  w: number;
  paint: string;
}) {
  const arm = w * 0.3;
  return (
    <>
      <path
        d={`M${round(x - arm)} ${y}v${round(-arm)}a${round(arm)} ${round(arm)} 0 0 1 ${round(arm * 2)} 0v${round(arm)}`}
      />
      <rect
        x={round(x - w / 2)}
        y={y}
        width={w}
        height={round(w * 0.78)}
        rx={round(w * 0.14)}
      />
      <circle
        cx={x}
        cy={round(y + w * 0.3)}
        r={round(w * 0.08)}
        fill={paint}
        stroke="none"
      />
      <path d={`M${x} ${round(y + w * 0.36)}v${round(w * 0.16)}`} />
    </>
  );
}

function Soc({
  paint,
  id,
  label,
  about,
}: {
  paint: string;
  id: string;
  label: string;
  about: string;
}) {
  return (
    <>
      <circle cx={C} cy={C} r={57} />
      <circle cx={C} cy={C} r={42} />
      {/* The ring is split where the upper words end and the lower ones start. */}
      <path
        d={`M${polar(113, 42)}L${polar(113, 57)}M${polar(-113, 42)}L${polar(-113, 57)}`}
      />
      <ArcText id={`${id}-top`} side="top" r={46.3} size={7.8} paint={paint}>
        System and Organization Controls
      </ArcText>
      <ArcText
        id={`${id}-bottom`}
        side="bottom"
        r={51.9}
        size={7.8}
        paint={paint}
      >
        {about}
      </ArcText>
      <Label y={54} size={24} paint={paint} weight={500} spacing={0.3}>
        {label}
      </Label>
      <path d="M35 69.5h50" strokeWidth={0.9} />
      <Label y={78} size={7.2} paint={paint} weight={600} spacing={2.4}>
        REPORT
      </Label>
    </>
  );
}

/** California's outline, placed beside the lock on the CCPA seal. */
const CALIFORNIA =
  "40.7,27 55.8,27 55.8,40.5 75.3,58.5 75.3,61.7 76.7,62.1 75.6,65.3 74.9,68.9 66.3,69.8 65.7,68 61.6,64.1 61.2,63 58.4,61.9 54,61 53.5,58.1 52.6,56.7 49,52.7 49,51.3 49.4,50.2 48.5,49.7 46.8,47.3 46.8,45.9 45,45 42.5,41 40,34.2 41.1,31.5";

/** HIPAA's winged staff stands on this line. */
const STAFF = 48;

/**
 * One wing of the staff, three feathers deep; `dir` is 1 for the right wing,
 * -1 for the left.
 */
function Wing({ dir }: { dir: 1 | -1 }) {
  const p = (u: number, v: number) =>
    `${round(STAFF + dir * u * 0.88)} ${round(46 + v * 0.88)}`;
  return (
    <>
      <path
        d={`M${p(2, 5)}C${p(6, -10)} ${p(20, -17)} ${p(32, -15)}C${p(36, -14.3)} ${p(39, -12.5)} ${p(41.5, -15.5)}C${p(40, -9)} ${p(36, -6.5)} ${p(32, -7)}C${p(33, -3.5)} ${p(30, -1.5)} ${p(26, -2)}C${p(27, 1)} ${p(23, 3.5)} ${p(19, 3)}C${p(19.5, 5.5)} ${p(15, 7)} ${p(11, 6)}C${p(8, 6.5)} ${p(4.5, 6)} ${p(2, 5)}Z`}
      />
      <path
        d={`M${p(9, -4)}C${p(16, -10)} ${p(25, -10.5)} ${p(32, -7)}M${p(7, 1)}C${p(13, -3.5)} ${p(20, -4)} ${p(26, -2)}M${p(6, 4.5)}C${p(10, 1.5)} ${p(15, 1.5)} ${p(19, 3)}`}
        strokeWidth={0.85}
      />
    </>
  );
}

/**
 * One of the two snakes, drawn as a ribbon: two lines that meet where it
 * crosses the staff. Its loops widen toward its head.
 */
function Snake({ dir }: { dir: 1 | -1 }) {
  const p = (u: number, y: number) => `${round(STAFF + dir * u)} ${y}`;
  return (
    <>
      <path
        d={`M${p(0, 104)}C${p(-6.5, 100.5)} ${p(-6.5, 95)} ${p(0, 92)}C${p(8, 88.5)} ${p(8, 82.5)} ${p(0, 79.5)}C${p(-10, 75.5)} ${p(-10, 69.5)} ${p(0, 66)}C${p(11.5, 62)} ${p(11.5, 56.5)} ${p(4.6, 55.2)}`}
      />
      <path
        d={`M${p(0, 104)}C${p(-3.9, 100.5)} ${p(-3.9, 95)} ${p(0, 92)}C${p(5.2, 88.5)} ${p(5.2, 82.5)} ${p(0, 79.5)}C${p(-7, 75.5)} ${p(-7, 69.5)} ${p(0, 66)}C${p(8.3, 62)} ${p(8.3, 57.8)} ${p(4.2, 57.4)}`}
        strokeWidth={0.9}
      />
      <circle cx={round(STAFF + dir * 3.1)} cy={56.2} r={2} />
    </>
  );
}

const SHIELD = [
  "M60 6 104 18V58C104 82 86 100 60 112 34 100 16 82 16 58V18Z",
  "M60 10.5 100 21.3V58C100 80 83.5 96.5 60 107.5 36.5 96.5 20 80 20 58V21.3Z",
  "M60 14 97 24V58C97 78 81.5 93.5 60 104 38.5 93.5 23 78 23 58V24Z",
];

const DRAWINGS: Record<ComplianceId, (paint: string) => ReactNode> = {
  gdpr: (paint) => (
    <>
      <circle cx={C} cy={C} r={57} />
      <Stars radius={44.5} size={6.3} paint={paint} outline={0.9} />
      <Lock x={C} y={46.5} w={24} paint={paint} />
      <Label y={79.5} size={16.5} paint={paint} spacing={1.2} outline={0.7}>
        GDPR
      </Label>
    </>
  ),
  soc1: (paint) => (
    <Soc paint={paint} id="soc1" label="SOC 1" about="Financial Reporting" />
  ),
  soc2: (paint) => (
    <Soc
      paint={paint}
      id="soc2"
      label="SOC 2"
      about="Trust Services Criteria"
    />
  ),
  iso27001: (paint) => (
    <>
      <circle cx={C} cy={C} r={57} />
      <circle cx={C} cy={C} r={41} />
      <ArcText
        id="iso-top"
        side="top"
        r={45.4}
        size={8.4}
        paint={paint}
        weight={700}
        spacing={0.5}
      >
        Information Security Management
      </ArcText>
      <ArcText
        id="iso-bottom"
        side="bottom"
        r={51.6}
        size={8.4}
        paint={paint}
        weight={700}
        spacing={0.5}
      >
        Standard
      </ArcText>
      {/* Half a globe above the letters. */}
      <path
        d="M41 50A19 19 0 0 1 79 50M50.5 50A9.5 19 0 0 1 69.5 50M60 31V50M43.6 40.5H76.4"
        strokeWidth={0.9}
      />
      <Label y={62.5} size={25} paint={paint} weight={800} outline={0.95}>
        ISO
      </Label>
      <Label y={82} size={11.5} paint={paint} spacing={0.6}>
        27001
      </Label>
    </>
  ),
  cyberEssentials: (paint) => (
    <>
      <path d="M14 108V52A46 46 0 0 1 106 52V108Z" />
      <path d="M18 104V52A42 42 0 0 1 102 52V104Z" />
      <Label y={34} size={14.5} paint={paint} spacing={0.6}>
        CYBER
      </Label>
      <Label y={49.5} size={11.3} paint={paint} spacing={0.4}>
        ESSENTIALS
      </Label>
      <path d="M36 68C43 67 50 74 54 84 63 70 78 60 96 56 80 68 66 84 58 100 54 90 46 78 36 68Z" />
    </>
  ),
  hipaa: (paint) => (
    <>
      {/* Half a ring behind the staff, open where the left wing crosses it. */}
      <path d="M48 18A44 44 0 0 0 14.3 33.7M11.7 37.1A44 44 0 0 0 48 106" />
      <polygon points={starPoints(STAFF, 26, 5.2)} strokeWidth={0.9} />
      <path d={`M${STAFF} 18v2.4M${STAFF} 32V106`} />
      <Wing dir={1} />
      <Wing dir={-1} />
      <Snake dir={1} />
      <Snake dir={-1} />
      <Label
        x={65.5}
        y={72}
        size={16}
        paint={paint}
        weight={400}
        spacing={0.6}
        anchor="start"
      >
        HIPAA
      </Label>
    </>
  ),
  csaStar: (paint) => (
    <>
      <circle cx={C} cy={C} r={57} />
      <circle cx={C} cy={C} r={41} />
      <ArcText
        id="star-top"
        side="top"
        r={45.8}
        size={6.3}
        paint={paint}
        spacing={0.45}
      >
        STAR LEVEL ONE: SELF-ASSESSMENT
      </ArcText>
      <ArcText
        id="star-bottom"
        side="bottom"
        r={50.5}
        size={6.3}
        paint={paint}
        spacing={0.45}
      >
        SECURITY TRUST ASSURANCE &amp; RISK
      </ArcText>
      <polygon points={starPoints(C, 37, 4.4)} fill={paint} stroke="none" />
      <Label
        y={55}
        size={22}
        paint={paint}
        weight={800}
        spacing={0.8}
        outline={0.95}
        italic
      >
        STAR
      </Label>
      <Label y={74} size={9.3} paint={paint} weight={600} spacing={0.9}>
        LEVEL ONE
      </Label>
    </>
  ),
  dpf: (paint) => (
    <>
      <rect x={5} y={5} width={110} height={110} />
      <rect x={13} y={13} width={94} height={94} />
      <rect x={21} y={21} width={78} height={78} />
      <polygon points="60,5 115,60 60,115 5,60" />
      <g fill={paint} stroke="none">
        <polygon points={starPoints(60, 17.5, 2.9)} />
        <polygon points={starPoints(102.5, 60, 2.9)} />
        <polygon points={starPoints(60, 102.5, 2.9)} />
        <polygon points={starPoints(17.5, 60, 2.9)} />
      </g>
      <Label y={61} size={30} paint={paint} weight={800} outline={1}>
        DPF
      </Label>
    </>
  ),
  ccpa: (paint) => (
    <>
      <circle cx={C} cy={C} r={57} />
      <circle cx={C} cy={C} r={42} />
      <ArcText
        id="ccpa-ring"
        side="top"
        r={45.7}
        size={9.6}
        paint={paint}
        weight={800}
        spacing={1}
        outline={0.6}
      >
        CALIFORNIA CONSUMER PRIVACY ACT
      </ArcText>
      <polygon points={CALIFORNIA} strokeWidth={1.3} />
      <Lock x={70.5} y={32.5} w={15} paint={paint} />
      <Label y={83} size={20} paint={paint} weight={800} outline={0.95}>
        CCPA
      </Label>
    </>
  ),
  nist80053: (paint) => (
    <>
      {SHIELD.map((d) => (
        <path key={d} d={d} />
      ))}
      <circle cx={C} cy={29} r={6} />
      <path d="M57 29.2l2.1 2.2 4-4.3" />
      <Label y={50} size={21} paint={paint} weight={800} outline={0.95}>
        NIST
      </Label>
      <Label y={63.5} size={4.6} paint={paint} weight={600}>
        National Institute of
      </Label>
      <Label y={69} size={4.6} paint={paint} weight={600}>
        Standards and Technology
      </Label>
      <Label y={80.5} size={8.6} paint={paint} spacing={0.3}>
        SP 800-53
      </Label>
    </>
  ),
  euAiAct: (paint) => (
    <>
      <rect x={5} y={5} width={110} height={110} rx={24} />
      <rect x={9.5} y={9.5} width={101} height={101} rx={20} />
      <Stars radius={39.5} size={5.1} paint={paint} outline={0.9} />
      <Label y={51} size={13.5} paint={paint} spacing={0.8}>
        EU
      </Label>
      <Label y={68} size={13.5} paint={paint} spacing={0.8}>
        AI ACT
      </Label>
    </>
  ),
  nistAiRmf: (paint) => (
    <>
      <circle cx={C} cy={C} r={57} />
      <circle cx={C} cy={C} r={53} />
      <circle cx={C} cy={C} r={46.5} />
      <Label y={51} size={27} paint={paint} weight={800} outline={1}>
        NIST
      </Label>
      <Label y={77} size={15.5} paint={paint} spacing={0.8}>
        AI RMF
      </Label>
    </>
  ),
};

/**
 * One seal. A live seal is drawn in the brand gradient; the others take the
 * text color of `className`.
 */
export function ComplianceBadge({
  id,
  live = false,
  className,
}: {
  id: ComplianceId;
  live?: boolean;
  className?: string;
}) {
  const gradient = `seal-${id}`;
  const paint = live ? `url(#${gradient})` : "currentColor";
  return (
    <svg
      aria-hidden
      viewBox="0 0 120 120"
      direction="ltr"
      className={className}
      fill="none"
      stroke={paint}
      strokeWidth={1.15}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {live && (
        <defs>
          <linearGradient
            id={gradient}
            gradientUnits="userSpaceOnUse"
            x1={10}
            y1={5}
            x2={110}
            y2={115}
          >
            <stop offset="0" stopColor="#2f9bff" />
            <stop offset="0.5" stopColor="#2563eb" />
            <stop offset="1" stopColor="#1a0d8a" />
          </linearGradient>
        </defs>
      )}
      {DRAWINGS[id](paint)}
    </svg>
  );
}

/**
 * The grid of badges, each with its name and whether it is live yet.
 * Hovering a card, or reaching it with the keyboard, shows what the standard
 * is in a small box above it.
 */
export function ComplianceGrid({
  items,
  labels,
  about,
}: {
  items: ComplianceItem[];
  labels: { live: string; soon: string };
  /** One line on what each standard is. */
  about: Record<ComplianceId, string>;
}) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6">
      {items.map((item) => {
        const live = item.status === "live";
        const tip = `compliance-about-${item.id}`;
        return (
          <li
            key={item.id}
            tabIndex={0}
            aria-describedby={tip}
            className={cn(
              "group relative flex flex-col items-center rounded-2xl border px-3 pt-5 pb-5 text-center transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#1447e6]/50",
              live
                ? "border-[#c5d5fb] bg-[linear-gradient(180deg,#f3f7ff_0%,#ffffff_100%)]"
                : "border-stone-200 bg-white hover:border-[#c5d5fb]",
            )}
          >
            <ComplianceBadge
              id={item.id}
              live={live}
              className={cn("size-[6.5rem]", !live && "text-[#93a8ee]")}
            />
            <p className="mt-4 text-sm font-medium tracking-tight text-black">
              {item.name}
            </p>
            <p
              className={cn(
                "mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
                live
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-stone-100 text-stone-600",
              )}
            >
              {live && (
                <span
                  aria-hidden
                  className="size-1.5 rounded-full bg-emerald-500"
                />
              )}
              {live ? labels.live : labels.soon}
            </p>

            {/* Never wider than the card plus the gap beside it, so it cannot
                push the page sideways on a phone. */}
            <span
              id={tip}
              role="tooltip"
              className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-max max-w-[calc(100%+1.25rem)] -translate-x-1/2 translate-y-1 rounded-lg bg-[#0b1033] px-3 py-2 text-xs leading-snug font-medium text-balance text-white opacity-0 shadow-lg transition duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-focus:translate-y-0 group-focus:opacity-100"
            >
              {about[item.id]}
              <span
                aria-hidden
                className="absolute top-full left-1/2 -mt-1 size-2 -translate-x-1/2 rotate-45 bg-[#0b1033]"
              />
            </span>
          </li>
        );
      })}
    </ul>
  );
}
