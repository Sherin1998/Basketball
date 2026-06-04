"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { registerGSAP } from "@/lib/gsap";
import { brand, colors, gradients } from "@/lib/design-system";
import {
  manufacturingIntroStep,
  manufacturingSectionCopy,
  manufacturingStats,
  type ManufacturingStep,
} from "@/lib/manufacturing-data";
import {
  MANUFACTURING_VIDEO_EVENT,
  MANUFACTURING_VIDEO_STORAGE_KEY,
} from "@/lib/manufacturing-video";
import { scrollToManufacturingCards } from "@/lib/manufacturing-snap";
import { ManufacturingBentoGrid } from "@/components/manufacturing/ManufacturingBentoGrid";
import { ManufacturingPipeline } from "@/components/manufacturing/ManufacturingPipeline";
import { ManufacturingSectionNav } from "@/components/manufacturing/ManufacturingSectionNav";
import { ManufacturingVideoOverlay } from "@/components/manufacturing/ManufacturingVideoOverlay";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const SNAP_PANELS = [
  "mfg-panel-intro",
  "mfg-panel-cards",
  "mfg-panel-pipeline",
  "mfg-panel-stats",
] as const;

const PANEL_CLASS =
  "mfg-page-panel flex min-h-[calc(100dvh-7.5rem)] scroll-mt-32 flex-col justify-center px-4 py-12 md:px-8 md:py-16 lg:px-12";

function AnimatedStat({
  value,
  suffix,
  label,
  reducedMotion,
}: {
  value: number;
  suffix: string;
  label: string;
  reducedMotion: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const valueRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reducedMotion || !ref.current || !valueRef.current) return;

    let played = false;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (played || !entry?.isIntersecting) return;
        played = true;
        registerGSAP();
        const counter = { n: 0 };
        gsap.to(counter, {
          n: value,
          duration: 1.6,
          ease: "power2.out",
          onUpdate: () => {
            if (valueRef.current) {
              valueRef.current.textContent = `${Math.round(counter.n)}${suffix}`;
            }
          },
        });
        observer.disconnect();
      },
      { threshold: 0.35 }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [reducedMotion, suffix, value]);

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-white/10 bg-white/5 px-5 py-6 text-center backdrop-blur-sm"
    >
      <p className="font-display text-4xl uppercase tracking-wide text-white md:text-5xl">
        <span ref={valueRef}>
          {reducedMotion ? `${value}${suffix}` : `0${suffix}`}
        </span>
      </p>
      <p className="mt-2 font-label text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-white/65">
        {label}
      </p>
    </div>
  );
}

