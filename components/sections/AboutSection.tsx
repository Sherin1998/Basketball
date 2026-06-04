"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { registerGSAP } from "@/lib/gsap";
import { aboutCopy, aboutCourtImage, aboutHeroVideo } from "@/lib/about-content";
import { scrollyBeats } from "@/lib/about-scrolly-data";
import { buildAboutBallFallTimeline } from "@/lib/about-ball-fall-animation";
import { buildAboutScrollyTimeline } from "@/lib/about-scrolly-animation";
import { BALL_SRC, BALL_SRC_FALLBACK } from "@/components/BallAnimation";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { AboutScrollyBeat } from "@/components/sections/AboutScrollyBeat";
import { AboutPlayerMarquee } from "@/components/about/AboutPlayerMarquee";
import { colors, gradients } from "@/lib/design-system";

function AboutTopVideo({ reducedMotion }: { reducedMotion: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reducedMotion) {
      video.pause();
      return;
    }
    void video.play().catch(() => {});
  }, [reducedMotion]);

  return (
    <div
      data-about-video
      className="relative w-full overflow-hidden border-b border-border bg-primary"
      style={{ backgroundColor: colors.background.about }}
    >
      <div className="relative mx-auto aspect-[21/9] max-h-[min(70vh,40rem)] min-h-[clamp(12rem,38vh,28rem)] w-full max-w-[100vw]">
        <div
          className="pointer-events-none absolute inset-0 z-20"
          aria-hidden
        >
          <div className="absolute left-0 top-0 h-[45%] w-[min(70%,28rem)] bg-gradient-to-br from-navy-footer/75 via-primary/35 to-transparent" />
        </div>

        <h2
          className="pointer-events-none absolute left-4 top-4 z-30 max-w-[min(90%,22rem)] font-display uppercase leading-[0.9] tracking-[0.04em] text-white md:left-8 md:top-8 lg:left-12 lg:top-10"
          style={{
            fontSize: "clamp(2.75rem, 7vw, 4.75rem)",
            textShadow:
              "0 2px 24px rgba(11, 18, 32, 0.55), 0 1px 3px rgba(0, 0, 0, 0.45)",
          }}
        >
          {aboutHeroVideo.legacyHeading}
        </h2>

        <div
          data-about-net-anchor
          className="pointer-events-none absolute left-1/2 top-[72%] z-10 h-3 w-3 -translate-x-1/2 rounded-full opacity-0"
          aria-hidden
        />
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src={aboutHeroVideo.src}
          poster={aboutHeroVideo.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={aboutHeroVideo.description}
        />
      </div>
    </div>
  );
}

export function AboutSection() {
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    registerGSAP();
    const root = rootRef.current;
    if (!root) return;

    let teardownScrolly: (() => void) | undefined;
    let teardownFall: (() => void) | undefined;

    const ctx = gsap.context(() => {
      teardownScrolly = buildAboutScrollyTimeline(root, reducedMotion) ?? undefined;
      const scrollyBall = root.querySelector<HTMLElement>("[data-about-ball]");
      teardownFall =
        buildAboutBallFallTimeline(root, scrollyBall, reducedMotion) ?? undefined;
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, root);

    return () => {
      teardownScrolly?.();
      teardownFall?.();
      ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <div
      ref={rootRef}
      id="about"
      className="relative border-t border-border"
      style={{ backgroundColor: colors.background.about }}
    >
      <AboutTopVideo reducedMotion={reducedMotion} />

      <div data-about-scrolly className="relative overflow-visible">
        <div
          data-about-spacer
          className="relative h-[720vh] md:h-[840vh]"
        >
          <div
            data-about-stage
            className="relative h-screen w-full overflow-visible"
            style={{ backgroundColor: colors.background.about }}
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{ background: gradients.heroBallGlow }}
              aria-hidden
            />

            <div
              data-about-ball
              className="pointer-events-none absolute left-0 top-0 z-10 h-24 w-24 will-change-transform md:h-28 md:w-28"
              aria-hidden
            >
              <div
                data-about-ball-spin
                className="h-full w-full will-change-transform"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={BALL_SRC}
                  alt=""
                  width={512}
                  height={512}
                  className="block h-full w-full object-contain"
                  draggable={false}
                  onError={(e) => {
                    const img = e.target as HTMLImageElement;
                    if (!img.src.endsWith(BALL_SRC_FALLBACK)) {
                      img.src = BALL_SRC_FALLBACK;
                    }
                  }}
                />
              </div>
            </div>

            {scrollyBeats.map((beat) => (
              <AboutScrollyBeat
                key={beat.id}
                beat={beat}
                eyebrow={aboutCopy.eyebrow}
              />
            ))}
          </div>
        </div>
      </div>

      <div
        data-about-fall-track
        className="relative z-30 -mt-[clamp(5rem,12vh,9rem)] h-[min(200vh,1800px)] md:h-[min(220vh,2000px)]"
      >
        <div data-about-fall-pin className="sticky top-0 z-20 w-full">
          <div
            data-about-court-reveal
            className="relative overflow-x-hidden overflow-y-visible border-t border-border"
            style={{ backgroundColor: colors.background.about }}
          >
            <div
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[min(5rem,14vh)] bg-gradient-to-b from-about via-about/85 to-transparent"
              aria-hidden
            />

            <div
              data-about-court-visual
              className="relative z-30 w-full overflow-visible"
              style={{ aspectRatio: aboutCourtImage.aspectRatio }}
            >
              <div
                data-about-fall-ball
                className="pointer-events-none absolute left-0 top-0 z-[1] h-20 w-20 will-change-transform md:h-24 md:w-24"
                aria-hidden
              >
                <div
                  data-about-fall-ball-spin
                  className="h-full w-full will-change-transform"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={BALL_SRC}
                    alt=""
                    width={512}
                    height={512}
                    className="block h-full w-full object-contain"
                    draggable={false}
                    onError={(e) => {
                      const img = e.target as HTMLImageElement;
                      if (!img.src.endsWith(BALL_SRC_FALLBACK)) {
                        img.src = BALL_SRC_FALLBACK;
                      }
                    }}
                  />
                </div>
              </div>

              <div className="absolute inset-0 z-[2]">
                <Image
                  src={aboutCourtImage.src}
                  alt={aboutCourtImage.alt}
                  fill
                  className="object-cover object-top"
                  style={{ objectPosition: aboutCourtImage.objectPosition }}
                  sizes="100vw"
                  priority={false}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <section
        className="relative scroll-mt-20 pb-section pt-8 md:scroll-mt-24 md:pb-section-md md:pt-10 lg:pb-section-lg lg:pt-12"
        style={{ backgroundColor: colors.background.about }}
      >
        <div className="mx-auto grid max-w-container items-center gap-10 px-4 md:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12 lg:px-12">
          <div>
            <p className="font-label text-xs font-semibold uppercase tracking-[0.2em] text-accent-deep">
              {aboutCopy.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-4xl uppercase tracking-wide text-primary md:text-5xl">
              {aboutCopy.title}
            </h2>
            <div className="mt-8 space-y-6">
              {aboutCopy.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className="max-w-3xl text-lg leading-relaxed text-charcoal"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <AboutPlayerMarquee />
        </div>
      </section>
    </div>
  );
}
