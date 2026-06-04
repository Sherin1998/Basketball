"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  contactSectionCopy,
  retailStores,
} from "@/lib/contact-data";
import { gradients } from "@/lib/design-system";
import { RetailStoreCard } from "@/components/contact/RetailStoreCard";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function AnimatedLocationCount({
  target,
  reducedMotion,
}: {
  target: number;
  reducedMotion: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [count, setCount] = useState(reducedMotion ? target : 0);

  useEffect(() => {
    if (!inView) return;
    if (reducedMotion) {
      setCount(target);
      return;
    }

    let frame = 0;
    const start = performance.now();
    const duration = 900;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - t) ** 3;
      setCount(Math.round(eased * target));
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target, reducedMotion]);

  return (
    <span
      ref={ref}
      className="font-display text-3xl tabular-nums text-accent-deep md:text-4xl"
    >
      {count}
    </span>
  );
}

export function RetailStoresGrid() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-10% 0px" });

  const headerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const gridVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reducedMotion ? 0 : 0.09,
        delayChildren: reducedMotion ? 0 : 0.12,
      },
    },
  };

  return (
    <div
      ref={sectionRef}
      className="relative mt-14 overflow-hidden rounded-[1.75rem] border border-border/70 bg-gradient-to-br from-surface via-white to-[#FFF7ED]/40 px-4 py-10 md:rounded-[2rem] md:px-8 md:py-12 lg:px-10"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.45]"
        aria-hidden
      >
        <div
          className="absolute -left-20 top-1/4 h-56 w-56 rounded-full blur-3xl"
          style={{ background: gradients.heroBallGlow }}
        />
        <div className="absolute -right-16 bottom-0 h-48 w-48 rounded-full bg-accent/8 blur-3xl" />
        <div className="retail-stores-map-grid absolute inset-0" />
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" aria-hidden />

      <div className="relative">
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={headerVariants}
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-white/80 px-3 py-1 font-label text-[0.65rem] font-bold uppercase tracking-[0.18em] text-accent-deep shadow-sm backdrop-blur-sm">
              <span className="retail-store-pulse h-1.5 w-1.5 rounded-full bg-success" aria-hidden />
              Global retail network
            </span>
            <h3 className="mt-4 font-display text-2xl uppercase tracking-wide text-primary md:text-3xl lg:text-[2rem]">
              {contactSectionCopy.storesHeading}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-secondary md:text-base">
              {contactSectionCopy.storesSubtext}
            </p>
          </div>

          <div className="flex items-end gap-3 rounded-2xl border border-border/60 bg-white/80 px-5 py-4 shadow-sm backdrop-blur-sm">
            <AnimatedLocationCount
              target={retailStores.length}
              reducedMotion={reducedMotion}
            />
            <span className="pb-1 font-label text-xs font-bold uppercase tracking-[0.14em] text-secondary">
              locations
            </span>
          </div>
        </motion.div>

        <motion.ul
          className="relative mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={gridVariants}
        >
          {retailStores.map((store, index) => (
            <RetailStoreCard
              key={store.id}
              store={store}
              index={index}
              reducedMotion={reducedMotion}
            />
          ))}
        </motion.ul>
      </div>
    </div>
  );
}
