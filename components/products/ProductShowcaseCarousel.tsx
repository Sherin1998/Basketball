"use client";

import { useCallback, useRef } from "react";
import { gsap } from "gsap";
import { apexProducts } from "@/lib/products-data";
import { buildProductCarouselTween } from "@/lib/product-carousel-animation";
import { useGSAP } from "@/hooks/useGSAP";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { CarouselProductCard } from "@/components/products/CarouselProductCard";

type ProductShowcaseCarouselProps = {
  onSelect: (id: string) => void;
};

export function ProductShowcaseCarousel({
  onSelect,
}: ProductShowcaseCarouselProps) {
  const reducedMotion = useReducedMotion();
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const loopItems = [...apexProducts, ...apexProducts];

  const viewportRef = useGSAP(() => {
    const viewport = viewportRef.current;
    const track = viewport?.querySelector<HTMLElement>("[data-carousel-track]");
    if (!track) return;

    tweenRef.current?.kill();
    tweenRef.current = buildProductCarouselTween(track, reducedMotion);

    return () => {
      tweenRef.current?.kill();
      tweenRef.current = null;
    };
  }, [reducedMotion]);

  const handleEnter = useCallback(() => {
    tweenRef.current?.pause();
  }, []);

  const handleLeave = useCallback(() => {
    tweenRef.current?.resume();
  }, []);

  return (
    <div className="mt-10 md:mt-12">
      <div
        ref={viewportRef}
        data-carousel-viewport
        className="-mx-4 overflow-hidden px-4 md:-mx-8 md:px-8 lg:-mx-12 lg:px-12"
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
      >
        <div
          data-carousel-track
          className="flex w-max gap-4 will-change-transform md:gap-5"
        >
          {loopItems.map((product, index) => (
            <div
              key={`${product.id}-${index}`}
              className="w-[calc(100vw-2rem)] shrink-0 md:w-[calc((100vw-4rem-2.5rem)/3)] lg:w-[calc((min(100vw,80rem)-6rem)/3)]"
            >
              <CarouselProductCard product={product} onSelect={onSelect} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
