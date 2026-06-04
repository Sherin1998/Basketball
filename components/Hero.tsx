"use client";

import { gsap } from "gsap";
import { heroLines } from "@/lib/constants";
import { brand, typography } from "@/lib/design-system";
import { buildHeroTimeline } from "@/lib/hero-timeline";
import { useGSAP } from "@/hooks/useGSAP";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { BallAnimation } from "@/components/BallAnimation";
import { TextReveal } from "@/components/TextReveal";
import { CourtHoopScene } from "@/components/CourtHoopScene";
import { HeroCta } from "@/components/HeroCta";

const BALL_SRC = "/images/basketball-transparent.png";

export function Hero() {
  const reducedMotion = useReducedMotion();

  const heroRef = useGSAP(() => {
    if (reducedMotion) return;
    const root = heroRef.current;
    if (!root) return;

    let timeline: gsap.core.Timeline | null = null;

    const start = () => {
      timeline?.kill();
      const built = buildHeroTimeline(root);
      if (!built) return;
      timeline = built;
    };

    start();

    const layer = root.querySelector("[data-ball-layer]");
    let ro: ResizeObserver | undefined;
    if (layer) {
      ro = new ResizeObserver(() => {
        requestAnimationFrame(start);
      });
      ro.observe(layer);
    }

    return () => {
      ro?.disconnect();
      const cleanup = (timeline as gsap.core.Timeline & { cleanup?: () => void } | null)
        ?.cleanup;
      cleanup?.();
      timeline?.kill();
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <section
        id="hero"
        className="home-snap-section relative min-h-[100dvh] bg-white pt-20"
        aria-labelledby="hero-heading"
      >
        <CourtHoopScene />
        <div className="relative mx-auto flex min-h-[calc(100dvh-5rem)] max-w-container flex-col items-center justify-center px-4 pb-16 md:px-8 lg:px-12">
          <div className="relative z-20 mb-10 h-20 w-20 md:h-24 md:w-24">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={BALL_SRC}
              alt="Premium basketball"
              width={512}
              height={512}
              className="h-full w-full object-contain"
            />
          </div>
          <h1
            id="hero-heading"
            className="text-center font-display uppercase leading-[0.92] tracking-wide"
            style={{ fontSize: typography.heroLine }}
          >
            {heroLines.map((line, i) => (
              <span
                key={line}
                className="block"
                style={{ color: i === 2 ? "#F97316" : "#0B1020" }}
              >
                {line}
              </span>
            ))}
          </h1>
          <p
            className="mt-6 max-w-md text-center text-secondary"
            style={{
              fontSize: typography.subtitle,
              lineHeight: typography.lineHeight.body,
            }}
          >
            {brand.tagline}
          </p>
          <HeroCta initialVisible />
        </div>
      </section>
    );
  }

  return (
    <section
      id="hero"
      ref={heroRef}
      className="home-snap-section relative h-[100dvh] min-h-[600px] overflow-hidden bg-white"
      aria-labelledby="hero-heading"
    >
      <CourtHoopScene />

      <div data-hero-stage className="absolute inset-0 z-[15]">
        <BallAnimation />
        <TextReveal id="hero-heading" lines={heroLines} />
      </div>

      <div
        className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2"
        aria-hidden
      >
        <span className="font-label text-[0.65rem] uppercase tracking-[0.25em] text-secondary">
          Scroll to explore
        </span>
        <span className="block h-10 w-px bg-border/80" />
      </div>
    </section>
  );
}
