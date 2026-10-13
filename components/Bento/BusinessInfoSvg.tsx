import { useTranslations } from "next-intl";

export function BusinessInfoSvg(props: React.SVGProps<SVGSVGElement>) {
  const t = useTranslations("Home.features.diagrams");
  return (
    <svg
      // A drawing: the same layout, and labels anchored the same way, in
      // every language.
      direction="ltr"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 500 280"
      width="100%"
      height="100%"
      role="img"
      {...props}
    >
      <title>{t("businessInfo")}</title>
      <defs>
        <filter id="serverShadow" x="-10%" y="-10%" width="130%" height="130%">
          <feDropShadow
            dx={0}
            dy={8}
            stdDeviation={12}
            floodColor="#000000"
            floodOpacity={0.06}
          />
        </filter>
        <filter id="folderShadow" x="-20%" y="-10%" width="140%" height="140%">
          <feDropShadow
            dx={0}
            dy={6}
            stdDeviation={8}
            floodColor="#E6A000"
            floodOpacity={0.3}
          />
        </filter>
        <linearGradient id="folderFrontGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFD600" />
          <stop offset="100%" stopColor="#FFB300" />
        </linearGradient>
        <linearGradient id="blueCard" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5A67D8" />
          <stop offset="100%" stopColor="#3182CE" />
        </linearGradient>
        <linearGradient id="photoGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#F1F5F9" />
        </linearGradient>
        <linearGradient id="leftFade" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={1} />
          <stop offset="60%" stopColor="#FFFFFF" stopOpacity={0.8} />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity={0} />
        </linearGradient>

        {/* Moving Pulse Gradients */}
        <linearGradient id="pulse1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4285F4" stopOpacity={0} />
          <stop offset="50%" stopColor="#4285F4" stopOpacity={0.6} />
          <stop offset="100%" stopColor="#4285F4" stopOpacity={0} />
        </linearGradient>
        <linearGradient id="pulse2" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4285F4" stopOpacity={0} />
          <stop offset="50%" stopColor="#4285F4" stopOpacity={0.5} />
          <stop offset="100%" stopColor="#4285F4" stopOpacity={0} />
        </linearGradient>
        <linearGradient id="pulse3" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4285F4" stopOpacity={0} />
          <stop offset="50%" stopColor="#4285F4" stopOpacity={0.7} />
          <stop offset="100%" stopColor="#4285F4" stopOpacity={0} />
        </linearGradient>
      </defs>

      <g transform="translate(265,140) scale(1.0) translate(-250,-140)">
        {/* Static Background Lines */}
        <g
          stroke="#E2E8F0"
          strokeWidth={2}
          strokeLinecap="round"
          strokeDasharray="6 10"
        >
          <line x1={160} y1={200} x2={340} y2={200} />
          <line x1={160} y1={125} x2={340} y2={125} />
          <line x1={160} y1={150} x2={340} y2={150} />
          <line x1={160} y1={175} x2={340} y2={175} />
        </g>

        {/* Animated Data Pulses */}
        <g strokeWidth={2.5} strokeLinecap="round">
          <line x1={140} y1={75} x2={360} y2={75} stroke="url(#pulse1)" />
          <line x1={140} y1={100} x2={360} y2={100} stroke="url(#pulse3)" />
          <line x1={140} y1={125} x2={360} y2={125} stroke="url(#pulse2)" />
          <line x1={140} y1={150} x2={360} y2={150} stroke="url(#pulse1)" />
          <line x1={140} y1={175} x2={360} y2={175} stroke="url(#pulse3)" />
        </g>

        {/* ================= AI AGENT (Right Side) ================= */}
        <g id="ai-agent">
          {/* Main Agent Card container */}
          <rect
            x={330}
            y={45}
            width={105}
            height={175}
            rx={16}
            fill="#FFFFFF"
            filter="url(#serverShadow)"
          />

          {/* Headset icon — Lucide paths (24×24 viewBox, scaled to fit) */}
          <g
            transform="translate(361, 53) scale(1.9)"
            fill="none"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"
              stroke="#94A3B8"
            />
            <path d="M21 16v2a4 4 0 0 1-4 4h-5" stroke="#94A3B8" />
          </g>

          {/* Extracted Data Rows (Consistent Gray) */}
          {/* Row 1 */}
          <rect x={345} y={125} width={75} height={20} rx={6} fill="#F1F5F9" />
          <circle cx={357} cy={135} r={4} fill="#94A3B8" />
          <rect x={367} y={133} width={42} height={4} rx={2} fill="#CBD5E1" />

          {/* Row 2 */}
          <rect x={345} y={152} width={75} height={20} rx={6} fill="#F1F5F9" />
          <circle cx={357} cy={162} r={4} fill="#94A3B8" />
          <rect x={367} y={160} width={32} height={4} rx={2} fill="#CBD5E1" />

          {/* Row 3 */}
          <rect x={345} y={179} width={75} height={20} rx={6} fill="#F1F5F9" />
          <circle cx={357} cy={189} r={4} fill="#94A3B8" />
          <rect x={367} y={187} width={24} height={4} rx={2} fill="#CBD5E1" />
        </g>

        {/* ================= FOLDER (Left Side) ================= */}
        <g id="folder">
          <path
            d="M 60 85 Q 60 80 65 80 L 85 80 L 95 90 L 195 90 Q 200 90 200 95 L 200 205 Q 200 210 195 210 L 60 210 Z"
            fill="#F4B400"
          />
          <rect
            x={68}
            y={85}
            width={115}
            height={70}
            rx={8}
            fill="url(#blueCard)"
            transform="rotate(-3 68 85)"
          />
          <g transform="translate(73, 90)">
            <rect
              x={0}
              y={0}
              width={115}
              height={75}
              rx={8}
              fill="url(#photoGrad)"
            />
            <circle cx={58} cy={40} r={16} fill="#DEB887" />
            <path
              d="M 40 40 C 35 20, 80 20, 75 40 C 85 50, 70 65, 58 55 C 45 65, 30 50, 40 40 Z"
              fill="#8B4513"
            />
            <circle cx={52} cy={38} r={2.5} fill="#4A4A4A" />
            <circle cx={64} cy={38} r={2.5} fill="#4A4A4A" />
            <path
              d="M 54 46 Q 58 49 62 46"
              fill="none"
              stroke="#4A4A4A"
              strokeWidth={1.5}
              strokeLinecap="round"
            />
            <path d="M 42 62 Q 58 50 74 62 L 74 75 L 42 75 Z" fill="#94A3B8" />
          </g>
          <rect
            x={45}
            y={125}
            width={165}
            height={90}
            rx={12}
            fill="url(#folderFrontGrad)"
            filter="url(#folderShadow)"
          />
        </g>
      </g>
    </svg>
  );
}
