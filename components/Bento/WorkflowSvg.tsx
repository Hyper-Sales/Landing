import { Bot, Calendar, FileText, Mail, PhoneCall } from "lucide-react";
import { useTranslations } from "next-intl";

import type React from "react";

interface WorkflowCardProps {
  x: number;
  y: number;
  width?: number;
  height?: number;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}

const WorkflowCard = ({
  x,
  y,
  width = 220,
  height = 100,
  icon,
  title,
  subtitle,
}: WorkflowCardProps) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect
      width={width}
      height={height}
      rx={12}
      fill="#FFFFFF"
      stroke="#E2E8F0"
      strokeWidth={2}
    />
    <foreignObject x={20} y={36} width={30} height={30}>
      {icon}
    </foreignObject>
    <text
      x={62}
      y={49}
      fontFamily="inter"
      fontWeight={500}
      fontSize={22}
      fill="#1E293B"
      letterSpacing="-0.03em"
    >
      {title}
    </text>
    <text x={62} y={71} fontSize={18} fontWeight={500} fill="#94A3B8">
      {subtitle}
    </text>
  </g>
);

export function WorkflowSvg(props: React.SVGProps<SVGSVGElement>) {
  const t = useTranslations("Home.features.diagrams");
  return (
    <svg
      // A drawing: the same layout, and labels anchored the same way, in
      // every language.
      direction="ltr"
      viewBox="0 0 820 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      {...props}
    >
      <title>{t("workflow")}</title>
      <defs>
        <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx={0}
            dy={10}
            stdDeviation={18}
            floodColor="#0F172A"
            floodOpacity={0.07}
          />
        </filter>
        <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#22C55E" />
        </linearGradient>
      </defs>

      {/* Connection Lines */}
      <g strokeWidth={3} fill="none">
        <path
          d="M 260 115 C 330 115, 260 235, 310 235"
          stroke="url(#lineGrad)"
        />
        <path d="M 550 235 C 565 235, 565 240, 580 240" stroke="#CBD5E1" />
        <path d="M 430 290 C 430 330, 180 310, 180 350" stroke="#CBD5E1" />
        <path
          d="M 430 290 C 430 330, 460 310, 460 350"
          stroke="url(#lineGrad)"
        />
      </g>

      {/* Connection Nodes */}
      <g fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={3}>
        <circle cx={260} cy={115} r={6} stroke="url(#lineGrad)" />
        <circle cx={310} cy={235} r={6} stroke="url(#lineGrad)" />
        <circle cx={550} cy={235} r={6} />
        <circle cx={580} cy={240} r={6} />
        <circle cx={430} cy={290} r={6} stroke="url(#lineGrad)" />
        <circle cx={180} cy={350} r={6} />
        <circle cx={460} cy={350} r={6} stroke="url(#lineGrad)" />
      </g>

      <WorkflowCard
        x={20}
        y={60}
        width={240}
        height={110}
        icon={<PhoneCall size={32} color="#22C55E" strokeWidth={2} />}
        title="555-555-3211"
        subtitle={t("incomingCall")}
      />

      <WorkflowCard
        x={310}
        y={180}
        width={240}
        height={110}
        icon={<Bot size={32} color="#4F46E5" strokeWidth={2} />}
        title={t("aiAgent")}
        subtitle={t("processInquiry")}
      />
      <WorkflowCard
        x={580}
        y={190}
        width={230}
        icon={<FileText size={32} color="#64748B" strokeWidth={2} />}
        title={t("businessInfoCard")}
        subtitle={t("knowledgeBase")}
      />
      <WorkflowCard
        x={70}
        y={350}
        width={230}
        icon={<Mail size={32} color="#EF4444" strokeWidth={2} />}
        title={t("sendEmail")}
        subtitle={t("action")}
      />
      <WorkflowCard
        x={350}
        y={350}
        width={230}
        icon={<Calendar size={32} color="#10B981" strokeWidth={2} />}
        title={t("scheduleEvent")}
        subtitle={t("action")}
      />
    </svg>
  );
}
