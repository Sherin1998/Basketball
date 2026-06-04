"use client";

import { Fragment, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap } from "gsap";
import { registerGSAP } from "@/lib/gsap";
import {
  manufacturingSectionCopy,
  manufacturingSteps,
  type ManufacturingStep,
} from "@/lib/manufacturing-data";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function PipelineArrowHorizontal() {
  return (
    <div
      className="flex w-8 shrink-0 items-center justify-center self-center md:w-10 lg:w-11"
      aria-hidden
    >
      <svg
        viewBox="0 0 48 24"
        className="h-6 w-full text-accent md:h-7"
        fill="none"
      >
        <line
          x1="2"
          y1="12"
          x2="34"
          y2="12"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="6 5"
          className="mfg-pipeline-arrow-line"
        />
        <path
          d="M38 12 L46 12 M42 8 L46 12 L42 16"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="mfg-pipeline-arrow-head-h"
        />
      </svg>
    </div>
  );
}

function PipelineArrowVertical() {
  return (
    <div className="flex justify-center py-2" aria-hidden>
      <svg viewBox="0 0 24 40" className="h-10 w-6 text-accent" fill="none">
        <line
          x1="12"
          y1="2"
          x2="12"
          y2="28"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="6 5"
          className="mfg-pipeline-arrow-line"
        />
        <path
          d="M12 32 L12 38 M8 34 L12 38 L16 34"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="mfg-pipeline-arrow-head-v"
        />
      </svg>
    </div>
  );
}

type PipelineCardProps = {
  step: ManufacturingStep;
  expanded: boolean;
  onToggle: () => void;
};

function PipelineCard({ step, expanded, onToggle }: PipelineCardProps) {
  return (
    <article
      data-mfg-pipeline-card
      className="group relative flex h-full min-w-0 flex-1 flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.09] to-white/[0.02] p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-[border-color,box-shadow] hover:border-accent/35 hover:shadow-[0_16px_40px_-20px_rgba(249,115,22,0.35)] md:p-6"
    >
      <div
        className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-accent/10 opacity-60 blur-2xl transition-opacity group-hover:opacity-100"
        aria-hidden
      />

      <span className="font-label text-[0.65rem] font-bold uppercase tracking-[0.16em] text-accent">
        Step {String(step.number).padStart(2, "0")}
      </span>

      <h3 className="mt-3 font-display text-base uppercase leading-tight tracking-wide text-white lg:text-lg">
        {step.title}
      </h3>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-white/60">
        {step.description}
      </p>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            id={`pipeline-detail-${step.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="mt-3 border-t border-white/10 pt-3 text-sm leading-relaxed text-white/75">
              {step.detail}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        aria-controls={`pipeline-detail-${step.id}`}
        className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-2 font-label text-[0.65rem] font-bold uppercase tracking-[0.12em] text-accent transition-[background,border-color,color] hover:border-accent hover:bg-accent hover:text-white"
      >
        {expanded
          ? manufacturingSectionCopy.readLessLabel
          : manufacturingSectionCopy.readMoreLabel}
        <span
          className={`text-xs transition-transform ${expanded ? "-rotate-90" : ""}`}
          aria-hidden
        >
          →
        </span>
      </button>
    </article>
  );
}

export function ManufacturingPipeline() {
  const reducedMotion = useReducedMotion();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    if (reducedMotion) return;

    registerGSAP();
    const pipeline = document.getElementById("mfg-panel-pipeline");
    if (!pipeline) return;

    let played = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (played || !entries[0]?.isIntersecting) return;
        played = true;

        const cards = pipeline.querySelectorAll("[data-mfg-pipeline-card]");
        gsap.from(cards, {
          opacity: 0,
          y: 28,
          duration: 0.55,
          stagger: 0.09,
          ease: "power2.out",
        });

        observer.disconnect();
      },
      { threshold: 0.35 }
    );

    observer.observe(pipeline);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div className="mx-auto w-full">
      <p className="font-label text-xs font-semibold uppercase tracking-[0.18em] text-accent">
        {manufacturingSectionCopy.processHeading}
      </p>
      <p className="mt-2 max-w-2xl text-sm text-white/65">
        {manufacturingSectionCopy.processHint}
      </p>

      <div className="mt-8 hidden items-stretch lg:flex">
        {manufacturingSteps.map((step, index) => (
          <Fragment key={step.id}>
            {index > 0 && <PipelineArrowHorizontal />}
            <PipelineCard
              step={step}
              expanded={expandedId === step.id}
              onToggle={() => toggle(step.id)}
            />
          </Fragment>
        ))}
      </div>

      <div className="mt-8 hidden items-stretch gap-0 overflow-x-auto pb-3 md:flex lg:hidden">
        {manufacturingSteps.map((step, index) => (
          <Fragment key={step.id}>
            {index > 0 && <PipelineArrowHorizontal />}
            <div className="flex w-[16.5rem] shrink-0">
              <PipelineCard
                step={step}
                expanded={expandedId === step.id}
                onToggle={() => toggle(step.id)}
              />
            </div>
          </Fragment>
        ))}
      </div>

      <div className="mt-6 flex flex-col md:hidden">
        {manufacturingSteps.map((step, index) => (
          <Fragment key={step.id}>
            <PipelineCard
              step={step}
              expanded={expandedId === step.id}
              onToggle={() => toggle(step.id)}
            />
            {index < manufacturingSteps.length - 1 && <PipelineArrowVertical />}
          </Fragment>
        ))}
      </div>
    </div>
  );
}
