"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { registerGSAP } from "@/lib/gsap";

const HOME_SNAP_CLASS = "home-page-scroll-snap";
const SNAP_DEBOUNCE_MS = 120;
const GALLERY_ALIGN_TOLERANCE = 12;

registerGSAP();

/**
 * Fluid handoff from hero → gallery: scroll snap without fighting the gallery pin timeline.
 */
export function HomeScrollSnap() {
  const reducedMotion = useReducedMotion();
  const snappingRef = useRef(false);

  useEffect(() => {
    if (reducedMotion) return;

    const root = document.documentElement;
    root.classList.add(HOME_SNAP_CLASS);

    let lastY = window.scrollY;
    let debounceId: ReturnType<typeof setTimeout> | undefined;

    const fluidScrollToGallery = (galleryTop: number) => {
      if (snappingRef.current) return;
      if (Math.abs(window.scrollY - galleryTop) <= GALLERY_ALIGN_TOLERANCE) {
        return;
      }

      snappingRef.current = true;

      gsap.to(window, {
        scrollTo: { y: galleryTop, autoKill: true },
        duration: 1.05,
        ease: "power2.inOut",
        onComplete: () => {
          snappingRef.current = false;
          ScrollTrigger.refresh();
        },
      });
    };

    const onScrollEnd = () => {
      const hero = document.getElementById("hero");
      const gallery = document.getElementById("gallery");
      if (!hero || !gallery) return;

      const y = window.scrollY;
      const goingDown = y >= lastY;
      lastY = y;

      const heroBottom = hero.offsetTop + hero.offsetHeight;
      const galleryTop = gallery.offsetTop;
      const vh = window.innerHeight;

      if (
        goingDown &&
        y > heroBottom - vh * 0.42 &&
        y < galleryTop + vh * 0.15
      ) {
        fluidScrollToGallery(galleryTop);
      }
    };

    const onScroll = () => {
      if (debounceId) clearTimeout(debounceId);
      debounceId = setTimeout(onScrollEnd, SNAP_DEBOUNCE_MS);
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (debounceId) clearTimeout(debounceId);
      root.classList.remove(HOME_SNAP_CLASS);
      snappingRef.current = false;
    };
  }, [reducedMotion]);

  return null;
}
