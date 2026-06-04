"use client";

import type { ScrollyBeat } from "@/lib/about-scrolly-data";

function splitTitleChars(text: string, keyPrefix: string) {
  return text.split("").map((char, i) => (
    <span
      key={`${keyPrefix}-${i}`}
      data-char
      className="inline-block"
      style={{ opacity: 0 }}
    >
      {char === " " ? "\u00A0" : char}
    </span>
  ));
}

type AboutScrollyBeatProps = {
  beat: ScrollyBeat;
  eyebrow: string;
};

export function AboutScrollyBeat({ beat, eyebrow }: AboutScrollyBeatProps) {
  const isRight = beat.textSide === "right";

  return (
    <article
      data-about-beat
      data-text-side={beat.textSide}
      className={`absolute top-1/2 z-40 w-full max-w-[min(20rem,calc(100vw-10rem))] -translate-y-1/2 px-4 opacity-0 md:max-w-[22rem] md:px-8 lg:px-10 ${
        isRight
          ? "right-4 text-right md:right-8 lg:right-12"
          : "left-4 text-left md:left-8 lg:left-12"
      }`}
    >
      <p
        data-beat-eyebrow
        className="font-label text-xs font-semibold uppercase tracking-[0.22em] text-accent-deep"
      >
        {eyebrow}
      </p>
      <h3
        data-beat-title
        className="mt-2 max-w-full whitespace-nowrap font-display text-[clamp(1.75rem,6vw,3.75rem)] uppercase leading-[0.92] tracking-wide text-primary md:text-5xl lg:text-6xl"
      >
        {splitTitleChars(beat.title, `${beat.id}-title`)}
      </h3>
      <p
        data-beat-body
        className="mt-4 max-w-full text-sm leading-relaxed text-charcoal opacity-0 md:text-base"
      >
        {beat.body}
      </p>
    </article>
  );
}
