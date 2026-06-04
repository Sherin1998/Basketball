import { colors } from "@/lib/design-system";

interface CourtGraphicProps {
  side: "left" | "right";
  className?: string;
}

export function CourtGraphic({ side, className = "" }: CourtGraphicProps) {
  const mirror = side === "right";

  return (
    <svg
      viewBox="0 0 200 400"
      className={className}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <g
        transform={mirror ? "scale(-1,1) translate(-200,0)" : undefined}
        stroke={colors.border}
        strokeWidth="1.5"
        fill="none"
        opacity="0.55"
      >
        <rect x="20" y="20" width="160" height="360" rx="4" />
        <line x1="20" y1="200" x2="180" y2="200" />
        <circle cx="100" cy="200" r="36" />
        <circle cx="100" cy="200" r="4" fill={colors.accent.DEFAULT} stroke="none" opacity="0.6" />
        <path d="M 100 20 Q 160 100 100 200" />
        <path d="M 100 200 Q 40 300 100 380" />
        <rect x="70" y="20" width="60" height="50" rx="2" />
        <rect x="70" y="330" width="60" height="50" rx="2" />
        <path
          d="M 70 70 Q 100 95 130 70"
          stroke={colors.accent.DEFAULT}
          strokeWidth="2"
          opacity="0.4"
        />
      </g>
    </svg>
  );
}
