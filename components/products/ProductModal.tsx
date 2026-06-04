"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ApexProduct } from "@/lib/products-data";
import { ProductBallVisual } from "@/components/products/ProductBallVisual";
import { StarRating } from "@/components/products/StarRating";

type ProductModalProps = {
  product: ApexProduct | null;
  onClose: () => void;
};

export function ProductModal({ product, onClose }: ProductModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!product) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center p-4 sm:items-center md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="presentation"
        >
          <button
            type="button"
            className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
            aria-label="Close product details"
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
            initial={{ opacity: 0, y: 32, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            className="relative z-10 max-h-[min(90vh,52rem)] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-white shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex justify-end border-b border-border bg-white/95 p-3 backdrop-blur-md">
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-primary transition-colors hover:border-accent hover:bg-surface"
                aria-label="Close"
              >
                <span aria-hidden className="text-xl leading-none">
                  ×
                </span>
              </button>
            </div>

            <div className="p-6 md:p-8">
              <p className="font-label text-xs font-semibold uppercase tracking-[0.2em] text-accent-deep">
                {product.line}
              </p>
              <div className="mt-6 flex flex-col gap-8 sm:flex-row sm:items-start">
                <ProductBallVisual product={product} size="modal" />
                <div className="min-w-0 flex-1">
                  <h2
                    id="product-modal-title"
                    className="font-display text-3xl uppercase tracking-wide text-primary md:text-4xl"
                  >
                    {product.name}
                  </h2>
                  <p className="mt-2 text-lg font-medium text-charcoal">
                    {product.color.label}
                  </p>
                  <p className="mt-4 text-secondary">{product.bestFor}</p>

                  <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="font-label text-[0.65rem] uppercase tracking-wider text-charcoal">
                        Material
                      </dt>
                      <dd className="mt-0.5 text-primary">{product.material}</dd>
                    </div>
                    <div>
                      <dt className="font-label text-[0.65rem] uppercase tracking-wider text-charcoal">
                        Construction
                      </dt>
                      <dd className="mt-0.5 text-primary">
                        {product.construction}
                      </dd>
                    </div>
                    {product.size && (
                      <div>
                        <dt className="font-label text-[0.65rem] uppercase tracking-wider text-charcoal">
                          Size
                        </dt>
                        <dd className="mt-0.5 text-primary">{product.size}</dd>
                      </div>
                    )}
                    <div>
                      <dt className="font-label text-[0.65rem] uppercase tracking-wider text-charcoal">
                        Grip
                      </dt>
                      <dd className="mt-0.5">
                        <StarRating value={product.grip} />
                      </dd>
                    </div>
                    <div>
                      <dt className="font-label text-[0.65rem] uppercase tracking-wider text-charcoal">
                        Durability
                      </dt>
                      <dd className="mt-0.5">
                        <StarRating value={product.durability} />
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="mt-8 grid gap-8 md:grid-cols-2">
                <div>
                  <h3 className="font-label text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                    Specifications
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-secondary">
                    {product.specifications.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-accent" aria-hidden>
                          •
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-label text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                    Key Features
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-secondary">
                    {product.features.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-success" aria-hidden>
                          ✓
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {product.technology && (
                <div className="mt-8 rounded-xl border border-border bg-surface p-5 md:p-6">
                  <h3 className="font-label text-xs font-semibold uppercase tracking-[0.18em] text-accent-deep">
                    Technology
                  </h3>
                  <p className="mt-2 font-display text-xl uppercase tracking-wide text-primary">
                    {product.technology.name}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-secondary">
                    {product.technology.description}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
