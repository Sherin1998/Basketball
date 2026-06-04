"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { ApexProduct } from "@/lib/products-data";
import { colors } from "@/lib/design-system";
import { ProductBallVisual } from "@/components/products/ProductBallVisual";

type CarouselProductCardProps = {
  product: ApexProduct;
  onSelect: (id: string) => void;
};

export function CarouselProductCard({
  product,
  onSelect,
}: CarouselProductCardProps) {
  const [revealed, setRevealed] = useState(false);

  return (
    <motion.article
      className="relative flex h-[22rem] shrink-0 flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-md will-change-transform md:h-[24rem]"
      whileHover={{ scale: 1.04 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
      onHoverStart={() => setRevealed(true)}
      onHoverEnd={() => setRevealed(false)}
    >
      <button
        type="button"
        onClick={() => onSelect(product.id)}
        className="flex h-full flex-col text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <div
          className="relative flex flex-1 flex-col items-center justify-center px-4 pt-6"
          style={{
            background: `linear-gradient(165deg, ${product.color.secondary}33 0%, ${colors.surface} 50%, ${colors.background.primary} 100%)`,
          }}
        >
          <span className="absolute left-4 top-4 font-label text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-accent-deep">
            {product.line}
          </span>
          <ProductBallVisual product={product} size="carousel" />
          <motion.p
            className="mt-4 font-display text-lg uppercase tracking-wide text-primary"
            animate={{ opacity: revealed ? 0 : 1 }}
            transition={{ duration: 0.2 }}
          >
            {product.name}
          </motion.p>
        </div>

        <motion.div
          className="overflow-hidden border-t border-border bg-navy"
          initial={false}
          animate={{
            height: revealed ? "auto" : 0,
            opacity: revealed ? 1 : 0,
          }}
          transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
        >
          <div className="space-y-2 px-5 py-4 text-white">
            <h3 className="font-display text-xl uppercase tracking-wide">
              {product.name}
            </h3>
            <p className="text-sm leading-relaxed text-white/80">
              {product.showcaseDescription}
            </p>
            <p className="font-label text-lg font-semibold text-accent">
              From {product.priceFrom}
            </p>
            <span className="inline-block font-label text-[0.65rem] uppercase tracking-wider text-white/60">
              Tap for full specs
            </span>
          </div>
        </motion.div>
      </button>
    </motion.article>
  );
}
