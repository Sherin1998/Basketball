import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { registerGSAP } from "@/lib/gsap";

registerGSAP();

const FALL_TRIGGER_ID = "about-ball-fall";
const SCRUB = 1.15;

/** Scroll-driven fall: visible above the photo only; hidden once inside the image */
export const aboutBallFallMotion = {
  startYRatio: -0.12,
  enterYRatio: 0.02,
  endYRatio: 1.08,
  startXRatio: 0.52,
  endScale: 0.38,
  approachOpacity: 1,
  insideOpacity: 0,
  ease: "power1.in" as const,
  rotationDelta: 420,
} as const;

function applyFallBallBase(ball: HTMLElement, spin: HTMLElement) {
  gsap.set(ball, {
    position: "absolute",
    left: 0,
    top: 0,
    xPercent: -50,
    yPercent: -50,
    opacity: 0,
    visibility: "visible",
    scale: 1,
    force3D: true,
    zIndex: 1,
  });
  gsap.set(spin, {
    rotation: 0,
    transformOrigin: "50% 50%",
    force3D: true,
  });
}

function measureFallStage(court: HTMLElement) {
  const { width, height } = court.getBoundingClientRect();
  if (width < 50 || height < 50) return null;
  return { width, height };
}

export function buildAboutBallFallTimeline(
  root: HTMLElement,
  scrollyBall: HTMLElement | null,
  reducedMotion: boolean
): (() => void) | null {
  const track = root.querySelector<HTMLElement>("[data-about-fall-track]");
  const court = root.querySelector<HTMLElement>("[data-about-court-visual]");
  const ball = root.querySelector<HTMLElement>("[data-about-fall-ball]");
  const spin = root.querySelector<HTMLElement>("[data-about-fall-ball-spin]");

  if (!track || !court || !ball || !spin) return null;

  if (reducedMotion) {
    gsap.set(ball, { opacity: 0 });
    return null;
  }

  applyFallBallBase(ball, spin);

  const init = () => {
    const m = measureFallStage(court);
    if (!m) return null;

    const startX = m.width * aboutBallFallMotion.startXRatio;
    const startY = m.height * aboutBallFallMotion.startYRatio;
    const enterY = m.height * aboutBallFallMotion.enterYRatio;
    const endY = m.height * aboutBallFallMotion.endYRatio;
    const enterDuration = 0.14;

    gsap.set(ball, {
      x: startX,
      y: startY,
      scale: 1,
      opacity: aboutBallFallMotion.approachOpacity,
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        id: FALL_TRIGGER_ID,
        trigger: track,
        start: "top top",
        end: "bottom bottom",
        scrub: SCRUB,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        onEnter: () => {
          if (scrollyBall) gsap.set(scrollyBall, { opacity: 0 });
        },
        onLeaveBack: () => {
          gsap.set(ball, { opacity: 0 });
        },
      },
    });

    tl.fromTo(
      ball,
      {
        y: startY,
        opacity: aboutBallFallMotion.approachOpacity,
      },
      {
        y: enterY,
        opacity: aboutBallFallMotion.insideOpacity,
        ease: "power2.in",
        duration: enterDuration,
      },
      0
    );

    tl.to(
      ball,
      {
        y: endY,
        scale: aboutBallFallMotion.endScale,
        opacity: aboutBallFallMotion.insideOpacity,
        ease: aboutBallFallMotion.ease,
        duration: 0.86 - enterDuration,
      },
      enterDuration
    );

    tl.to(
      spin,
      {
        rotation: aboutBallFallMotion.rotationDelta,
        ease: "none",
        duration: 0.86,
      },
      0
    );

    return tl;
  };

  let tl: gsap.core.Timeline | null = null;

  const setup = () => {
    tl?.scrollTrigger?.kill();
    tl?.kill();
    tl = init();
    ScrollTrigger.refresh();
  };

  requestAnimationFrame(() => requestAnimationFrame(setup));

  const ro = new ResizeObserver(() => requestAnimationFrame(setup));
  ro.observe(court);

  return () => {
    ro.disconnect();
    tl?.scrollTrigger?.kill();
    tl?.kill();
  };
}
