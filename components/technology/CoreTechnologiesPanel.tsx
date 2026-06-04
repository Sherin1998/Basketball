"use client";

import { motion } from "framer-motion";
import { brand, colors, gradients } from "@/lib/design-system";
import { technologyCards, technologySectionCopy } from "@/lib/technology-data";
import { TechnologyCard } from "@/components/technology/TechnologyCard";

export function CoreTechnologiesPanel() {
  return (
    <div className="relative mt-12 md:mt-16">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-surface via-white to-testimonials/15 px-6 py-10 md:rounded-3xl md:px-10 md:py-12 lg:px-14">
        <div
          className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full opacity-70 md:h-72 md:w-72"
          style={{ background: gradients.heroBallGlow }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-border to-transparent"
          aria-hidden
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <span className="inline-flex items-center rounded-full border border-accent/25 bg-white px-3 py-1 font-label text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-accent-deep shadow-sm">
            {brand.name}
          </span>
          <p className="mt-5 font-label text-xs font-semibold uppercase tracking-[0.18em] text-accent-deep">
            {technologySectionCopy.cardsHeading}
          </p>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-secondary md:text-base">
            Proprietary systems engineered into every Apex Sphere basketball.
          </p>
          <div
            className="mt-4 h-1 w-14 rounded-full"
            style={{
              background: `linear-gradient(90deg, ${colors.accent.DEFAULT}, ${colors.accent.deep})`,
            }}
            aria-hidden
          />
        </motion.div>

        <div className="relative mt-8 grid gap-5 sm:grid-cols-2 lg:gap-6">
          {technologyCards.map((card, index) => (
            <TechnologyCard key={card.id} card={card} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
