"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { aboutPlayerMarquee } from "@/lib/about-content";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const DURATION_S = 16;
const STAGGER_S = DURATION_S / aboutPlayerMarquee.length;

export function AboutPlayerMarquee() {
  const reducedMotion = useReducedMotion();
  const laneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !laneRef.current) return;

    const runners = laneRef.current.querySelectorAll<HTMLElement>(
      "[data-about-player-runner]"
    );
    const tweens: gsap.core.Tween[] = [];

    runners.forEach((el, index) => {
      const tween = gsap.fromTo(
        el,
        { x: "110%" },
        {
          x: "-125%",
          duration: DURATION_S,
          ease: "none",
          repeat: -1,
          delay: index * STAGGER_S,
        }
      );
      tweens.push(tween);
    });

    return () => {
      tweens.forEach((t) => t.kill());
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <div
        className="relative hidden min-h-[28rem] lg:block lg:min-h-[32rem]"
        aria-hidden
      >
        <div className="grid grid-cols-2 items-start justify-items-end gap-3 py-4 pr-2">
          {aboutPlayerMarquee.map((player) => (
            <div
              key={player.id}
              className="w-[clamp(7rem,32%,9.5rem)] overflow-hidden rounded-2xl border border-border/60 bg-white shadow-md"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={player.src}
                alt=""
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={laneRef}
      className="relative hidden min-h-[28rem] overflow-hidden lg:block lg:min-h-[32rem]"
      aria-hidden
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/3 bg-gradient-to-r from-about to-transparent"
        aria-hidden
      />

      {aboutPlayerMarquee.map((player) => (
        <div
          key={player.id}
          data-about-player-runner
          className="absolute left-0 will-change-transform"
          style={{
            top: player.laneTop,
            width: player.width,
            zIndex: player.depth,
          }}
        >
          <div className="overflow-hidden rounded-2xl border border-border/60 bg-white shadow-[0_16px_40px_-20px_rgba(15,23,42,0.25)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={player.src}
              alt=""
              className="aspect-[4/5] w-full object-cover object-top"
              draggable={false}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
