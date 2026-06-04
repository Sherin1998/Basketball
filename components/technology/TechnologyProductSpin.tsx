"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { motion } from "framer-motion";
import { brand, colors, gradients } from "@/lib/design-system";
import {
  TECHNOLOGY_PRODUCT_SPIN_VIDEO,
  technologyProductSpinCopy,
} from "@/lib/technology-data";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function DataFlowViewport({
  reducedMotion,
  videoRef,
}: {
  reducedMotion: boolean;
  videoRef: RefObject<HTMLVideoElement | null>;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="group/viewport relative mx-auto w-full max-w-xl lg:max-w-none"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={reducedMotion ? undefined : { scale: 1.01 }}
      transition={{ type: "spring", stiffness: 380, damping: 26 }}
    >
      <div
        className={`relative overflow-hidden rounded-2xl border bg-white p-2 shadow-sm transition-[border-color,box-shadow] duration-500 md:rounded-3xl md:p-3 ${
          hovered
            ? "border-accent shadow-[0_24px_56px_-24px_rgba(249,115,22,0.35),0_16px_40px_-20px_rgba(15,23,42,0.1)]"
            : "border-accent/40"
        }`}
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover/viewport:scale-x-100"
          aria-hidden
        />

        <div className="relative aspect-square overflow-hidden rounded-xl bg-white p-3 md:rounded-2xl md:p-4">
          {/* Orange frame — video stays inside */}
          <div
            className="relative h-full w-full overflow-hidden rounded-lg border-2 border-accent bg-white transition-[border-color,box-shadow] duration-300 group-hover/viewport:border-accent group-hover/viewport:shadow-[inset_0_0_0_1px_rgba(249,115,22,0.15)]"
            data-video-frame
          >
            {/* Sci-fi grid (inside frame) */}
            <div
              className={`pointer-events-none absolute inset-0 z-10 opacity-[0.12] ${reducedMotion ? "" : "tech-grid-drift"}`}
              style={{
                backgroundImage: `
                  linear-gradient(${colors.navy.DEFAULT}18 1px, transparent 1px),
                  linear-gradient(90deg, ${colors.navy.DEFAULT}18 1px, transparent 1px)
                `,
                backgroundSize: "24px 24px",
              }}
              aria-hidden
            />

            {!reducedMotion && (
              <>
                <div
                  className="pointer-events-none absolute left-2 top-[20%] z-10 h-px w-[40%] tech-data-flow-x"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${colors.accent.DEFAULT}, transparent)`,
                  }}
                  aria-hidden
                />
                <div
                  className="pointer-events-none absolute right-2 top-[45%] z-10 h-px w-[42%] tech-data-flow-x-delayed"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${colors.accent.deep}99, transparent)`,
                  }}
                  aria-hidden
                />
                <div
                  className="pointer-events-none absolute inset-x-3 top-0 z-10 h-6 tech-scan-sweep"
                  style={{
                    background: `linear-gradient(180deg, transparent, ${colors.accent.DEFAULT}22, ${colors.accent.DEFAULT}44, transparent)`,
                  }}
                  aria-hidden
                />
              </>
            )}
            {/* HUD corners (aligned to orange frame) */}
            <div
              className="pointer-events-none absolute left-2 top-2 z-10 h-7 w-7 border-l-2 border-t-2 border-accent transition-colors duration-300 group-hover/viewport:border-accent"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute right-2 top-2 z-10 h-7 w-7 border-r-2 border-t-2 border-accent/70 transition-colors duration-300 group-hover/viewport:border-accent"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute bottom-2 left-2 z-10 h-7 w-7 border-b-2 border-l-2 border-accent/70 transition-colors duration-300 group-hover/viewport:border-accent"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute bottom-2 right-2 z-10 h-7 w-7 border-r-2 border-b-2 border-accent transition-colors duration-300 group-hover/viewport:border-accent"
              aria-hidden
            />

          {/* Data nodes */}
          {!reducedMotion && (
            <>
              <span
                className="pointer-events-none absolute left-[12%] top-[22%] z-10 h-1.5 w-1.5 rounded-full bg-accent tech-node-pulse"
                aria-hidden
              />
              <span
                className="pointer-events-none absolute right-[18%] top-[35%] z-10 h-1.5 w-1.5 rounded-full bg-primary/40 tech-node-pulse"
                style={{ animationDelay: "0.8s" }}
                aria-hidden
              />
              <span
                className="pointer-events-none absolute bottom-[28%] left-[28%] z-10 h-1.5 w-1.5 rounded-full bg-accent-deep tech-node-pulse"
                style={{ animationDelay: "1.4s" }}
                aria-hidden
              />
            </>
          )}

            {/* Status readouts */}
            <div className="pointer-events-none absolute left-3 top-3 z-20 flex flex-col gap-1">
              <span className="font-label text-[0.5rem] font-bold uppercase tracking-[0.2em] text-accent-deep/80">
                Scan active
              </span>
              <span className="font-label text-[0.5rem] uppercase tracking-[0.16em] text-primary/40">
                Rot · 360°
              </span>
            </div>
            <div className="pointer-events-none absolute bottom-3 right-3 z-20 text-right">
              <span className="font-label text-[0.5rem] font-bold uppercase tracking-[0.18em] text-primary/35">
                Layer trace
              </span>
            </div>

            {/* Video fills space between HUD labels, clipped inside orange border */}
            <div className="absolute left-2 right-2 top-[2.65rem] bottom-7 z-[1] overflow-hidden md:left-2.5 md:right-2.5 md:top-11 md:bottom-8">
              <video
                ref={videoRef}
                className={`absolute left-1/2 top-1/2 h-full w-full max-h-none max-w-none -translate-x-1/2 -translate-y-1/2 origin-center object-contain transition-transform duration-700 ease-out ${
                  hovered && !reducedMotion
                    ? "scale-x-[1.06] scale-y-[1.34]"
                    : "scale-x-[1.04] scale-y-[1.28]"
                }`}
                src={TECHNOLOGY_PRODUCT_SPIN_VIDEO}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-label="360 degree rotating view of Apex Sphere basketball showing internal layer construction"
              />
            </div>

            <div
              className="pointer-events-none absolute inset-x-4 bottom-2 z-10 h-5 rounded-[50%] bg-primary/[0.06] blur-md transition-opacity duration-500 group-hover/viewport:opacity-80"
              aria-hidden
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function TechnologyProductSpin() {
  const reducedMotion = useReducedMotion();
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
    <div className="relative mt-14 md:mt-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="group/spin relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-surface via-white to-testimonials/15 px-6 py-10 transition-[border-color,box-shadow] duration-500 hover:border-accent/30 hover:shadow-[0_20px_50px_-24px_rgba(249,115,22,0.2)] md:rounded-3xl md:px-10 md:py-12 lg:px-14"
      >
        <div
          className="pointer-events-none absolute -left-20 -top-16 h-48 w-48 rounded-full opacity-60 transition-opacity duration-500 group-hover/spin:opacity-90"
          style={{ background: gradients.heroBallGlow }}
          aria-hidden
        />

        {/* Ambient data streams on outer card */}
        {!reducedMotion && (
          <>
            <div
              className="pointer-events-none absolute right-8 top-1/3 z-0 h-px w-24 tech-data-flow-x opacity-40"
              style={{
                background: `linear-gradient(90deg, transparent, ${colors.accent.DEFAULT}66)`,
              }}
              aria-hidden
            />
            <div
              className="pointer-events-none absolute bottom-16 left-10 z-0 h-px w-20 tech-data-flow-x-delayed opacity-30"
              style={{
                background: `linear-gradient(90deg, transparent, ${colors.navy.DEFAULT}44)`,
              }}
              aria-hidden
            />
          </>
        )}

        <div className="relative grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(280px,1.1fr)] lg:gap-14">
          <div className="max-w-md lg:max-w-lg">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center rounded-full border border-accent/30 bg-white px-3 py-1 font-label text-[0.6rem] font-bold uppercase tracking-[0.2em] text-accent-deep shadow-sm">
                {technologyProductSpinCopy.badge}
              </span>
              <span className="font-label text-[0.65rem] font-medium uppercase tracking-[0.16em] text-charcoal">
                {brand.name}
              </span>
            </div>

            <p className="mt-5 font-label text-xs font-semibold uppercase tracking-[0.2em] text-accent-deep">
              {technologyProductSpinCopy.eyebrow}
            </p>

            <h3 className="mt-2 font-display text-[clamp(2rem,5vw,3rem)] uppercase leading-[0.92] tracking-wide text-primary">
              {technologyProductSpinCopy.title}
            </h3>

            <div
              className="mt-5 h-1 w-14 rounded-full"
              style={{
                background: `linear-gradient(90deg, ${colors.accent.DEFAULT}, ${colors.accent.deep})`,
              }}
              aria-hidden
            />

            <p className="mt-5 text-base leading-relaxed text-secondary md:text-lg">
              {technologyProductSpinCopy.subtitle}
            </p>
          </div>

          <DataFlowViewport reducedMotion={reducedMotion} videoRef={videoRef} />
        </div>
      </motion.div>
    </div>
  );
}
