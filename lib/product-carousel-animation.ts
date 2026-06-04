import { gsap } from "gsap";
import { registerGSAP } from "@/lib/gsap";

registerGSAP();

/** One full loop = half the duplicated track width */
const LOOP_X_PERCENT = -50;
const LOOP_DURATION = 32;

export function buildProductCarouselTween(
  track: HTMLElement,
  reducedMotion: boolean
): gsap.core.Tween | null {
  if (reducedMotion) {
    gsap.set(track, { xPercent: 0 });
    return null;
  }

  gsap.set(track, { xPercent: 0 });

  return gsap.to(track, {
    xPercent: LOOP_X_PERCENT,
    duration: LOOP_DURATION,
    ease: "none",
    repeat: -1,
  });
}