export function ManufacturingSection() {
  const reducedMotion = useReducedMotion();
  const [activePanel, setActivePanel] = useState<string>(SNAP_PANELS[0]);
  const [videoOpen, setVideoOpen] = useState(false);
  const [videoInstantClose, setVideoInstantClose] = useState(false);
  const [videoStep, setVideoStep] = useState<ManufacturingStep>(
    manufacturingIntroStep
  );

  const openVideo = (step: ManufacturingStep = manufacturingIntroStep) => {
    setVideoInstantClose(false);
    setVideoStep(step);
    setVideoOpen(true);
  };

  const dismissVideoFromScroll = () => {
    setVideoInstantClose(true);
    setVideoOpen(false);
    document.body.style.overflow = "";
    scrollToManufacturingCards("auto");
  };

  const closeVideo = () => {
    setVideoInstantClose(false);
    setVideoOpen(false);
    window.requestAnimationFrame(() => {
      scrollToManufacturingCards("smooth");
    });
  };

  useEffect(() => {
    const onOpen = () => openVideo(manufacturingIntroStep);
    window.addEventListener(MANUFACTURING_VIDEO_EVENT, onOpen);
    return () =>
      window.removeEventListener(MANUFACTURING_VIDEO_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (sessionStorage.getItem(MANUFACTURING_VIDEO_STORAGE_KEY) === "1") {
      sessionStorage.removeItem(MANUFACTURING_VIDEO_STORAGE_KEY);
      const t = window.setTimeout(
        () => openVideo(manufacturingIntroStep),
        500
      );
      return () => window.clearTimeout(t);
    }
  }, []);

  useEffect(() => {
    const panels = SNAP_PANELS.map((id) =>
      document.getElementById(id)
    ).filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActivePanel(visible[0].target.id);
        }
      },
      { threshold: [0.35, 0.5, 0.65], rootMargin: "-30% 0px -30% 0px" }
    );

    panels.forEach((panel) => observer.observe(panel));
    return () => observer.disconnect();
  }, []);

  return (
    <div id="manufacturing" className="relative pt-16 md:pt-20">
      <ManufacturingSectionNav activeId={activePanel} />

      <div className="relative mx-auto max-w-container">
        <div
          id="mfg-panel-intro"
          className={`${PANEL_CLASS} bg-white`}
        >
          <header
            data-mfg-header
            className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-surface via-white to-white px-6 py-10 md:rounded-3xl md:px-10 md:py-12 lg:px-14"
          >
            <div
              className="pointer-events-none absolute -left-20 top-1/2 h-48 w-48 -translate-y-1/2 rounded-full opacity-60"
              style={{ background: gradients.heroBallGlow }}
              aria-hidden
            />
            <div
              className="pointer-events-none absolute right-0 top-0 h-full w-1/3 opacity-[0.04]"
              style={{
                backgroundImage: `repeating-linear-gradient(-12deg, ${colors.navy.DEFAULT} 0, ${colors.navy.DEFAULT} 1px, transparent 1px, transparent 12px)`,
              }}
              aria-hidden
            />

            <div className="relative max-w-3xl">
              <span className="inline-flex items-center rounded-full border border-accent/25 bg-white px-3 py-1 font-label text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-accent-deep shadow-sm">
                {brand.name}
              </span>
              <h1 className="mt-5 font-display text-[clamp(2.25rem,6vw,3.75rem)] uppercase leading-[0.92] tracking-wide text-primary">
                {manufacturingSectionCopy.title}
              </h1>
              <div
                className="mt-5 h-1 w-14 rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${colors.accent.DEFAULT}, ${colors.accent.deep})`,
                }}
                aria-hidden
              />
              <p className="mt-6 text-base leading-relaxed text-secondary md:text-lg">
                {manufacturingSectionCopy.intro}
              </p>
              <button
                type="button"
                onClick={() => openVideo(manufacturingIntroStep)}
                className="mt-8 inline-flex min-h-11 items-center rounded-full bg-accent px-8 py-3 font-label text-sm font-bold uppercase tracking-wide text-white shadow-[0_8px_24px_-8px_rgba(249,115,22,0.45)] transition-colors hover:bg-accent-deep"
              >
                {manufacturingSectionCopy.watchVideoLabel}
              </button>
            </div>
          </header>

          <p className="mt-8 flex items-center justify-center gap-2 font-label text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-accent-deep">
            <span aria-hidden>↓</span>
            {manufacturingSectionCopy.snapScrollHint}
          </p>
        </div>

        <div id="mfg-panel-cards" className={`${PANEL_CLASS} bg-black`}>
          <ManufacturingBentoGrid />
        </div>

        <div id="mfg-panel-pipeline" className={`${PANEL_CLASS} bg-black`}>
          <ManufacturingPipeline />
        </div>

        <div id="mfg-panel-stats" className={`${PANEL_CLASS} bg-black`}>
          <div className="mx-auto w-full">
            <p className="font-label text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              {manufacturingSectionCopy.statsHeading}
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {manufacturingStats.map((stat) => (
                <AnimatedStat
                  key={stat.id}
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                  reducedMotion={reducedMotion}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <ManufacturingVideoOverlay
        open={videoOpen}
        step={videoStep}
        instantExit={videoInstantClose}
        onClose={closeVideo}
        onScrollDismiss={dismissVideoFromScroll}
      />
    </div>
  );
}
