"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useCallback, useMemo, useState } from "react";
import {
  manufacturingBentoCards,
  manufacturingSectionCopy,
} from "@/lib/manufacturing-data";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const spring = { type: "spring" as const, stiffness: 340, damping: 36 };

function formatIndex(n: number) {
  return `(${String(n).padStart(2, "0")})`;
}

type BentoCardProps = {
  card: (typeof manufacturingBentoCards)[number];
  isActive: boolean;
  reducedMotion: boolean;
  onActivate: () => void;
};

function BentoCard({
  card,
  isActive,
  reducedMotion,
  onActivate,
}: BentoCardProps) {
  return (
    <motion.article
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={onActivate}
      tabIndex={0}
      role="button"
      aria-pressed={isActive}
      className="relative flex h-full min-h-0 cursor-pointer flex-col overflow-hidden rounded-[1.75rem] bg-neutral-900 text-white outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-black"
      transition={reducedMotion ? { duration: 0 } : spring}
    >
      <motion.div
        className="absolute inset-0 z-0"
        initial={false}
        animate={{ opacity: isActive ? 1 : 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.45, ease: "easeOut" }}
        aria-hidden={!isActive}
      >
        <Image
          src={card.image}
          alt=""
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 25vw"
          priority={card.index === 2}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30" />
        <motion.div
          className="absolute inset-0 bg-accent/30"
          initial={false}
          animate={{ opacity: isActive ? 1 : 0 }}
          transition={{ duration: 0.4 }}
        />
      </motion.div>

      <div className="relative z-10 flex h-full min-h-0 flex-col p-6 md:p-7">
        <span className="font-label text-[0.7rem] font-medium tracking-wide text-white/60">
          {formatIndex(card.index)}
        </span>

        <div className="flex flex-1 items-center py-4">
          <h4 className="font-display text-[clamp(1.35rem,2.8vw,2.25rem)] uppercase leading-[0.95] tracking-wide text-white">
            {card.title}
          </h4>
        </div>

        <motion.p
          className="text-sm leading-relaxed text-white/85 md:text-[0.9rem]"
          initial={false}
          animate={{
            opacity: isActive ? 1 : 0,
            height: isActive ? "auto" : 0,
            marginTop: isActive ? 0 : 0,
          }}
          transition={{ duration: 0.35 }}
          style={{ overflow: "hidden" }}
        >
          {card.description}
        </motion.p>
      </div>
    </motion.article>
  );
}

export function ManufacturingBentoGrid() {
  const reducedMotion = useReducedMotion();
  const defaultActive =
    manufacturingBentoCards[1]?.id ?? manufacturingBentoCards[0]?.id ?? null;
  const [activeId, setActiveId] = useState<string | null>(defaultActive);

  const activate = useCallback((id: string) => {
    setActiveId(id);
  }, []);

  const gridTemplateColumns = useMemo(() => {
    if (!activeId) return "repeat(4, minmax(0, 1fr))";
    return manufacturingBentoCards
      .map((c) => (activeId === c.id ? "minmax(0, 2fr)" : "minmax(0, 1fr)"))
      .join(" ");
  }, [activeId]);

  return (
    <motion.div
      className="mx-auto w-full max-w-[88rem]"
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex justify-center">
        <span className="rounded-full border border-white/35 px-4 py-1.5 font-label text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white">
          {manufacturingSectionCopy.bentoLabel}
        </span>
      </div>
      <h3 className="mt-6 text-center font-display text-[clamp(2rem,5vw,3.5rem)] uppercase tracking-wide text-white">
        {manufacturingSectionCopy.bentoTitle}
      </h3>

      <div
        className="mt-10 flex flex-col gap-3 md:mt-12 lg:hidden"
        onMouseLeave={() => setActiveId(defaultActive)}
      >
        {manufacturingBentoCards.map((card) => (
          <div key={card.id} className="h-[14rem]">
            <BentoCard
              card={card}
              isActive={activeId === card.id}
              reducedMotion={reducedMotion}
              onActivate={() => activate(card.id)}
            />
          </div>
        ))}
      </div>

      <div
        className="mt-10 hidden h-[min(58vh,30rem)] gap-4 transition-[grid-template-columns] duration-500 ease-out lg:grid lg:mt-12"
        style={{ gridTemplateColumns }}
        onMouseLeave={() => setActiveId(defaultActive)}
      >
        {manufacturingBentoCards.map((card) => (
          <BentoCard
            key={card.id}
            card={card}
            isActive={activeId === card.id}
            reducedMotion={reducedMotion}
            onActivate={() => activate(card.id)}
          />
        ))}
      </div>
    </motion.div>
  );
}
