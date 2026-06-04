"use client";

import { useCallback, useState } from "react";
import type { PlayerTestimonial } from "@/lib/testimonials-data";
import { TestimonialDetailBox } from "@/components/testimonials/TestimonialDetailBox";

const DEFAULT_FALLBACK = "/images/testimonials/player-03.png";

type TestimonialPlayerCardProps = {
  player: PlayerTestimonial;
  tooltipPlacement: "above" | "below";
};

export function TestimonialPlayerCard({
  player,
  tooltipPlacement,
}: TestimonialPlayerCardProps) {
  const chain = [
    player.imageSrc,
    ...(player.imageFallbacks ?? []),
    DEFAULT_FALLBACK,
  ];
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const src = chain[Math.min(index, chain.length - 1)];
  const showDetail = hovered || focused;

  const handleError = useCallback(() => {
    setIndex((i) => (i < chain.length - 1 ? i + 1 : i));
  }, [chain.length]);

  const sizeClass = player.featured
    ? "w-[clamp(5.25rem,12.5vw,8.75rem)] md:w-[clamp(5.75rem,11.5vw,9.25rem)]"
    : "w-[clamp(4.75rem,11vw,7.5rem)] md:w-[clamp(5.25rem,10vw,8.25rem)]";

  return (
    <figure
      className={`testimonial-player-card group relative aspect-square shrink-0 ${sizeClass} ${
        showDetail ? "is-active" : ""
      }`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      <div className="relative h-full w-full overflow-hidden rounded-2xl border border-white/90 bg-white shadow-[0_12px_32px_-18px_rgba(15,23,42,0.28)] ring-1 ring-primary/5 md:rounded-[1.35rem]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={`${player.name}, ${player.team}`}
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          loading="lazy"
          decoding="async"
          draggable={false}
          tabIndex={0}
          onError={handleError}
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/25 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
          aria-hidden
        />
      </div>

      <TestimonialDetailBox
        player={player}
        placement={tooltipPlacement}
        visible={showDetail}
      />

      <figcaption className="sr-only">
        {player.name}, {player.team}. {player.quote}
      </figcaption>
    </figure>
  );
}
