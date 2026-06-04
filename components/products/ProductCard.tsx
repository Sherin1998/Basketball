"use client";

import { motion } from "framer-motion";
import type { ApexProduct } from "@/lib/products-data";
import { ProductBallVisual } from "@/components/products/ProductBallVisual";
import { StarRating } from "@/components/products/StarRating";

type ProductCardProps = {
  product: ApexProduct;
  onSelect: (id: string) => void;
};

export function ProductCard({ product, onSelect }: ProductCardProps) {
  return (
    <motion.article
      layout
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface p-5 shadow-sm transition-shadow hover:border-accent hover:shadow-xl md:p-6"
    >
      <button
        type="button"
        onClick={() => onSelect(product.id)}
        className="flex h-full flex-col text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <span className="font-label text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-accent-deep">
          {product.line}
        </span>

        <div className="mt-4 flex flex-1 flex-col items-center">
          <ProductBallVisual product={product} />
          <h3 className="mt-5 font-display text-2xl uppercase tracking-wide text-primary md:text-[1.65rem]">
            {product.name}
          </h3>
          <p className="mt-1 text-sm font-medium text-charcoal">
            {product.color.label}
          </p>
        </div>

        <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-secondary">
          {product.bestFor}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-xs text-charcoal">
          <span>
            Grip <StarRating value={product.grip} className="ml-1 text-[0.7rem]" />
          </span>
          <span className="font-label font-semibold uppercase tracking-wider text-accent-deep opacity-0 transition-opacity group-hover:opacity-100">
            View details
          </span>
        </div>
      </button>
    </motion.article>
  );
}
