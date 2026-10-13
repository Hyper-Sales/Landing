"use client";

import {
  CalendarDays,
  Globe,
  HandshakeIcon,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useTranslations } from "next-intl";

import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";

import type React from "react";

// ─────────────────────────────────────────────
// PATH DATA — defined once, used in both the
// static <path> lines AND the animated dots.
// Change a path here and it updates everywhere.
// ─────────────────────────────────────────────
const INBOUND_PATHS = [
  "M 230 270 C 230 630 500 570 500 940",
  "M 430 270 C 430 630 500 570 500 940",
  "M 630 270 C 630 630 500 570 500 940",
  "M 830 270 C 830 630 500 570 500 940",
];

const OUTBOUND_PATHS = [
  "M 500 1120 L 500 1195 Q 500 1215 480 1215 L 265 1215 Q 245 1215 245 1235 L 245 1330",
  "M 500 1120 L 500 1195 Q 500 1215 520 1215 L 735 1215 Q 755 1215 755 1235 L 755 1330",
  "M 500 1120 L 500 1560",
];

// ─────────────────────────────────────────────
// AnimatedDot
// A circle that travels along a path and fades
// in/out. All the repetitive animate boilerplate
// lives here — callers just pass the variables.
// ─────────────────────────────────────────────
const AnimatedDot = ({
  r,
  dur,
  begin,
  path,
  isActive,
}: {
  r: number;
  dur: number;
  begin: number;
  path: string;
  isActive: boolean;
}) => {
  const durStr = `${dur}s`;
  const beginStr = `${begin}s`;
  return (
    <circle r={r} opacity={0}>
      <animateMotion
        dur={durStr}
        begin={isActive ? beginStr : "indefinite"}
        repeatCount="indefinite"
        path={path}
      />
      <animate
        attributeName="opacity"
        values="0;1;1;0"
        keyTimes="0;0.05;0.95;1"
        dur={durStr}
        begin={isActive ? beginStr : "indefinite"}
        repeatCount="indefinite"
      />
    </circle>
  );
};

// ─────────────────────────────────────────────
// SourceBox
// The repeated pattern of: gray-box background
// + an icon centered at (55, 55).
// Children are whatever icon goes inside.
// ─────────────────────────────────────────────
const SourceBox = ({
  x,
  y,
  children,
}: {
  x: number;
  y: number;
  children: React.ReactNode;
}) => (
  <g transform={`translate(${x}, ${y})`}>
    <use href="#gray-box" />
    {children}
  </g>
);

// ─────────────────────────────────────────────
// OutputCard
// Modern layout with scaled up, colored icons
// and no background badge.
// ─────────────────────────────────────────────
const OutputCard = ({
  x,
  y,
  icon,
  title,
}: {
  x: number;
  y: number;
  icon: React.ReactNode;
  title: string;
}) => (
  <g transform={`translate(${x}, ${y})`}>
    {/* Card background */}
    <rect
      x={0}
      y={0}
      width={270}
      height={150}
      rx={18}
      fill="#ffffff"
      stroke="#e6e8eb"
      strokeWidth={2}
      filter="url(#box-shadow)"
    />

    {/* Icon + text grouped and centered together in the card */}
    <g transform="translate(135, 78)">
      <g transform="translate(0, -23) scale(1.8)">{icon}</g>
      <text
        x={0}
        y={31}
        fontFamily="inter"
        fontSize={32}
        fontWeight={500}
        letterSpacing="-0.03em"
        fill="#1a1a1a"
        textAnchor="middle"
        dominantBaseline="middle"
      >
        {title}
      </text>
    </g>
  </g>
);

