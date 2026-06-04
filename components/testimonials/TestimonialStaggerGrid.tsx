"use client";

import {
  getPlayerTestimonial,
  testimonialGridColumns,
  testimonialsSectionCopy,
} from "@/lib/testimonials-data";
import { BookDemoButton } from "@/components/BookDemoButton";
import { TestimonialPlayerCard } from "@/components/testimonials/TestimonialPlayerCard";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function TestimonialStaggerGrid() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="relative isolate overflow-visible">
      <div
        className="pointer-events-none absolute inset-0 flex justify-center gap-[clamp(4rem,10vw,8rem)] px-4 opacity-[0.22]"
        aria-hidden
      >
        {testimonialGridColumns.map((col) => (
          <span
            key={`line-${col.id}`}
            className="h-full w-px bg-gradient-to-b from-transparent via-border to-transparent"
          />
        ))}
      </div>

      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-[5] w-10 bg-gradient-to-r from-white to-transparent md:w-16"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-[5] w-10 bg-gradient-to-l from-white to-transparent md:w-16"
        aria-hidden
      />

      <div className="relative z-[1] flex items-start justify-center gap-[clamp(0.75rem,2.2vw,1.35rem)] overflow-visible px-1 pb-28 pt-2 md:gap-5 md:pb-32">
        {testimonialGridColumns.map((column) => (
          <div
            key={column.id}
            data-testimonial-column
            className={`relative z-[1] flex flex-col gap-[clamp(0.75rem,2.2vw,1.35rem)] ${column.offsetClass} ${
              reducedMotion ? "" : "testimonial-column-float"
            }`}
            style={
              reducedMotion
                ? undefined
                : { animationDelay: column.floatDelay }
            }
          >
            {column.playerIds.map((playerId, index) => {
              const player = getPlayerTestimonial(playerId);
              if (!player) return null;
              const placement =
                player.tooltipPlacement ??
                (index < column.playerIds.length - 1 ? "below" : "above");
              return (
                <TestimonialPlayerCard
                  key={`${column.id}-${player.id}`}
                  player={player}
                  tooltipPlacement={placement}
                />
              );
            })}
          </div>
        ))}
      </div>

      <div className="relative z-20 mx-auto mt-10 max-w-xl text-center md:mt-12">
        <span className="inline-flex items-center rounded-full border border-border bg-surface px-3.5 py-1 font-label text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-secondary">
          {testimonialsSectionCopy.badge}
        </span>

        <h2
          id="testimonials-heading"
          className="mt-5 font-body text-[clamp(1.75rem,4.5vw,2.75rem)] font-bold leading-tight tracking-tight text-primary"
        >
          {testimonialsSectionCopy.title}
        </h2>
        <p className="mt-1 text-[clamp(1.35rem,3.5vw,2.1rem)] font-medium leading-tight text-secondary/80">
          {testimonialsSectionCopy.subtitle}
        </p>

        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-secondary md:text-base">
          {testimonialsSectionCopy.description}
        </p>

        <BookDemoButton
          label={testimonialsSectionCopy.ctaLabel}
          appearance="navy"
          showArrow
          className="mt-8 min-h-12"
        />
      </div>
    </div>
  );
}
