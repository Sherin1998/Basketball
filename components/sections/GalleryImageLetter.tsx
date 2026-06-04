"use client";

import { useCallback, useState } from "react";
import { colors } from "@/lib/design-system";

const DEFAULT_FALLBACK = "/images/gallery/hoop-action.png";

type GalleryImageLetterProps = {
  letter: string;
  imageSrc: string;
  imageFallbacks?: readonly string[];
  label: string;
};

/**
 * Letter mask filled with the column image (background-clip: text).
 */
export function GalleryImageLetter({
  letter,
  imageSrc,
  imageFallbacks = [],
  label,
}: GalleryImageLetterProps) {
  const chain = [imageSrc, ...imageFallbacks, DEFAULT_FALLBACK];
  const [index, setIndex] = useState(0);
  const [imageOk, setImageOk] = useState(true);
  const activeSrc = chain[Math.min(index, chain.length - 1)];

  const handleError = useCallback(() => {
    setIndex((i) => {
      if (i < chain.length - 1) return i + 1;
      setImageOk(false);
      return i;
    });
  }, [chain.length]);

  const handleLoad = useCallback(() => {
    setImageOk(true);
  }, []);

  return (
    <div
      data-gallery-letter
      className="flex min-h-[4.5rem] items-center justify-center md:min-h-[6rem] lg:min-h-[7.5rem]"
      role="img"
      aria-label={label}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={activeSrc}
        alt=""
        className="sr-only"
        aria-hidden
        onLoad={handleLoad}
        onError={handleError}
      />
      <span
        className="inline-block select-none font-display uppercase leading-[0.85] tracking-wide"
        style={{
          fontSize: "clamp(3.25rem, 10vw, 7.5rem)",
          backgroundImage: imageOk ? `url("${activeSrc}")` : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
          WebkitBackgroundClip: imageOk ? "text" : undefined,
          backgroundClip: imageOk ? "text" : undefined,
          color: imageOk ? "transparent" : colors.navy.DEFAULT,
          WebkitTextFillColor: imageOk ? "transparent" : undefined,
        }}
      >
        {letter}
      </span>
    </div>
  );
}