export const LeadGetterSvg = (props: React.SVGProps<SVGSVGElement>) => {
  const t = useTranslations("Home.features.diagrams");
  const [ref, isIntersecting] = useIntersectionObserver({
    threshold: 0.2,
    rootMargin: "0px",
  });

  return (
    <svg
      // A drawing: the same layout, and labels anchored the same way, in
      // every language.
      direction="ltr"
      ref={ref as React.RefObject<SVGSVGElement>}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1000 1650"
      width="100%"
      height="100%"
      role="img"
      {...props}
    >
      <title>{t("leadGetter")}</title>
      {/* ── Reusable definitions ── */}
      <defs>
        <filter id="box-shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow
            dx={0}
            dy={8}
            stdDeviation={12}
            floodColor="#000"
            floodOpacity={0.05}
          />
        </filter>

        <filter id="blue-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation={30} result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>

        <linearGradient id="app-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4a8bfa" />
          <stop offset="100%" stopColor="#145ae6" />
        </linearGradient>

        {/* The gray box is defined once here and stamped with <use> */}
        <g id="gray-box">
          <rect
            x={0}
            y={0}
            width={130}
            height={130}
            rx={24}
            fill="#f4f5f7"
            stroke="#e6e8eb"
            strokeWidth={2}
            filter="url(#box-shadow)"
          />
        </g>
      </defs>

      {/* ── Connecting lines (static) ── */}
      <g fill="none" stroke="#e0e2e5" strokeWidth={4} strokeLinecap="round">
        {INBOUND_PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
        {OUTBOUND_PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>

      {/* ── Animated dots — inbound ── */}
      <g fill="#4a8bfa">
        <AnimatedDot
          r={4}
          dur={3.0}
          begin={0.0}
          path={INBOUND_PATHS[0]}
          isActive={isIntersecting}
        />
        <AnimatedDot
          r={3}
          dur={3.0}
          begin={1.0}
          path={INBOUND_PATHS[0]}
          isActive={isIntersecting}
        />
        <AnimatedDot
          r={3.5}
          dur={3.0}
          begin={0.5}
          path={INBOUND_PATHS[1]}
          isActive={isIntersecting}
        />
        <AnimatedDot
          r={4.5}
          dur={3.0}
          begin={1.4}
          path={INBOUND_PATHS[1]}
          isActive={isIntersecting}
        />
        <AnimatedDot
          r={3}
          dur={3.0}
          begin={1.2}
          path={INBOUND_PATHS[2]}
          isActive={isIntersecting}
        />
        <AnimatedDot
          r={3}
          dur={3.0}
          begin={1.2}
          path={INBOUND_PATHS[3]}
          isActive={isIntersecting}
        />
      </g>

      {/* ── Animated dots — outbound ── */}
      <g fill="#4a8bfa">
        <AnimatedDot
          r={3.5}
          dur={3.0}
          begin={0.3}
          path={OUTBOUND_PATHS[0]}
          isActive={isIntersecting}
        />
        <AnimatedDot
          r={4.5}
          dur={3.0}
          begin={1.1}
          path={OUTBOUND_PATHS[1]}
          isActive={isIntersecting}
        />
        <AnimatedDot
          r={3}
          dur={3.0}
          begin={0.8}
          path={OUTBOUND_PATHS[2]}
          isActive={isIntersecting}
        />
        <AnimatedDot
          r={4}
          dur={3.0}
          begin={0.8}
          path={OUTBOUND_PATHS[2]}
          isActive={isIntersecting}
        />
        <AnimatedDot
          r={3.5}
          dur={3.0}
          begin={0.8}
          path={OUTBOUND_PATHS[2]}
          isActive={isIntersecting}
        />
      </g>

      {/* ── Source icon boxes ── */}
      <SourceBox x={165} y={140}>
        <Mail
          x={35}
          y={35}
          width={55}
          height={55}
          stroke="#1a1a1a"
          strokeWidth={2.5}
        />
      </SourceBox>

      <SourceBox x={365} y={140}>
        <Phone
          x={35}
          y={35}
          width={55}
          height={55}
          stroke="#1a1a1a"
          fill="#1a1a1a"
          strokeWidth={2.5}
        />
      </SourceBox>

      <SourceBox x={565} y={140}>
        <g transform="translate(65, 65) scale(3)">
          <path
            d="M16.6,14c-0.2-0.1-1.5-0.7-1.7-0.8c-0.2-0.1-0.4-0.1-0.6,0.1c-0.2,0.2-0.6,0.8-0.8,1c-0.1,0.2-0.3,0.2-0.5,0.1c-0.7-0.3-1.4-0.7-2-1.2c-0.5-0.5-1-1.1-1.4-1.7c-0.1-0.2,0-0.4,0.1-0.5c0.1-0.1,0.2-0.3,0.4-0.4c0.1-0.1,0.2-0.3,0.2-0.4c0.1-0.1,0.1-0.3,0-0.4c-0.1-0.1-0.6-1.3-0.8-1.8C9.4,7.3,9.2,7.3,9,7.3c-0.1,0-0.3,0-0.5,0C8.3,7.3,8,7.5,7.9,7.6C7.3,8.2,7,8.9,7,9.7c0.1,0.9,0.4,1.8,1,2.6c1.1,1.6,2.5,2.9,4.2,3.7c0.5,0.2,0.9,0.4,1.4,0.5c0.5,0.2,1,0.2,1.6,0.1c0.7-0.1,1.3-0.6,1.7-1.2c0.2-0.4,0.2-0.8,0.1-1.2C17,14.2,16.8,14.1,16.6,14 M19.1,4.9C15.2,1,8.9,1,5,4.9c-3.2,3.2-3.8,8.1-1.6,12L2,22l5.3-1.4c1.5,0.8,3.1,1.2,4.7,1.2h0c5.5,0,9.9-4.4,9.9-9.9C22,9.3,20.9,6.8,19.1,4.9 M16.4,18.9c-1.3,0.8-2.8,1.3-4.4,1.3h0c-1.5,0-2.9-0.4-4.2-1.1l-0.3-0.2l-3.1,0.8l0.8-3l-0.2-0.3C2.6,12.4,3.8,7.4,7.7,4.9S16.6,3.7,19,7.5C21.4,11.4,20.3,16.5,16.4,18.9"
            fill="#1a1a1a"
            strokeWidth={2.5}
            transform="translate(-12, -12)"
          />
        </g>
      </SourceBox>

      <SourceBox x={765} y={140}>
        <Globe
          x={35}
          y={35}
          width={55}
          height={55}
          stroke="#1a1a1a"
          strokeWidth={2.5}
        />
      </SourceBox>

      {/* ── Center hub ── */}
      <g transform="translate(410, 940)">
        <rect x={0} y={0} width={180} height={180} rx={40} fill="#262262" />
        <image
          href="/images/logos/logo.svg"
          x={20}
          y={20}
          width={140}
          height={140}
        />
      </g>

      {/* ── Output cards (Colors strictly hardcoded into elements) ── */}
      <OutputCard
        x={60}
        y={1300}
        title={t("support")}
        icon={
          <foreignObject x={-15} y={-14} width={28} height={28}>
            <MessageCircle size={28} color="#3b82f6" strokeWidth={2} />
          </foreignObject>
        }
      />

      <OutputCard
        x={650}
        y={1300}
        title={t("bookMeeting")}
        icon={
          <foreignObject x={-15} y={-14} width={28} height={28}>
            <CalendarDays size={28} color="#22c55e" strokeWidth={2} />
          </foreignObject>
        }
      />

      <OutputCard
        x={360}
        y={1460}
        title={t("sales")}
        icon={
          <foreignObject x={-15} y={-14} width={28} height={28}>
            <HandshakeIcon size={28} color="#f59e0b" strokeWidth={2} />
          </foreignObject>
        }
      />
    </svg>
  );
};
