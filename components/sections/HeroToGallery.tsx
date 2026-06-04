"use client";

import { useCallback, useRef, useState } from "react";
import { galleryItems, gallerySectionCopy } from "@/lib/hero-gallery-data";
import {
  buildGalleryScrollTimeline,
  collapseGalleryItem,
  expandGalleryItem,
} from "@/lib/hero-gallery-animation";
import { useGSAP } from "@/hooks/useGSAP";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { GalleryGridImage } from "@/components/sections/GalleryGridImage";
import { GalleryImageLetter } from "@/components/sections/GalleryImageLetter";
import { GalleryDescriptionReveal } from "@/components/sections/GalleryDescriptionReveal";
import { GalleryVfx } from "@/components/sections/GalleryVfx";

export function HeroToGallery() {
  const reducedMotion = useReducedMotion();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const expandedItemRef = useRef<HTMLElement | null>(null);

  const sectionRef = useGSAP(() => {
    const root = sectionRef.current;
    if (!root) return;
    return buildGalleryScrollTimeline(root, reducedMotion) ?? undefined;
  }, [reducedMotion]);

  const handleExpand = useCallback(
    (el: HTMLElement) => {
      const root = sectionRef.current;
      if (!root || expandedId) return;
      setExpandedId(el.dataset.flipItem ?? "");
      expandedItemRef.current = el;
      expandGalleryItem(el, root);
      document.body.style.overflow = "hidden";
    },
    [expandedId, sectionRef]
  );

  const handleCollapse = useCallback(() => {
    const root = sectionRef.current;
    const el = expandedItemRef.current;
    if (!root || !el) return;
    collapseGalleryItem(el, root, () => {
      setExpandedId(null);
      expandedItemRef.current = null;
      document.body.style.overflow = "";
    });
  }, [sectionRef]);

  const handleSectionClick = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (expandedId) {
        const close = (e.target as HTMLElement).closest(
          "[data-gallery-close],[data-gallery-expand-bg],[data-flip-item]"
        );
        if (close) handleCollapse();
        return;
      }

      const item = (e.target as HTMLElement).closest<HTMLElement>(
        "[data-flip-item]"
      );
      if (item) handleExpand(item);
    },
    [expandedId, handleCollapse, handleExpand]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape" && expandedId) handleCollapse();
    },
    [expandedId, handleCollapse]
  );

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="home-snap-section relative z-[1] -mt-[min(14vh,8.5rem)] overflow-hidden bg-white"
      aria-labelledby="gallery-heading"
      onClick={handleSectionClick}
      onKeyDown={handleKeyDown}
    >
      <div
        data-gallery-bridge
        className="pointer-events-none absolute inset-x-0 top-0 z-[4] h-[min(18vh,140px)] bg-gradient-to-b from-white/80 via-white/40 to-transparent"
        aria-hidden
      />

      <div data-gallery-spacer className="relative h-[220vh] md:h-[240vh]">
        <div
          data-gallery-panel
          className="relative flex h-screen w-full flex-col overflow-hidden bg-white"
        >
          <GalleryVfx />

          <button
            type="button"
            data-flip-item="0"
            data-headline={galleryItems[0].headline}
            className="absolute inset-0 z-30 m-0 block h-full w-full cursor-pointer overflow-hidden border-0 bg-transparent p-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            aria-label={`Expand ${galleryItems[0].headline}`}
          >
            <GalleryGridImage
              src={galleryItems[0].src}
              fallbacks={galleryItems[0].fallbacks}
              alt={galleryItems[0].alt}
              priority
              className="h-full w-full object-cover object-[center_20%]"
            />
          </button>

          <div
            data-gallery-ui
            className="relative z-20 mt-auto flex w-full flex-col px-4 pb-8 pt-6 md:px-10 md:pb-10 lg:px-16"
          >
            <header className="mb-5 text-center md:mb-7">
              <p
                data-gallery-eyebrow
                className="font-label text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-accent md:text-xs"
              >
                {gallerySectionCopy.eyebrow}
              </p>
              <h2
                id="gallery-heading"
                data-gallery-heading
                className="mt-2 font-display text-[clamp(2.25rem,7vw,4.5rem)] uppercase leading-[0.9] tracking-wide text-primary"
              >
                {gallerySectionCopy.heading}
              </h2>
              <p
                data-gallery-subheading
                className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-secondary md:text-base"
              >
                {gallerySectionCopy.subheading}
              </p>
            </header>

            <div className="grid grid-cols-4 gap-2 md:gap-4 lg:gap-5">
              {galleryItems.map((item, index) => (
                <div
                  key={item.id}
                  data-gallery-slot
                  data-slot-index={String(index)}
                  className="gallery-slot-vfx relative h-[clamp(120px,22vh,260px)] w-full overflow-visible rounded-lg md:rounded-xl"
                >
                  <div
                    data-gallery-slot-inner
                    className="absolute inset-0 overflow-hidden rounded-lg md:rounded-xl"
                  >
                    {index === 0 ? (
                      <div
                        data-gallery-slot-fill
                        data-slot-index="0"
                        className="absolute inset-0"
                      >
                        <GalleryGridImage
                          src={item.src}
                          fallbacks={item.fallbacks}
                          alt=""
                          priority
                          className="h-full w-full object-cover object-[center_20%]"
                        />
                      </div>
                    ) : (
                      <button
                        type="button"
                        data-flip-item={String(index)}
                        data-headline={item.headline}
                        className="absolute inset-0 z-10 m-0 block h-full w-full cursor-pointer overflow-hidden rounded-lg border-0 bg-transparent p-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:rounded-xl"
                        aria-label={`Expand ${item.headline}`}
                      >
                        <GalleryGridImage
                          src={item.src}
                          fallbacks={item.fallbacks}
                          alt={item.alt}
                          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out hover:scale-[1.05]"
                        />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-4 gap-2 md:mt-6 md:gap-4 lg:gap-5">
              {galleryItems.map((item) => (
                <GalleryImageLetter
                  key={`letter-${item.id}`}
                  letter={item.letter}
                  imageSrc={item.src}
                  imageFallbacks={item.fallbacks}
                  label={`Letter ${item.letter} filled with ${item.alt}`}
                />
              ))}
            </div>

            <GalleryDescriptionReveal text={gallerySectionCopy.description} />
          </div>
        </div>
      </div>

      <div
        data-gallery-expand
        className="pointer-events-none fixed inset-0 z-50 opacity-0"
        aria-hidden="true"
        role="dialog"
        aria-modal="true"
        aria-label="Expanded gallery view"
      >
        <div
          data-gallery-expand-bg
          className="absolute inset-0 bg-navy-footer/80"
          aria-hidden
        />

        <button
          type="button"
          data-gallery-close
          className="absolute right-4 top-4 z-[60] flex h-11 min-w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 px-4 font-label text-sm font-semibold uppercase tracking-wider text-white backdrop-blur-sm transition-colors hover:bg-white/20 md:right-8 md:top-8"
        >
          Close
        </button>

        <div className="pointer-events-none absolute inset-0 z-[55] flex items-center justify-center p-8">
          <p
            data-gallery-headline
            className="max-w-4xl text-center font-display text-[clamp(3rem,12vw,10rem)] uppercase leading-[0.9] tracking-wide text-white"
          />
        </div>
      </div>
    </section>
  );
}
