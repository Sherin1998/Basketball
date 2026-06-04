"use client";

import { motion } from "framer-motion";
import { retailStores } from "@/lib/contact-data";
import { IconMail, IconPhone, IconStore } from "@/components/contact/ContactIcons";

type RetailStore = (typeof retailStores)[number];

function regionBadge(region: string) {
  if (region.includes("United Kingdom")) return { label: "UK", tone: "navy" as const };
  if (region.includes("Canada")) return { label: "CA", tone: "maple" as const };
  return { label: "US", tone: "accent" as const };
}

const toneClasses = {
  accent: "bg-accent/15 text-accent-deep ring-accent/25",
  navy: "bg-primary/10 text-primary ring-primary/15",
  maple: "bg-[#B91C1C]/10 text-[#991B1B] ring-[#B91C1C]/20",
} as const;

type RetailStoreCardProps = {
  store: RetailStore;
  index: number;
  reducedMotion: boolean;
};

export function RetailStoreCard({
  store,
  index,
  reducedMotion,
}: RetailStoreCardProps) {
  const badge = regionBadge(store.region);
  const floatDelay = `${(index % 4) * 0.35}s`;

  return (
    <motion.li
      variants={{
        hidden: { opacity: 0, y: 28, scale: 0.96 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            duration: reducedMotion ? 0 : 0.5,
            ease: [0.22, 1, 0.36, 1],
          },
        },
      }}
      className={reducedMotion ? "" : "retail-store-card-float"}
      style={reducedMotion ? undefined : { animationDelay: floatDelay }}
    >
      <motion.article
        className="retail-store-card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-white/90 p-5 backdrop-blur-sm md:rounded-[1.35rem] md:p-6"
        whileHover={
          reducedMotion
            ? undefined
            : { y: -6, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }
        }
      >
        <div
          className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
          aria-hidden
        />
        <div
          className="retail-store-card-shine pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          aria-hidden
        />

        <div className="relative flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-primary to-navy-footer text-white shadow-[0_8px_20px_-10px_rgba(15,23,42,0.5)] transition-transform duration-500 group-hover:scale-105 group-hover:rotate-[-3deg]">
              <IconStore className="h-5 w-5" />
              <span
                className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-success retail-store-pulse"
                aria-hidden
              />
            </span>
            <div>
              <p className="font-display text-lg uppercase tracking-wide text-primary transition-colors duration-300 group-hover:text-accent-deep md:text-xl">
                {store.city}
              </p>
              <p className="text-xs text-secondary">{store.region}</p>
            </div>
          </div>
          <span
            className={`shrink-0 rounded-full px-2 py-0.5 font-label text-[0.6rem] font-bold uppercase tracking-[0.14em] ring-1 ${toneClasses[badge.tone]}`}
          >
            {badge.label}
          </span>
        </div>

        <p className="relative mt-5 text-sm leading-relaxed text-secondary">
          {store.address}
        </p>

        <div className="relative mt-auto space-y-2 pt-5">
          <a
            href={`tel:${store.phoneTel}`}
            className="flex items-center gap-2 text-sm font-semibold text-primary transition-colors duration-300 hover:text-accent-deep"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface text-accent-deep transition-colors group-hover:bg-accent/10">
              <IconPhone className="h-3.5 w-3.5" />
            </span>
            {store.phone}
          </a>
          <a
            href={`mailto:${store.email}`}
            className="flex items-center gap-2 truncate text-sm text-secondary transition-colors duration-300 hover:text-accent-deep"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface text-primary transition-colors group-hover:bg-accent/10">
              <IconMail className="h-3.5 w-3.5" />
            </span>
            <span className="truncate">{store.email}</span>
          </a>
        </div>

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-accent via-accent-deep to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100"
          aria-hidden
        />
      </motion.article>
    </motion.li>
  );
}
