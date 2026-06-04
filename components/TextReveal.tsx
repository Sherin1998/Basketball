"use client";

import { HeroCta } from "@/components/HeroCta";
import { colors, typography } from "@/lib/design-system";

export interface TextRevealProps {
  lines: readonly string[];
  className?: string;
  id?: string;
}

/**
 * Stacked hero headline — ENGINEERED / FOR / CHAMPIONS (center).
 * GSAP reveals all lines at the floor-impact label (center bounce).
 */
export function TextReveal({ lines, className = "", id }: TextRevealProps) {
  return (
    <div
      id={id}
      className={`pointer-events-none absolute inset-0 z-[40] flex items-center justify-center ${className}`}
      aria-labelledby={id ? `${id}-label` : undefined}
    >
      <div className="flex flex-col items-center px-4">
      <h1
        id={id ? `${id}-label` : undefined}
        className="flex flex-col items-center text-center font-display uppercase leading-[0.88] tracking-wide"
        style={{ fontSize: typography.heroLine }}
      >
        {lines.map((line, index) => {
          const isChampions = index === lines.length - 1;

          return (
            <span
              key={line}
              data-hero-line={index}
              className="block"
              style={{
                color: isChampions ? colors.accent.DEFAULT : colors.navy.DEFAULT,
                opacity: 0,
                visibility: "hidden",
              }}
            >
              {line.split("").map((char, charIndex) => (
                <span
                  key={`${line}-${charIndex}`}
                  data-char
                  className="inline-block"
                  style={{
                    opacity: 0,
                    color: isChampions ? colors.accent.DEFAULT : colors.navy.DEFAULT,
                  }}
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </span>
          );
        })}
      </h1>
      <HeroCta />
      </div>
    </div>
  );
}
