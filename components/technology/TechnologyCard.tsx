"use client";

import { motion } from "framer-motion";
import { colors } from "@/lib/design-system";
import type { TechnologyCard as TechnologyCardData } from "@/lib/technology-data";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type TechnologyCardProps = {
  card: TechnologyCardData;
  index: number;
};

export function TechnologyCard({ card, index }: TechnologyCardProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={
        reducedMotion
          ? undefined
          : {
              y: -10,
              scale: 1.02,
              transition: { type: "spring", stiffness: 400, damping: 22 },
            }
      }
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white p-6 shadow-sm transition-[border-color,box-shadow,transform] duration-300 will-change-transform hover:border-accent hover:shadow-[0_24px_48px_-20px_rgba(15,23,42,0.12),0_12px_32px_-16px_rgba(249,115,22,0.28)] md:p-7"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100"
        aria-hidden
      />

      <div
        className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: colors.accent.glow }}
        aria-hidden
      />

      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `linear-gradient(135deg, transparent 40%, ${colors.accent.DEFAULT}08 100%)`,
        }}
        aria-hidden
      />

      <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-silver/80 bg-surface font-label text-xs font-bold tracking-wider text-primary shadow-sm transition-[transform,border-color,background] duration-300 group-hover:scale-110 group-hover:-rotate-3 group-hover:border-accent/40 group-hover:bg-accent/5">
        {card.iconLabel}
      </div>

      <h3 className="relative mt-5 font-display text-xl uppercase leading-tight tracking-wide text-primary transition-colors duration-300 group-hover:text-primary md:text-2xl">
        {card.name}
      </h3>
      <p className="relative mt-2 font-label text-xs font-semibold uppercase tracking-[0.14em] text-accent-deep transition-colors duration-300 group-hover:text-accent">
        {card.tagline}
      </p>

      <p className="relative mt-4 flex-1 text-sm leading-relaxed text-secondary transition-colors duration-300 group-hover:text-primary/80 md:text-[0.95rem]">
        {card.description}
      </p>

      <div className="relative mt-6 border-t border-border pt-5 transition-colors duration-300 group-hover:border-accent/30">
        <p className="font-label text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-charcoal">
          Benefits
        </p>
        <ul className="mt-3 space-y-2.5">
          {card.benefits.map((benefit, benefitIndex) => (
            <motion.li
              key={benefit}
              initial={reducedMotion ? false : { opacity: 0, x: -8 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.35,
                delay: index * 0.1 + 0.2 + benefitIndex * 0.06,
              }}
              className="flex gap-2.5 text-sm leading-snug text-secondary transition-colors duration-300 group-hover:text-primary/90"
            >
              <span
                className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent text-[0.6rem] font-bold text-white shadow-sm transition-transform duration-300 group-hover:scale-110"
                aria-hidden
              >
                ✓
              </span>
              {benefit}
            </motion.li>
          ))}
        </ul>
      </div>

      <div className="pointer-events-none absolute inset-0 rounded-2xl ring-0 ring-accent/0 transition-all duration-500 group-hover:ring-2 group-hover:ring-accent/20" />
    </motion.article>
  );
}
