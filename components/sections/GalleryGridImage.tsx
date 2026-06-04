"use client";

import { useCallback, useState } from "react";

const DEFAULT_FALLBACK = "/images/gallery/hoop-action.png";

type GalleryGridImageProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbacks?: readonly string[];
};

/** Native img with chained fallbacks for reliable gallery tiles */
export function GalleryGridImage({
  src,
  alt,
  className = "h-full w-full object-cover",
  priority,
  fallbacks = [],
}: GalleryGridImageProps) {
  const chain = [src, ...fallbacks, DEFAULT_FALLBACK];
  const [index, setIndex] = useState(0);
  const currentSrc = chain[Math.min(index, chain.length - 1)];

  const handleError = useCallback(() => {
    setIndex((i) => (i < chain.length - 1 ? i + 1 : i));
  }, [chain.length]);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={currentSrc}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={className}
      draggable={false}
      onError={handleError}
    />
  );
}
